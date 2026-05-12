export const DocsPage = () => {
  return (
    <>
      <main className="max-w-4xl mx-auto px-4 pt-28 pb-20">
        <h1 className="text-4xl font-bold mb-8">API Documentation</h1>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Scrape Endpoint</h2>
          <p className="text-gray-700 mb-6">
            <code className="bg-gray-100 px-2 py-1 rounded text-sm">
              POST
              https://ThornsOfSnow-Antinode-server-main1.hf.space/api/search
            </code>
          </p>

          <h3 className="text-xl font-medium mb-3">Request Headers</h3>
          <div className="bg-gray-50 p-4 rounded-lg border mb-6">
            <code className="text-sm">x-api-key: your-api-key</code>
          </div>

          <h3 className="text-xl font-medium mb-3">Request Body</h3>
          <pre className="bg-gray-50 p-4 rounded-lg border text-sm overflow-x-auto">
            {`{
              prompt: "The prompt to extract relevant content for",
              links: ["https://example.com/product", "https://shop.com/item"],
            }`}
          </pre>
          <p className="text-gray-700 mt-2">
            <strong>prompt</strong> (string) – instruction for content
            extraction.
          </p>
          <p className="text-gray-700">
            <strong>links</strong> (array of strings) – list of URLs to scrape
            (max 5 per request).
          </p>
        </section>

        <section className="mb-12">
          <h3 className="text-xl font-medium mb-3">Response</h3>
          <pre className="bg-gray-50 p-4 rounded-lg border text-sm overflow-x-auto">
            {`[
              {
                url: "https://example.com/product",
                favicon: "https://example.com/favicon.ico",
                markdown: "## Product Name\n\n... clean markdown ...",
                score: 0.89,
              },
            ]`}
          </pre>
          <p className="text-gray-700 mt-2">
            <strong>markdown</strong> – content strictly relevant to the prompt,
            stripped of noise.
          </p>
          <p className="text-gray-700">
            <strong>score</strong> – relevance score (0–1), how well the page
            matched the prompt.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Rate Limits</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="border rounded-xl p-6">
              <h3 className="font-bold text-lg">Free</h3>
              <p className="text-2xl font-bold my-2">500</p>
              <p className="text-gray-600">requests / month</p>
            </div>
            <div className="border rounded-xl p-6">
              <h3 className="font-bold text-lg">Basic</h3>
              <p className="text-2xl font-bold my-2">1,000</p>
              <p className="text-gray-600">requests / month</p>
            </div>
            <div className="border rounded-xl p-6 bg-black text-white">
              <h3 className="font-bold text-lg">Pro</h3>
              <p className="text-2xl font-bold my-2">2,000</p>
              <p className="text-gray-300">requests / month</p>
            </div>
          </div>
          <p className="mt-4 text-gray-700">
            Exceeding the limit returns <code>429 Too Many Requests</code>.
            Upgrade your plan on the{" "}
            <a href="/pricing.html" className="underline">
              Pricing page
            </a>
            .
          </p>
        </section>
      </main>
    </>
  );
};
