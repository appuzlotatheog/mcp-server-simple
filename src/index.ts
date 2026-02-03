import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import si from "systeminformation";

const server = new Server(
  {
    name: "mcp-server-simple",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "get_system_stats",
        description: "Get current system CPU and memory usage statistics",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "get_system_stats") {
    throw new Error(`Unknown tool: ${request.params.name}`);
  }

  try {
    const [cpu, mem] = await Promise.all([si.currentLoad(), si.mem()]);

    const stats = {
      cpu: {
        currentLoad: cpu.currentLoad.toFixed(2) + "%",
        avgLoad: cpu.avgLoad.toFixed(2) + "%",
      },
      memory: {
        total: (mem.total / 1024 / 1024 / 1024).toFixed(2) + " GB",
        used: (mem.used / 1024 / 1024 / 1024).toFixed(2) + " GB",
        free: (mem.free / 1024 / 1024 / 1024).toFixed(2) + " GB",
        usagePercent: ((mem.used / mem.total) * 100).toFixed(2) + "%",
      },
    };

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(stats, null, 2),
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error fetching system stats: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Simple MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
