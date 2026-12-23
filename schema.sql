-- PODBASE, ДЗ 2. Схема базы. PostgreSQL.
-- Порядок: сначала таблицы без зависимостей, затем зависимые.

DROP TABLE IF EXISTS booking_items, bookings, equipment, equipment_categories, rooms, locations, clients, staff CASCADE;

CREATE TABLE locations (
    id      SERIAL PRIMARY KEY,
    name    TEXT NOT NULL UNIQUE,
    address TEXT NOT NULL
);

CREATE TABLE rooms (
    id          SERIAL PRIMARY KEY,
    location_id INTEGER NOT NULL REFERENCES locations(id),
    name        TEXT NOT NULL,
    capacity    INTEGER NOT NULL CHECK (capacity > 0),
    hourly_rate NUMERIC(6,2) NOT NULL CHECK (hourly_rate >= 0),
    UNIQUE (location_id, name)
);

CREATE TABLE equipment_categories (
    id   SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE equipment (
    id          SERIAL PRIMARY KEY,
    category_id INTEGER NOT NULL REFERENCES equipment_categories(id),
    name        TEXT NOT NULL UNIQUE
);

CREATE TABLE clients (
    id        SERIAL PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone     TEXT NOT NULL UNIQUE
);

CREATE TABLE staff (
    id        SERIAL PRIMARY KEY,
    full_name TEXT NOT NULL UNIQUE,
    role      TEXT NOT NULL DEFAULT 'администратор'
);

CREATE TABLE bookings (
    id         SERIAL PRIMARY KEY,
    client_id  INTEGER NOT NULL REFERENCES clients(id),
    staff_id   INTEGER NOT NULL REFERENCES staff(id),
    room_id    INTEGER NOT NULL REFERENCES rooms(id),
    starts_at  TIMESTAMP NOT NULL,
    ends_at    TIMESTAMP NOT NULL CHECK (ends_at > starts_at),
    closed_at  TIMESTAMP CHECK (closed_at > starts_at),
    note       TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE booking_items (
    booking_id   INTEGER NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    equipment_id INTEGER NOT NULL REFERENCES equipment(id),
    PRIMARY KEY (booking_id, equipment_id)
);
