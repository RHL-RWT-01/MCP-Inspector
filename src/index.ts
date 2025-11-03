import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { searchFile } from "./tools/searchFile.js";

// MCP server instance
const server = new Server(
  {
    name: "KeywordSearchMCP",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register tool list handler
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "searchFile",
        description: "Search for a specified keyword inside a text file. Returns all matching lines with line numbers.",
        inputSchema: {
          type: "object",
          properties: {
            keyword: {
              type: "string",
              description: "The keyword to search for (case-insensitive)",
            },
            filePath: {
              type: "string",
              description: "The path to the file to search in (defaults to ./sample.txt)",
            },
          },
          required: ["keyword"],
        },
      },
    ],
  };
});

// Register tool call handler
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "searchFile") {
    const { keyword, filePath } = request.params.arguments as {
      keyword: string;
      filePath?: string;
    };

    const result = await searchFile(keyword, filePath);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  }

  throw new Error(`Unknown tool: ${request.params.name}`);
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCP Server running: ready to accept requests");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
