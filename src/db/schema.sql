CREATE TABLE IF NOT EXISTS game_memory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL, -- e.g., 'note', 'quest_progress', 'inventory_history'
    content TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS quest_status (
    quest_id TEXT PRIMARY KEY,
    name TEXT,
    status TEXT,
    last_updated DATETIME DEFAULT CURRENT_TIMESTAMP
);
