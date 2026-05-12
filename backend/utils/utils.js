// handles global rate limits of the whole API
const TotalRequestCounter = {
  time: new Date().toISOString(),
  counter: 0,
};

// global rate-limitation handler to limit the total number of requests per minute for the whole API
export async function HandleGlobalRateLimits(req, res, next) {
  try {
    const currentTime = new Date().toISOString(); //the time when this request has sent
    const maxPerMinuteThreshold = 50;

    // if the time matches
    if (TotalRequestCounter.time === currentTime) {
      // if the threshold has reached
      if (TotalRequestCounter.counter > maxPerMinuteThreshold) {
        return res.status(429).json({
          message:
            "You have been rate-limited by the global rate-limitation please wait and try again later after a few seconds",
        });
      }
      //   if the counter is within limits let the request pass
      return next();
    }

    // if the time does not match  update the time and counter
    TotalRequestCounter.counter = 1;
    TotalRequestCounter.time = currentTime;
    // let the request pass
    return next();
  } catch (err) {
    console.error(`Global rate-limite handler error:${err}`);
    return res
      .status(500)
      .json({ message: "Something went wrong while processing this request" });
  }
}

const Queue = new Map(); // key -> { time: string, counter: number }
// individual rate-limitation handler to limit the number of requests per minute for each api key
export async function IndividualRateLimtHandler(req, res, next) {
  try {
    const key_id = req.key;

    if (!key_id || typeof key_id !== "string") {
      return res.status(402).json({ message: "Invalid api-key" });
    }

    const maxPerMinuteThreshold = 10; // you can adjust this per key if needed
    const now = new Date();
    // Round to the current minute to make window comparison reliable
    const currentWindow = now.toISOString().slice(0, 16); // "2026-05-09T12:34"

    // Retrieve or initialise the record for this key
    let record = Queue.get(key_id);
    if (!record) {
      record = { time: currentWindow, counter: 1 };
      Queue.set(key_id, record);
      return next();
    }

    // Same time window?
    if (record.time === currentWindow) {
      // Check threshold
      if (record.counter >= maxPerMinuteThreshold) {
        return res.status(429).json({
          message:
            "You have been rate-limited. Please wait and try again later.",
        });
      }
      // Within limit – increment and let pass
      record.counter += 1;
      return next();
    }

    // New time window – reset counter
    record.time = currentWindow;
    record.counter = 1;
    return next();
  } catch (err) {
    console.error(`Individual rate-limitation handler error: ${err}`);
    return res
      .status(500)
      .json({ message: "Something went wrong while processing this request" });
  }
}
