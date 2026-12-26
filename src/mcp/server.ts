import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { initDb } from "../db/database.js";
import { UESPClient } from "../modules/external/uesp.js";
import net from 'net';

let db: any = null;
const uespClient = new UESPClient();

async function setup() {
  try {
    db = await initDb();
    console.error("Database initialized successfully");
  } catch (err) {
    console.error("Database initialization failed:", err);
  }
}

const server = new Server(
  { name: "skyrim-mcp-server", version: "1.0.0" },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  console.error("DEBUG: ListToolsRequest received");
  return {
    tools: [
      {
        name: "search_uesp",
        description: "Search the UESP wiki for Skyrim information",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string" },
          },
          required: ["query"],
        },
      },
      {
        name: "save_note",
        description: "Save a personal note about the game state",
        inputSchema: {
          type: "object",
          properties: {
            category: { type: "string", description: "e.g., note, quest_progress, inventory" },
            content: { type: "string" },
          },
          required: ["category", "content"],
        },
      },
      {
        name: "get_notes",
        description: "Retrieve all saved personal notes",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "get_game_state",
        description: "Get real-time state from the game via the bridge",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (!args) {
    return {
      content: [{ type: "text", text: "Missing arguments" }],
      isError: true
    };
  }

  try {
    switch (name) {
      case "search_uesp": {
        const query = args.query as string;
        const results = await uespClient.search(query);
        return {
          content: [{ type: "text", text: `UESP Results: ${results.join(", ")}` }],
        };
      }
      case "save_note": {
        const category = args.category as string;
        const content = args.content as string;
        await db.run(
          "INSERT INTO game_memory (category, content) VALUES (?, ?)",
          [category, content]
        );
        return {
          content: [{ type: "text", text: "Note saved successfully" }],
        };
      }
      case "get_notes": {
        const rows = await db.all("SELECT * FROM game_memory");
        const content = rows.map((r: any) => `[${r.category}] ${r.content}`).join("\n");
        return {
          content: [{ type: "text", text: content || "No notes saved yet." }],
        };
      }
      case "get_game_state": {
        return new Promise((resolve) => {
          const client = net.createConnection({ host: '127.0.0.1', port: 5000 });
          client.on('connect', () => {
            client.write(JSON.stringify({ command: 'get_state' }));
          });
          client.on('data', (data) => {
            const response = JSON.parse(data.toString());
            client.destroy();
            resolve({
              content: [{ type: "text", text: JSON.stringify(response.data, null, 2) }],
            });
          });
          client.on('error', (err) => {
            client.destroy();
            resolve({
              content: [{ type: "text", text: `Error connecting to bridge: ${err.message}` }],
              isError: true
            });
          });
        });
      }
      default:
        throw new Error(`Tool not found: ${name}`);
    }
  } catch (error) {
    console.error("Tool Execution Error:", error);
    return {
      content: [{ type: "text", text: `Error executing tool ${name}: ${error}` }],
      isError: true
    };
  }
});

async function main() {
  await setup();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("FATAL: Server Error:", err);
  process.exit(1);
});
