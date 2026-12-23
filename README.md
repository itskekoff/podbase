# PODBASE — рабочее место администратора репетиционной базы

Сервис бронирования репетиционных комнат и оборудования. Внутренний интерфейс для сотрудников базы.

## Сотрудник и его задача

Администратор базы М. Орлова. Задача: найти клиенту свободную комнату и инвентарь, оформить бронь, после сеанса закрыть её.

## Сценарий от начала до конца

1. Клиент просит комнату на вечер плюс микрофон и комбик.
2. Администратор ищет по названию свободный инвентарь и выбирает свободную комнату.
3. Оформляет бронь: клиент, комната, время сеанса, выбранные единицы инвентаря.
4. Создаются записи: бронь в `bookings` и по одной позиции на единицу инвентаря в `booking_items`.
5. После сеанса администратор закрывает бронь — заполняет `closed_at`. Инвентарь снова свободен.

## Правила данных

- Одна бронь — одна комната и несколько единиц инвентаря (0..N).
- Единица инвентаря может быть только в одной незакрытой брони. Дубль внутри брони исключает составной ключ `booking_items`.
- Комната свободна, если на выбранное время нет пересекающейся брони.
- Бронь без `closed_at` — открытая: сеанс идёт или его не закрыли вовремя.
- Инвентарь считается возвращённым, когда закрыта бронь с его позицией.

## Вопрос для будущего отчёта

Какие брони просрочены на контрольную дату 01.12.2026 и у кого просрочка закрытия выше средней?

## Схема БД

Порядок запуска на пустой базе:

```
psql -d podbase -f schema.sql
psql -d podbase -f seed.sql
```

### Таблицы

| Таблица | Назначение |
| --- | --- |
| locations | Площадки, где расположены комнаты |
| rooms | Комнаты для репетиций |
| equipment_categories | Справочник категорий инвентаря |
| equipment | Единицы инвентаря |
| clients | Клиенты |
| staff | Администраторы |
| bookings | Брони: клиент, комната, время сеанса |
| booking_items | Позиции брони — связующая таблица M:N брони и инвентаря |

Поля, типы, ключи и ограничения описаны в `schema.sql`.

### Связи

1:N:
- `locations.id → rooms.location_id`
- `equipment_categories.id → equipment.category_id`
- `clients.id → bookings.client_id`
- `staff.id → bookings.staff_id`
- `rooms.id → bookings.room_id`

M:N через `booking_items`:
- `bookings.id → booking_items.booking_id`
- `equipment.id → booking_items.equipment_id`

### ER-диаграмма

```mermaid
erDiagram
    LOCATIONS ||--o{ ROOMS : "содержит"
    EQUIPMENT_CATEGORIES ||--o{ EQUIPMENT : "группирует"
    CLIENTS ||--o{ BOOKINGS : "бронирует"
    STAFF ||--o{ BOOKINGS : "оформляет"
    ROOMS ||--o{ BOOKINGS : "для сеанса"
    BOOKINGS ||--|{ BOOKING_ITEMS : "содержит"
    EQUIPMENT ||--o{ BOOKING_ITEMS : "входит в"

    LOCATIONS {
        int id PK
        text name UK
        text address
    }
    ROOMS {
        int id PK
        int location_id FK
        text name
        int capacity
        numeric hourly_rate
    }
    EQUIPMENT_CATEGORIES {
        int id PK
        text name UK
    }
    EQUIPMENT {
        int id PK
        int category_id FK
        text name UK
    }
    CLIENTS {
        int id PK
        text full_name
        text phone UK
    }
    STAFF {
        int id PK
        text full_name UK
        text role
    }
    BOOKINGS {
        int id PK
        int client_id FK
        int staff_id FK
        int room_id FK
        timestamp starts_at
        timestamp ends_at
        timestamp closed_at
        text note
        timestamp created_at
    }
    BOOKING_ITEMS {
        int booking_id PK, FK
        int equipment_id PK, FK
    }
```

### Пример нормализации

Название категории вынесено в `equipment_categories`. Без таблицы слово «микрофон» повторялось бы в каждой единице, а опечатка создала бы новую группу и сломала фильтры. Теперь название правится один раз в справочнике.

## Тестовые данные

Число строк по таблицам после `seed.sql`:

| Таблица | Строк |
| --- | --- |
| locations | 3 |
| rooms | 20 |
| equipment_categories | 5 |
| equipment | 20 |
| clients | 20 |
| staff | 4 |
| bookings | 27 |
| booking_items | 32 |

Короткие справочники: `locations` (3 площадки), `equipment_categories` (5 категорий), `staff` (4 администратора) — полные перечни, больше на базе нет.

Особые случаи в данных:
- открытые брони: `closed_at IS NULL` — № 7, 13, 19, 20–24;
- инвентарь без операций: № 12, 16, 20;
- границы периода: бронь № 1 начинается ровно 01.11.2026 00:00 (входит в ноябрь), бронь № 20 — ровно 01.12.2026 00:00 (не входит);
- разные итоги у сотрудников за ноябрь: Орлова 8, Левин 6, Ким 3, Гуров 2.

## Проверка ограничений (отдельно от seed.sql)

1. Позиция с несуществующим инвентарём:

```sql
INSERT INTO booking_items (booking_id, equipment_id) VALUES (1, 999);
-- ERROR: insert or update on table "booking_items" violates foreign key
-- constraint "booking_items_equipment_id_fkey"
-- DETAIL: Key (equipment_id)=(999) is not present in table "equipment".
```

Сработал внешний ключ `booking_items_equipment_id_fkey`.

2. Дубль телефона клиента:

```sql
INSERT INTO clients (full_name, phone) VALUES ('Дубль', '+7 900 101-01-01');
-- ERROR: duplicate key value violates unique constraint "clients_phone_key"
-- DETAIL: Key (phone)=(+7 900 101-01-01) already exists.
```

Сработал UNIQUE `clients_phone_key`. Число записей в обоих случаях не изменилось (клиентов — 20).
