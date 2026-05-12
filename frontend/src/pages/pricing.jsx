export const PricingPage = () => {
  return (
    <>
      <main class="max-w-6xl mx-auto px-4 pt-28 pb-20">
        <h1 class="text-4xl font-bold text-center mb-4">
          Simple, Transparent Pricing
        </h1>
        <p class="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          All plans include the same high‑quality extraction, embedding‑based
          cleaning, and zero‑external‑calls privacy.
        </p>

        <div class="grid md:grid-cols-3 gap-8">
          {/* <!-- Free --> */}
          <div class="border border-gray-200 rounded-2xl p-8 flex flex-col">
            <h3 class="text-xl font-semibold">Free</h3>
            <p class="text-4xl font-bold mt-4">
              $0<span class="text-lg font-normal text-gray-500">/month</span>
            </p>
            <ul class="mt-6 space-y-3 text-gray-700 flex-1">
              <li>✓ 500 requests / month</li>
              <li>✓ AI ready context</li>
              <li>✓ No noise only rich data</li>
              <li>✓ 5 URLs per request</li>
              <li>✓ Markdown output</li>
              <li>✓ Relevance scores</li>
            </ul>
            <a
              href="/api-key.html"
              class="mt-8 inline-block border border-black text-center py-3 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              Get Free Key
            </a>
          </div>

          {/* <!-- Basic --> */}
          <div class="border border-black rounded-2xl p-8 flex flex-col relative">
            <span class="absolute top-4 right-4 bg-black text-white text-xs px-3 py-1 rounded-full">
              Popular
            </span>
            <h3 class="text-xl font-semibold">Basic</h3>
            <p class="text-4xl font-bold mt-4">
              $10<span class="text-lg font-normal text-gray-500">/month</span>
            </p>
            <ul class="mt-6 space-y-3 text-gray-700 flex-1">
              <li>✓ 1,000 requests / month</li>
              <li>✓ AI ready context</li>
              <li>✓ No noise only rich data</li>
              <li>✓ 10 URLs per request</li>
              <li>✓ Priority support</li>
            </ul>
            <a
              href="https://discord.gg/Z3XeXZwB"
              class="mt-8 inline-block bg-black text-white text-center py-3 rounded-xl font-medium hover:bg-gray-800 transition"
            >
              Join discord for updates
            </a>
          </div>

          {/* <!-- Pro --> */}
          <div class="border border-gray-200 rounded-2xl p-8 flex flex-col">
            <h3 class="text-xl font-semibold">Pro</h3>
            <p class="text-4xl font-bold mt-4">
              $30<span class="text-lg font-normal text-gray-500">/month</span>
            </p>
            <ul class="mt-6 space-y-3 text-gray-700 flex-1">
              <li>✓ 2,000 requests / month</li>
              <li>✓ AI ready context</li>
              <li>✓ No noise only rich data</li>
              <li>✓ 10 URLs per request</li>
              <li>✓ Dedicated support</li>
              <li>✓ Custom models (coming soon)</li>
            </ul>
            <a
              href="https://discord.gg/Z3XeXZwB"
              class="mt-8 inline-block border border-black text-center py-3 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              Join discord for updates
            </a>
          </div>
        </div>

        <p class="text-center mt-12 text-sm text-gray-500">
          Overages? Need higher limits?{" "}
          <a href="https://discord.gg/Z3XeXZwB" class="underline">
            Contact us
          </a>{" "}
          for enterprise plans.
        </p>
      </main>
    </>
  );
};
