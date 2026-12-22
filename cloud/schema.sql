
-- AI Lead Qualification Assistant
-- Cloudflare D1 Database Schema

-- Client leads
CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY,
    chat_id TEXT NOT NULL,
    name TEXT NOT NULL,
    service TEXT NOT NULL,
    budget TEXT NOT NULL,
    deadline TEXT NOT NULL,
    created_at TEXT NOT NULL,
    analysis TEXT,
    analysis_status TEXT DEFAULT 'pending',
    analysis_retry_status TEXT,
    analysis_retry_attempts INTEGER DEFAULT 0,
    analysis_next_attempt_at INTEGER,
    analysis_last_error TEXT,
    notification_status TEXT DEFAULT 'pending',
    notification_kind TEXT DEFAULT 'new_lead',
    notification_attempts INTEGER DEFAULT 0,
    notification_next_attempt_at INTEGER,
    notification_last_error TEXT,
    notification_sent_at TEXT,
    notification_previous_sent_at TEXT
);

-- Persistent conversation sessions
CREATE TABLE IF NOT EXISTS sessions (
    chat_id TEXT PRIMARY KEY,
    step TEXT NOT NULL,
    name TEXT,
    service TEXT,
    budget TEXT,
    deadline TEXT,
    updated_at TEXT NOT NULL
);

-- Telegram update deduplication
CREATE TABLE IF NOT EXISTS processed_updates (
    update_id INTEGER PRIMARY KEY,
    processed_at TEXT NOT NULL
);

-- Database indexes
CREATE INDEX IF NOT EXISTS idx_analysis_queue
ON leads (
    analysis_retry_status,
    analysis_next_attempt_at
);

CREATE INDEX IF NOT EXISTS idx_notification_queue
ON leads (
    notification_status,
    notification_next_attempt_at
);

CREATE INDEX IF NOT EXISTS idx_leads_chat_id
ON leads (chat_id);
