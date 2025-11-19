#!/usr/bin/env node
import { program } from "commander";
import { startServer, clearCache } from "./server.js";

program.version("1.0.0").description("A caching proxy server");

// Global option to clear cache
program.option("--clear-cache", "Clear the cache", () => {
  clearCache();
  console.log("Cache cleared.");
  process.exit(0);
});

// Start command
program
  .command("start")
  .description("Start the proxy server")
  .requiredOption("-p, --port <port>", "Port to run the server on")
  .requiredOption("-o, --origin <origin>", "Origin server URL")
  .action((options) => {
    const port = parseInt(options.port);
    const origin = options.origin;

    startServer(port, origin);
  });

program.parse(process.argv);
