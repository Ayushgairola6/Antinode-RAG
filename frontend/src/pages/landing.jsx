import { Link } from "react-router-dom";
export const LandingPage = () => {
  return (
    <>
      <div class="bg-white text-black antialiased">
        {/* <!-- Navigation (shared – same as before) --> */}
        <nav class="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-gray-200 z-50">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
              <Link to="/" class="text-xl font-bold tracking-tight">
                Antinode-RAG
              </Link>
              <div class="hidden md:flex space-x-8 text-sm font-medium">
                <Link to="/docs" class="hover:text-gray-600 transition">
                  Docs
                </Link>
                <Link to="/api" class="hover:text-gray-600 transition">
                  Get API Key
                </Link>
                <Link to="/pricing" class="hover:text-gray-600 transition">
                  Pricing
                </Link>
              </div>
              <button
                id="mobile-menu-btn"
                class="md:hidden p-2 -mr-2 rounded-md hover:bg-gray-100"
              >
                <svg
                  class="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div
            id="mobile-menu"
            class="fixed inset-0 z-50 transform translate-x-full transition-transform duration-300 ease-in-out md:hidden"
          >
            <div
              class="fixed inset-0 bg-black/20 backdrop-blur-sm"
              aria-hidden="true"
            ></div>
            <div class="fixed right-0 top-0 bottom-0 w-64 bg-white shadow-xl flex flex-col">
              <div class="flex items-center justify-between p-4 border-b">
                <span class="text-lg font-semibold">Menu</span>
                <button
                  id="close-menu-btn"
                  class="p-2 rounded-md hover:bg-gray-100"
                >
                  <svg
                    class="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div class="flex-1 p-4 space-y-4 text-base font-medium">
                <Link to="/docs" class="block hover:text-gray-600">
                  Docs
                </Link>
                <Link to="/api" class="block hover:text-gray-600">
                  Get API Key
                </Link>
                <Link to="/pricing" class="block hover:text-gray-600">
                  Pricing
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* <!-- Hero – clear value, data prominent --> */}
        <section class="pt-28 pb-16 px-4 max-w-7xl mx-auto">
          <div class="text-center max-w-4xl mx-auto">
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Scrape the web,
              <br class="hidden sm:block" />{" "}
              <span class="bg-black text-white px-2 py-1">
                keep only what matters.
              </span>
            </h1>
            <p class="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
              Antinode‑AI extracts clean, fact‑preserving Markdown guided by
              your prompt — zero hallucination, zero noise, fully private.
            </p>
            <div class="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/api"
                class="inline-block bg-black text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 transition shadow-lg shadow-black/10"
              >
                Get Free API Key →
              </Link>
              <Link
                to="#benchmarks"
                class="inline-block border border-black text-black px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition"
              >
                See Benchmarks
              </Link>
            </div>
          </div>

          {/* <!-- Key data points in hero --> */}
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto text-center">
            <div class="p-4">
              <div class="text-3xl font-extrabold">100%</div>
              <div class="text-sm text-gray-600 mt-1">Fact retention</div>
            </div>
            <div class="p-4">
              <div class="text-3xl font-extrabold">0</div>
              <div class="text-sm text-gray-600 mt-1">Noise elements</div>
            </div>
            <div class="p-4">
              <div class="text-3xl font-extrabold">~10 KB</div>
              <div class="text-sm text-gray-600 mt-1">Clean Markdown</div>
            </div>
            <div class="p-4">
              <div class="text-3xl font-extrabold">$0</div>
              <div class="text-sm text-gray-600 mt-1">To start / 1K pages</div>
            </div>
          </div>
        </section>

        {/* <!-- Benchmark Table – the heart of the page, id="benchmarks" --> */}
        <section
          id="benchmarks"
          class="max-w-7xl mx-auto px-4 pb-20 scroll-mt-24"
        >
          <div class="text-center mb-10">
            <h2 class="text-3xl md:text-4xl font-bold">
              Quality that speaks for itself
            </h2>
            <p class="text-gray-600 mt-3 text-lg">
              Compare Antinode‑AI against popular scraping tools.
            </p>
          </div>
          <div class="overflow-x-auto rounded-2xl border border-gray-200 shadow-lg">
            <table class="min-w-full text-sm md:text-base">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-4 text-left font-semibold">Metric</th>
                  <th class="px-4 py-4 text-left font-semibold bg-black text-white rounded-tl-2xl">
                    Antinode‑AI
                  </th>
                  <th class="px-4 py-4 text-left font-semibold">Tavily</th>
                  <th class="px-4 py-4 text-left font-semibold">Firecrawl</th>
                  <th class="px-4 py-4 text-left font-semibold">Jina Reader</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr>
                  <td class="px-4 py-3 font-medium">Fact retention</td>
                  <td class="px-4 py-3 bg-gray-100 font-bold">100% (40/40)</td>
                  <td class="px-4 py-3">97.5% (39/40)</td>
                  <td class="px-4 py-3">100% (40/40)</td>
                  <td class="px-4 py-3">100% (40/40)</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 font-medium">Noise elements</td>
                  <td class="px-4 py-3 bg-gray-100 font-bold">0</td>
                  <td class="px-4 py-3">8+</td>
                  <td class="px-4 py-3">25+</td>
                  <td class="px-4 py-3">40+</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 font-medium">Payload size</td>
                  <td class="px-4 py-3 bg-gray-100 font-bold">~10 KB</td>
                  <td class="px-4 py-3">12–15 KB</td>
                  <td class="px-4 py-3">50+ KB</td>
                  <td class="px-4 py-3">50+ KB</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 font-medium">Ready for RAG?</td>
                  <td class="px-4 py-3 bg-gray-100 font-bold">✅ Yes</td>
                  <td class="px-4 py-3">❌ Needs cleanup</td>
                  <td class="px-4 py-3">❌ Heavy post‑processing</td>
                  <td class="px-4 py-3">❌ Heavy post‑processing</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 font-medium">Privacy</td>
                  <td class="px-4 py-3 bg-gray-100 font-bold">
                    100% on‑device
                  </td>
                  <td class="px-4 py-3">Data sent externally</td>
                  <td class="px-4 py-3">Data sent externally</td>
                  <td class="px-4 py-3">Data sent externally</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 font-medium">Cost / 1K pages</td>
                  <td class="px-4 py-3 bg-gray-100 font-bold">
                    Free (self‑host option)
                  </td>
                  <td class="px-4 py-3">Freemium, then $0.02/M tokens</td>
                  <td class="px-4 py-3">~$16/month</td>
                  <td class="px-4 py-3">Freemium, then $0.02/M tokens</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-4 text-sm text-gray-500 text-center">
            Benchmarks based on a 40‑fact test page. Full methodology available
            on request.
          </p>
        </section>

        {/* <!-- How it works – simple 3 steps --> */}
        <section class="bg-gray-50 py-20">
          <div class="max-w-7xl mx-auto px-4">
            <h2 class="text-3xl md:text-4xl font-bold text-center mb-12">
              How Antinode‑AI delivers clean data
            </h2>
            <div class="grid md:grid-cols-3 gap-8 text-center">
              <div class="bg-white p-8 rounded-2xl shadow-sm">
                <div class="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 class="font-semibold text-xl mb-2">You define the need</h3>
                <p class="text-gray-600">
                  Send a prompt + list of URLs. Tell us exactly what you want
                  extracted.
                </p>
              </div>
              <div class="bg-white p-8 rounded-2xl shadow-sm">
                <div class="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 class="font-semibold text-xl mb-2">
                  Embedding‑based cleaning
                </h3>
                <p class="text-gray-600">
                  Our model keeps only the content that answers your prompt. No
                  hallucination, no irrelevant text.
                </p>
              </div>
              <div class="bg-white p-8 rounded-2xl shadow-sm">
                <div class="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 class="font-semibold text-xl mb-2">
                  Clean output, ready for RAG
                </h3>
                <p class="text-gray-600">
                  Receive Markdown + relevance scores. Feed directly into your
                  embedding pipeline.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* <!-- Final CTA --> */}
        <section class="py-20">
          <div class="max-w-2xl mx-auto text-center px-4">
            <h2 class="text-3xl font-bold">Start scraping for free</h2>
            <p class="mt-4 text-lg text-gray-700">
              500 requests/month on the Free plan. No credit card needed.
            </p>
            <Link
              to="/api"
              class="mt-8 inline-block bg-black text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 transition shadow-lg"
            >
              Get Your API Key Now
            </Link>
          </div>
        </section>

        {/* <!-- Footer --> */}
        <footer class="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
          © 2026 Antinode‑AI. All data stays on‑device.
        </footer>

        {/* <script type="module" src="/src/main.js"></script> */}
      </div>
    </>
  );
};
