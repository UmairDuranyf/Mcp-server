import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js;

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";

const server = new Server({
  name: "mcp-server",
  version: "1.0.0",
}, {
  capabilities: { tools: {} },
});

export default async function handler(req, res) {
  const transport = new StreamableHTTPServerTransport({}, res);
  await server.connect(transport);
  await transport.handleRequest(req, res);
}
