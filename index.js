import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new Server({
  name: "mcp-server",
  version: "1.0.0",
}, {
  capabilities: {},
});

async function main() {
  const transport = new StdioTransport();
  await server.connect(transport);
}

main().catch(console.error);
