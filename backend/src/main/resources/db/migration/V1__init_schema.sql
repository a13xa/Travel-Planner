-- Initial schema for Travel Planner

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email       VARCHAR(255) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    role        VARCHAR(20)  NOT NULL DEFAULT 'USER',
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE trips (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id    UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title       VARCHAR(255) NOT NULL,
    description TEXT,
    start_date  DATE         NOT NULL,
    end_date    DATE         NOT NULL,
    destination VARCHAR(255) NOT NULL,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_trips_owner ON trips(owner_id);
CREATE INDEX idx_trips_start_date ON trips(start_date);

CREATE TABLE activities (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id       UUID         NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    title         VARCHAR(255) NOT NULL,
    description   TEXT,
    date          DATE         NOT NULL,
    start_time    TIME,
    end_time      TIME,
    location_name VARCHAR(255),
    latitude      NUMERIC(10, 7),
    longitude     NUMERIC(10, 7),
    notes         TEXT,
    order_index   INTEGER      NOT NULL DEFAULT 0
);

CREATE INDEX idx_activities_trip ON activities(trip_id);
CREATE INDEX idx_activities_date ON activities(trip_id, date, order_index);

CREATE TABLE refresh_tokens (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token       VARCHAR(255) NOT NULL UNIQUE,
    expires_at  TIMESTAMPTZ  NOT NULL
);

CREATE INDEX idx_refresh_tokens_user ON refresh_tokens(user_id);
