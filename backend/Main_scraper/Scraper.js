import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";
import TurndownService from "turndown";
import { CheerioCrawler, Configuration, MemoryStorage, log } from "crawlee";
log.setLevel(log.LEVELS.OFF); // optional, to keep console clean
import { embedder, CreateChunks, cosineSimilarity } from "./utils.js";
const turndown = new TurndownService({ headingStyle: "atx" });
turndown.remove([
  "img",
  "iframe",
  "script",
  "style",
  "noscript",
  "svg",
  "form",
]);
// const app = express();
// app.use(express.json());
export const pendingRequests = new Map();

// Shared state for tracking requests
const logMemory = (label) =>
  console.log(
    `[MEM] ${label}: ${Math.round(
      process.memoryUsage().heapUsed / 1024 / 1024
    )}MB`
  );

// ---- 1. Create the crawler ONCE ----
const crawler = new CheerioCrawler(
  {
    keepAlive: true, // ← never shuts down
    minConcurrency: 1,
    maxConcurrency: 5,
    requestHandlerTimeoutSecs: 60,
    maxRequestRetries: 0,

    async requestHandler({ request, body, $ }) {
      const hostname = new URL(request.url).hostname;

      const dom = new JSDOM(body, { url: request.url });
      // const document = dom.window.document;
      const { requestId, userId, userQuery, queryEmbedding } =
        request.userData || {};

      // const dom = new JSDOM(body, { url: request.url });
      const document = dom.window.document;
      // 2. Extended noise removal (you already had this)
      const NOISE_SELECTORS = [
        "header",
        "footer",
        "nav",
        "aside",
        ".sidebar",
        "dialog",
        '[role="dialog"]',
        '[aria-modal="true"]',
        ".modal",
        ".popup",
        ".overlay",
        ".cookie-banner",
        ".consent-banner",
        "#onetrust-consent-sdk",
        ".social-share",
        ".related-posts",
        ".comments",
        ".advertisement",
        ".sponsored",
        "noscript",
        "style",
      ];
      document
        .querySelectorAll(NOISE_SELECTORS.join(","))
        .forEach((el) => el.remove());

      const reader = new Readability(document);
      const article = reader.parse();

      let markdown = "";
      if (article?.content) {
        markdown = turndown.turndown(article.content);
      } else {
        const main = document.querySelector(
          'article, main, [role="main"], .post-content, .entry-content'
        );
        markdown = turndown.turndown(
          main ? main.innerHTML : document.body.innerHTML
        );
      }
      const documentContext = `context: ${article.title}`; //to append at the begining of each chunk for more accuracy

      // 3. Release JSDOM as early as possible
      dom.window.close();

      // Minimal cleaning
      const cleanedText = markdown.replace(/\n{3,}/g, "\n\n").trim();
      if (cleanedText.length < 200) return;

      // --- Token‑safe chunking (via your updated utils) ---
      logMemory("Before chunking");

      const chunks = await CreateChunks(cleanedText);
      if (!chunks.length) return;
      const prefixedChunks = chunks.map(
        (chunk) => `${documentContext}\n${chunk}`
      );

      // --- Batch embedding to avoid memory spikes ---
      logMemory("Before embedding");
      const BATCH_SIZE = 50;
      const allEmbeddings = [];
      for (let i = 0; i < chunks.length; i += BATCH_SIZE) {
        const batch = chunks.slice(i, i + BATCH_SIZE);
        const batchEmb = await embedder(batch, {
          pooling: "mean",
          normalize: true,
        });
        // batchEmb.data is Float32Array of flattened vectors; we collect them
        const dim = batchEmb.dims[batchEmb.dims.length - 1];
        for (let j = 0; j < batch.length; j++) {
          const vec = Array.from(
            batchEmb.data.subarray(j * dim, (j + 1) * dim)
          );
          allEmbeddings.push(vec);
        }
      }

      // --- Score & filter chunks ---
      const scoredChunks = chunks.map((chunk, idx) => ({
        idx,
        chunk,
        score: cosineSimilarity(queryEmbedding, allEmbeddings[idx]),
      }));

      // Keep only relevant chunks (threshold 0.25)
      const relevant = scoredChunks
        .filter((item) => item.score >= 0.25)
        .sort((a, b) => b.score - a.score);

      if (!relevant.length) return;

      // --- Assemble final context with neighbor expansion ---
      const selectedIndices = new Set();
      let currentLength = 0;
      const MAX_CONTEXT_LEN = 15000;

      for (const item of relevant) {
        if (currentLength + item.chunk.length > MAX_CONTEXT_LEN) break;

        const neighbours = [item.idx - 1, item.idx, item.idx + 1].filter(
          (i) => i >= 0 && i < chunks.length && !selectedIndices.has(i)
        );

        const addedLen = neighbours.reduce(
          (sum, i) => sum + chunks[i].length,
          0
        );
        if (currentLength + addedLen > MAX_CONTEXT_LEN) break;

        neighbours.forEach((i) => selectedIndices.add(i));
        currentLength += addedLen;
      }

      const sortedIndices = Array.from(selectedIndices).sort((a, b) => a - b);
      let finalContext = "";
      let lastIdx = -2;
      for (const idx of sortedIndices) {
        if (lastIdx !== -2 && idx - lastIdx > 1)
          finalContext += "\n\n[...]\n\n";
        finalContext += chunks[idx] + "\n";
        lastIdx = idx;
      }

      if (!finalContext) return;
      logMemory("After context assembly");
      const pageMeta = {
        url: request.url,
        title: article?.title || $("title").text(), // Cheerio still gives you `$`
        favicon: `https://www.google.com/s2/favicons?domain=${hostname}`,
      };
      // After you have finalContext and pageMeta:
      const pageResult = {
        title: pageMeta.title,
        favicon: pageMeta.favicon,
        url: request.url,
        markdown: finalContext,
        score: relevant[0]?.score || 0,
      };

      // Store in pending request
      const reqTracker = pendingRequests.get(requestId);
      if (reqTracker) {
        reqTracker.dataset.push(pageResult);
        reqTracker.completed++;

        // If all links of this request have been processed
        if (reqTracker.completed === reqTracker.total) {
          // Sort by score (optional) and resolve
          reqTracker.dataset.sort((a, b) => b.score - a.score);
          reqTracker.resolve(reqTracker.dataset);
          pendingRequests.delete(requestId);
        }
      }
    },
  },
  new Configuration({
    persistStorage: false,
    storageClient: new MemoryStorage({ persistStorage: false }),
  })
);

crawler.run().catch((err) => console.error("Crawler fatal error:", err));
console.log("Persistent crawler is alive and processing the queue.");
