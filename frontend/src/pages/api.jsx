import React from "react";
export const API = () => {
  const [userKey, setUserKey] = React.useState(["No api key generated yet."]);
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const GetApiKey = async () => {
    setLoading(true);
    if (!email) {
      setLoading(false);

      alert("Please enter a valid email address.");
      return;
    }
    try {
      const response = await fetch(
        "https://ThornsOfSnow-Antinode-server-main1.hf.space/api/get-key",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
          }),
        }
      );
      const data = await response.json();
      if (response.ok) {
        setUserKey([data.apiKey]);
      } else {
        setUserKey([data.error || "Failed to generate API key."]);
      }
    } catch (error) {
      setUserKey(["An error occurred while generating the API key."]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <main className="max-w-xl mx-auto px-4 pt-28 pb-20">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Get Your API Key
        </h1>
        <p className="text-gray-700 text-center mb-8">
          One free key gives you 500 requests/month. No credit card required.
        </p>

        <form id="key-form" className="space-y-6">
          <div>
            <label for="email" className="block text-sm font-medium mb-1">
              Email address
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              id="email"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="you@example.com"
            />
          </div>
          <button
            disabled={loading === true}
            onClick={(e) => {
              e.preventDefault();
              GetApiKey();
            }}
            className={`w-full ${
              loading === true
                ? "bg-green-500 opacity-60"
                : "bg-black opacity-100 hover:bg-gray-800"
            } text-white py-3 rounded-xl font-semibold  transition`}
          >
            {loading === true ? "Generating..." : "Generate API Key"}
          </button>
        </form>

        <div id="result" className="mt-8  p-4 bg-gray-50 border rounded-xl">
          <p className="text-sm text-gray-600">Your API key:</p>
          {userKey?.map((key, index) => {
            return (
              <>
                <ul
                  key={index}
                  id="api-key-display"
                  className="block mt-2 text-lg font-mono break-all"
                >
                  {key}
                </ul>
              </>
            );
          })}
          <p className="mt-4 text-sm text-gray-500">Store it safely</p>
        </div>

        {/* <script> */}
        {/* {document
          .getElementById("key-form")
          .addEventListener("submit", async (e) => {
            e.preventDefault();
            const email = document.getElementById("email").value;
            // Simulate API call – replace with real fetch
            const fakeKey =
              "ant-" +
              Array(32)
                .fill(0)
                .map(() => Math.random().toString(36).substring(2))
                .join("")
                .slice(0, 64);
            document.getElementById("api-key-display").textContent = fakeKey;
            document.getElementById("result").classNameList.remove("hidden");
          })} */}
        {/* </script> */}
      </main>
    </>
  );
};
