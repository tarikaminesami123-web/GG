-- Void Solstice - TON Payment & VIP Schema

CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT,
    balance BIGINT DEFAULT 0,
    vip_status TEXT DEFAULT 'NONE', -- NONE, BRONZE, SILVER, GOLD
    vip_expires_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS transactions (
    tx_hash TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id),
    item_id INTEGER,
    payload TEXT,
    amount_ton DECIMAL,
    status TEXT DEFAULT 'PENDING', -- PENDING, COMPLETED, FAILED
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS active_boosters (
    id SERIAL PRIMARY KEY,
    user_id TEXT REFERENCES users(id),
    booster_type TEXT,
    end_time TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast lookup during verification
CREATE INDEX idx_tx_status ON transactions(status);
CREATE INDEX idx_user_vip ON users(vip_status);