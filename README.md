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

## Таблицы

### locations — площадки

Где расположены комнаты.

| Поле | Тип | Правила |
| --- | --- | --- |
| id | SERIAL | PRIMARY KEY |
| name | TEXT | NOT NULL, UNIQUE |
| address | TEXT | NOT NULL |

### rooms — комнаты

Комнаты для репетиций. Одна площадка содержит много комнат (1:N, `rooms.location_id → locations.id`).

| Поле | Тип | Правила |
| --- | --- | --- |
| id | SERIAL | PRIMARY KEY |
| location_id | INTEGER | NOT NULL, FK → locations.id |
| name | TEXT | NOT NULL, UNIQUE вместе с location_id |
| capacity | INTEGER | NOT NULL, CHECK (capacity > 0) |
| hourly_rate | NUMERIC(6,2) | NOT NULL, CHECK (hourly_rate >= 0), ₽/час |

### equipment_categories — категории инвентаря

Справочник категорий: микрофон, комбик, стойка, педаль, кабель.

| Поле | Тип | Правила |
| --- | --- | --- |
| id | SERIAL | PRIMARY KEY |
| name | TEXT | NOT NULL, UNIQUE |

### equipment — инвентарь

Единицы инвентаря, которые выдают вместе с комнатой. Категория — 1:N (`equipment.category_id → equipment_categories.id`).

| Поле | Тип | Правила |
| --- | --- | --- |
| id | SERIAL | PRIMARY KEY |
| category_id | INTEGER | NOT NULL, FK → equipment_categories.id |
| name | TEXT | NOT NULL, UNIQUE |

### clients — клиенты

Кто бронирует комнаты.

| Поле | Тип | Правила |
| --- | --- | --- |
| id | SERIAL | PRIMARY KEY |
| full_name | TEXT | NOT NULL |
| phone | TEXT | NOT NULL, UNIQUE |

### staff — сотрудники

Администраторы, которые оформляют брони.

| Поле | Тип | Правила |
| --- | --- | --- |
| id | SERIAL | PRIMARY KEY |
| full_name | TEXT | NOT NULL, UNIQUE |
| role | TEXT | NOT NULL, DEFAULT 'администратор' |

### bookings — брони

Сеанс: клиент, комната, время. `closed_at IS NULL` — бронь открыта. `note` может быть NULL.

| Поле | Тип | Правила |
| --- | --- | --- |
| id | SERIAL | PRIMARY KEY |
| client_id | INTEGER | NOT NULL, FK → clients.id |
| staff_id | INTEGER | NOT NULL, FK → staff.id |
| room_id | INTEGER | NOT NULL, FK → rooms.id |
| starts_at | TIMESTAMP | NOT NULL |
| ends_at | TIMESTAMP | NOT NULL, CHECK (ends_at > starts_at) |
| closed_at | TIMESTAMP | NULL, CHECK (closed_at > starts_at) |
| note | TEXT | NULL |
| created_at | TIMESTAMP | NOT NULL, DEFAULT now() |

### booking_items — позиции брони

Связующая таблица M:N: брони ↔ инвентарь.

| Поле | Тип | Правила |
| --- | --- | --- |
| booking_id | INTEGER | NOT NULL, FK → bookings.id |
| equipment_id | INTEGER | NOT NULL, FK → equipment.id |
| PK | — | (booking_id, equipment_id) |

## Связи

1:N:
- `locations.id → rooms.location_id`
- `equipment_categories.id → equipment.category_id`
- `clients.id → bookings.client_id`
- `staff.id → bookings.staff_id`
- `rooms.id → bookings.room_id`

M:N через `booking_items`:
- `bookings.id → booking_items.booking_id`
- `equipment.id → booking_items.equipment_id`

Одна бронь включает несколько единиц инвентаря, одна единица встречается в разных бронях в разное время. Эту связь хранит `booking_items`.

## Пример нормализации

Название категории вынесено в `equipment_categories`. Без таблицы слово «микрофон» повторялось бы в каждой единице, а опечатка создала бы новую группу и сломала фильтры. Теперь название правится один раз в справочнике.
