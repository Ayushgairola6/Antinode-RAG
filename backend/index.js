import express from "express";
import { VerifyApi_key } from "./Middlewarers/Api_validation.js";
import { globalRateLimiter } from "./Middlewarers/GlobalRateLimiter.js"; // the middleware you built
import { crawler, pendingRequests } from "./Main_scraper/Scraper.js";
import { embedder } from "./Main_scraper/utils.js";
import { AssignApiKey } from "./controllers/Request_controller.js";

const app = express();
app.use(express.json());

app.post("/api/search", globalRateLimiter, VerifyApi_key, async (req, res) => {
  const { links, prompt } = req.body;
  // const { links, prompt } = req.body;
  const userId = req.userEmail;
  if (!links || !prompt || typeof prompt !== "string" || Array.isArray(links)) {
    return res.status(400).json({ error: "Missing required inputs" });
  }

  if (links.length > 5) {
    return res.status(400).json({ error: "Too many sources. Max is 5." });
  }
  try {
    // Embed query (once per request)
    const queryOutput = await embedder(prompt, {
      pooling: "mean",
      normalize: true,
    });
    const queryEmbedding = Array.from(queryOutput.data);

    const requestId = `${userId}_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2)}`;

    // Create promise that resolves when all links are processed
    const completionPromise = new Promise((resolve) => {
      pendingRequests.set(requestId, {
        total: links.length,
        completed: 0,
        dataset: [],
        resolve,
      });
    });

    // Enqueue all links with requestId and data
    const requestsToAdd = links.map((url) => ({
      url,
      uniqueKey: `${requestId}:${url}`,
      userData: { requestId, userId, prompt, queryEmbedding },
    }));
    await crawler.addRequests(requestsToAdd);

    // Wait for completion and send response
    const dataset = await completionPromise;
    res.status(200).json(dataset);
  } catch (error) {
    console.error("Pipeline Error:", error);
    res.status(500).json({ error: "Scraping failed", details: error.message });
  }
});

app.get("/api/get-key", AssignApiKey);
// Start Express
const PORT = process.env.PORT || 7860;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API server running on port ${PORT}`);
});
