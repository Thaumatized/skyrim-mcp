# Development Plan: Skyrim MCP Server

## Context
The goal is to build an MCP (Model Context Protocol) server that enables an AI agent to navigate, understand, and interact with *The Elder Scrolls V: Skyrim*. This requires a multi-phase approach to provide the AI with external knowledge (UESP), internal game state (real-time data), and control over the game world.

## Architecture
The system uses a decoupled three-tier architecture to ensure stability and security:
1.  **MCP Server (TypeScript/Node.js):** The primary interface for the AI. Handles tool routing, UESP scraping, and persistent game state.
2.  **Game Bridge (TCP/UDP):** A network relay that decouples the MCP server from the game process.
3.  **SKSE Plugin (C++):** A Skyrim Script Extender (SKSE) plugin that runs inside the game, exposing internal variables and executing commands via the Game Bridge.

## Implementation Phases

### Phase 1: External Information & Persistence
- **UESP Integration:** Build a module to fetch and cache lore/mechanics from the UESP wiki.
- **Game Memory:** Implement a SQLite database to store persistent "notes" and progress (e.g., "Where is the Dragon Egg?").
- **Core Tools:** Create `search_uesp`, `save_note`, and `get_notes`.

### Phase 2: Internal Information (Read)
- **SKSE Bridge:** Develop a C++ plugin to export player coordinates, active quest IDs, and inventory lists to a local socket.
- **Game State Provider:** Build a Node.js bridge to consume this socket data and expose it via tools like `get_game_state` and `get_quest_details`.

### Phase 3: Control (Write)
- **Action Dispatcher:** Create a system to translate AI high-level commands (e.g., "Go to the forge") into specific coordinate sets or interaction IDs.
- **Command Execution:** Expand the SKSE plugin to support `MoveTo`, `Interact`, and `UseItem` functions.
- **Safety Layer:** Implement validation in the Game Bridge to prevent the AI from performing actions that might break the save file.

## Critical Files
- `src/mcp/server.ts` (Main entry point & tool definitions)
- `src/modules/external/uesp.ts` (UESP scraping logic)
- `src/modules/internal/bridge.ts` (Socket communication)
- `src/db/schema.sql` (Persistence schema)
- `skse/plugins/skyrim_bridge.cpp` (Internal game access)

## Verification
- **Integration Test:** "Find the nearest blacksmith and buy 10 Iron Ingots."
- **Manual Test:** Verify UESP tool returns correct markdown and SKSE plugin correctly updates the bridge socket.