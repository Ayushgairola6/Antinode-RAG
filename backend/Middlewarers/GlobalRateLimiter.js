const windowMs = 60_000;
const maxRequests = 70;
const hits = new Map(); // ip → { count, resetTime }

export function globalRateLimiter(req, res, next) {
  const now = Date.now();
  const clientIp = req.ip || req.socket.remoteAddress;
  let entry = hits.get(clientIp);

  if (!entry || now > entry.resetTime) {
    entry = { count: 1, resetTime: now + windowMs };
    hits.set(clientIp, entry);
    return next();
  }

  if (entry.count >= maxRequests) {
    return res.status(429).json({
      message: "Global rate limit exceeded. Please slow down.",
    });
  }

  entry.count++;
  next();
}

// Clean stale entries every 2 minutes
setInterval(() => {
  const cutoff = Date.now();
  for (const [ip, entry] of hits) {
    if (entry.resetTime < cutoff) hits.delete(ip);
  }
}, 120_000).unref();
