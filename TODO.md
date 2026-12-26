# TODO List

## Phase 1: External Information & Persistence
- [ ] **UESP Integration**
    - [ ] Implement real web scraping/API fetching in `src/modules/external/uesp.ts` (Currently Mocked)
    - [ ] Implement caching layer to reduce network requests
- [ ] **Persistence Layer**
    - [ ] Implement full CRUD operations for `game_memory` in `src/db/database.ts`
    - [ ] Implement logic to auto-save notes on change

## Phase 2: Internal Information (Read)
- [ ] **SKSE Plugin (C++)**
    - [ ] Create `skyrim_bridge.cpp` to expose Player Position, Quest IDs, and Inventory
    - [ ] Compile plugin for various Skyrim versions
- [ ] **Game Bridge Enhancement**
    - [ ] Replace mocked data in `bridge/server.js` with actual data from the SKSE plugin
    - [ ] Implement robust error handling for lost connections

## Phase 3: Control (Write)
- [ ] **Action Dispatcher**
    - [ ] Implement `MoveTo` command logic
    - [ ] Implement `Interact` command logic
    - [ ] Implement `UseItem` command logic
- [ ] **Safety Layer**
    - [ ] Add validation logic to prevent invalid coordinates or items

## Infrastructure
- [ ] **Production Build**
    - [ ] Configure production build scripts
    - [ ] Add environment variable management for DB paths and Bridge ports
- [ ] **Testing**
    - [ ] Write integration tests for the Tool chain
    - [ ] Write unit tests for UESP parsing
