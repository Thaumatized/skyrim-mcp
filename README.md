# Skyrim MCP Server (Work in Progress)

An MCP (Model Context Protocol) server designed to provide an AI agent with deep context and interaction capabilities for *The Elder Scrolls V: Skyrim*.

## Project Status: Early Development
This project is currently in the foundational phase. The core architecture is defined, and the basic communication protocols between the MCP server, the Game Bridge, and the database have been established.

## Roadmap & Projections

### Phase 1: External Knowledge (Current Focus)
- [x] **Foundation**: MCP server skeleton and basic tool definitions.
- [ ] **UESP Integration**: Transition from basic connectivity to a full web scraper/lore parser.
- [ ] **Persistence**: Implement full CRUD operations for the SQLite-based game memory.

### Phase 2: Internal State (Upcoming)
- [ ] **SKSE Bridge**: Develop the C++ plugin to expose real-time game data (position, quest status, inventory).
- [ ] **State Sync**: Connect the MCP server to the bridge to provide real-time awareness to the AI.

### Phase 3: Game Control (Future)
- [ ] **Action Dispatcher**: Implement commands for movement, interaction, and item usage.
- [ ] **Safety Layer**: Add validation to prevent game-breaking actions.

## Current Capabilities
- **UESP Connectivity**: The server can reach the UESP wiki.
- **Persistence Schema**: Database schema is defined for notes and quest tracking.
- **Bridge Skeleton**: A local TCP bridge is available for future game data relay.

## Integration with llama.cpp (web-ui)
The `llama serve` command hosts a web interface that natively supports MCP.

To use the Skyrim MCP server with the `llama.cpp` web interface:

1.  **Build the project**: Run `pnpm run build` to generate the `dist` folder.
2.  **Start the server**: Run `llama-server --mcp-servers-config mcp.json`.

The tools will automatically appear in the web interface and the tools menu, and `llama-server` will execute them when the model calls them.

## Getting Started
1.  **Clone the repository**
2.  **Install dependencies**: `pnpm install`
3.  **Build the project**: `pnpm run build`
4.  **Configuration**: Update the `.env` file with your local paths and bridge settings.
5.  **Host**: Run the server using `pnpm run dev` or via Claude Desktop.
