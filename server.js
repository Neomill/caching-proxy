import express from "express";

/**
 * In-memory cache to store responses.
 * Key: normalized full request URL (path + query)
 * Value: { body: string, headers: object }
 */
const cache = new Map();

/**
 * Clears the in-memory cache.
 */
export function clearCache() {
  cache.clear();
  console.log("🗑️  Cache cleared.");
}

/**
 * Fetches the response from the origin server.
 * @param {string} url - Full URL to request from the origin server
 * @returns {Promise<{body: string, headers: object, status: number}>}
 */
async function fetchFromOrigin(url) {
  const originResponse = await fetch(url);
  const body = await originResponse.text();

  const headers = {};
  originResponse.headers.forEach((value, key) => {
    headers[key] = value;
  });

  return {
    body,
    headers,
    status: originResponse.status,
  };
}

/**
 * Normalizes the cache key for each request.
 * Ensures unique cache entry per path + query string.
 * @param {string} origin - Base origin URL
 * @param {express.Request} req - Express request object
 * @returns {string} cache key
 */
function getCacheKey(origin, req) {
  const url = new URL(req.originalUrl, origin);
  return url.toString();
}

/**
 * Starts the caching proxy server.
 * @param {number} port - Port to listen on
 * @param {string} origin - Origin server URL to forward requests to
 */
export function startServer(port, origin) {
  const app = express();

  console.log(`🚀 Proxy server running at http://localhost:${port}`);
  console.log(`➡️ Forwarding all requests to: ${origin}`);

  app.use(async (req, res) => {
    const cacheKey = getCacheKey(origin, req);
    console.log("Request URL:", req.originalUrl, "| Cache key:", cacheKey);

    // Serve from cache if available
    if (cache.has(cacheKey)) {
      const cached = cache.get(cacheKey);

      // Remove previous X-Cache in cached headers (just in case)
      const safeHeaders = { ...cached.headers };
      delete safeHeaders["x-cache"];
      delete safeHeaders["X-Cache"];

      res.set({ ...safeHeaders, "X-Cache": "HIT" });
      res.status(200).send(cached.body);
      return;
    }

    // MISS: fetch from origin
    console.log("Cache MISS ⚡");
    try {
      const { body, headers, status } = await fetchFromOrigin(cacheKey);

      cache.set(cacheKey, { body, headers });

      const safeHeaders = { ...headers };
      delete safeHeaders["x-cache"];
      delete safeHeaders["X-Cache"];

      res.set({ ...safeHeaders, "X-Cache": "MISS" });
      res.status(status).send(body);
    } catch (error) {
      console.error("❌ Error fetching from origin:", error);
      res.status(500).send("Error contacting origin server");
    }
  });

  app.listen(port, () => {
    console.log(`🌐 Server ready → http://localhost:${port}`);
  });
}
