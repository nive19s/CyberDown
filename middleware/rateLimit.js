const rateLimits = new Map();

/**
 * Basic rate limiter
 * @param {number} limit - Max requests
 * @param {number} windowSec - Window in seconds
 */
export default function (limit, windowSec) {
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    const windowMs = windowSec * 1000;

    if (!rateLimits.has(ip)) {
      rateLimits.set(ip, []);
    }

    const timestamps = rateLimits.get(ip);
    const validTimestamps = timestamps.filter(ts => now - ts < windowMs);

    if (validTimestamps.length >= limit) {
      return res.status(429).json({
        error: 'Terminal throttled. Too many requests. Please wait.'
      });
    }

    validTimestamps.push(now);
    rateLimits.set(ip, validTimestamps);
    next();
  };
}
