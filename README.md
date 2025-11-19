# Caching Proxy Server

A simple **Node.js caching proxy server** built with **Express.js**.  
It forwards requests to an origin server, caches responses in memory, and adds headers to indicate whether the response was served from cache or fetched from the origin.

---

## 🚀 Features

- Forward all HTTP requests to an **origin server**.
- **In-memory caching** of responses.
- Returns headers:
  - `X-Cache: MISS` → Response fetched from origin server.
  - `X-Cache: HIT` → Response served from cache.
- **Clear cache** easily via CLI command.
- Fully compatible with Insomnia, Postman, curl, or browsers.
- Logs cache hits and misses for easier debugging.

---

## 🛠️ Installation

1. Clone the repository:

```bash
git clone <url>
cd caching-proxy
```

2. Install dependencies:

```bash
npm install
```

3. Link globally to run as CLI:

```bash
npm link
```

##⚡ Usage

1. Start the proxy server

```bash
caching-proxy start -p <port> -o <origin-url>
```

Example:

```bash
caching-proxy start -p 3000 -o http://dummyjson.com
```

Runs the proxy on http://localhost:3000.
Forwards all requests to http://dummyjson.com.

2. Clear the cache

```bash
caching-proxy --clear-cache
```
