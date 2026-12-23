# ДЗ 6. Импорт CSV, выгрузка отчёта, индекс

База: schema.sql + seed.sql из ДЗ 2. Команды ниже — psql (или COPY в pgAdmin).

## 1. Импорт новых клиентов

Файл `import_clients.csv`: 5 записей, заголовок `full_name,phone`, разделитель — запятая, кодировка UTF-8. Порядок столбцов совпадает с таблицей `clients` (id назначает SERIAL, его в CSV нет). Связи не задействованы.

Порядок загрузки:

```
psql -d podbase -c "SELECT COUNT(*) FROM clients;"   -- до: 20
\copy clients (full_name, phone) FROM 'import_clients.csv' WITH (FORMAT csv, HEADER true)
psql -d podbase -c "SELECT COUNT(*) FROM clients;"   -- после: 25
```

Строк до загрузки: 20. Строк после: 25. Добавлено 5 — совпадает с числом записей в файле без заголовка.

Новые строки: id 21–25 (Ева Лебедева, Тимур Салиев, Ольга Крайнова, Пётр Дым, Юля Ветрова).

## 2. Проверка некорректной строки

Файл `import_bad_items.csv` — одна строка: позиция `1,999`, инвентарь № 999 не существует. Отдельный импорт в `booking_items`:

```
\copy booking_items (booking_id, equipment_id) FROM 'import_bad_items.csv' WITH (FORMAT csv, HEADER true)
```

PostgreSQL отказал:

```
ERROR:  insert or update on table "booking_items" violates foreign key constraint "booking_items_equipment_id_fkey"
DETAIL:  Key (equipment_id)=(999) is not present in table "equipment".
```

Причина: внешний ключ `booking_items_equipment_id_fkey` — связанной строки в `equipment` нет. Число записей не изменилось: до и после проверки в `booking_items` 32 строки.

## 3. Выгрузка отчёта

Отчёт «брони за ноябрь 2026, не менее 5 на сотрудника» (последний запрос из `reports.sql`). Выгрузка:

```
\copy (SELECT s.full_name, COUNT(*) AS bookings
       FROM bookings b JOIN staff s ON s.id = b.staff_id
       WHERE b.starts_at >= TIMESTAMP '2026-11-01 00:00'
         AND b.starts_at <  TIMESTAMP '2026-12-01 00:00'
       GROUP BY s.full_name
       HAVING COUNT(*) >= 5
       ORDER BY bookings DESC) TO 'report_november.csv' WITH (FORMAT csv, HEADER true)
```

Файл `report_november.csv`. Сверка с SQL: названия и порядок столбцов совпадают (`full_name,bookings`), строк 2, значения — Орлова М. 8, Левин И. 6.

## 4. Индекс и сравнение планов

Запрос — фильтр броней по дате (как в отчёте 1 из ДЗ 4, даты выдачи):

```sql
SELECT COUNT(*) FROM bookings
WHERE starts_at >= TIMESTAMP '2026-11-01 00:00'
  AND starts_at <  TIMESTAMP '2026-11-02 00:00';
```

Предлагаемый индекс по `starts_at` помогает условию на дату начала: поиск брони за период идёт по диапазону значений.

Увеличенный набор: НА КОПИИ базы выполнить `enlarge.sql` — INSERT ... SELECT из generate_series добавляет 200 000 броней поверх seed (27 → 200 027), затем `ANALYZE bookings`. В замере выше — 275 строк за 01.11.2026.

До индекса по `starts_at` в базе не было (только PK по id). План до (`EXPLAIN ANALYZE`, Seq Scan):

```
Finalize Aggregate  (cost=4786.46..4786.47 rows=1 width=8) (actual time=7.129..8.154 rows=1 loops=1)
  ->  Gather  (cost=4786.35..4786.46 rows=1 width=8) (actual time=7.081..8.148 rows=2 loops=1)
        Workers Planned: 1
        Workers Launched: 1
        ->  Partial Aggregate  (cost=3786.35..3786.36 rows=1 width=8) (actual time=6.165..6.166 rows=1 loops=2)
              ->  Parallel Seq Scan on bookings  (cost=0.00..3785.94 rows=163 width=0) (actual time=0.027..6.152 rows=138 loops=2)
                    Filter: ((starts_at >= '2026-11-01 00:00:00'::timestamp without time zone) AND (starts_at < '2026-11-02 00:00:00'::timestamp without time zone))
                    Rows Removed by Filter: 99876
Planning Time: 0.058 ms
Execution Time: 8.173 ms
```

Индекс:

```sql
CREATE INDEX idx_bookings_starts_at ON bookings (starts_at);
```

План после (тот же SQL, те же данные):

```
Aggregate  (cost=772.21..772.22 rows=1 width=8) (actual time=0.257..0.258 rows=1 loops=1)
  ->  Bitmap Heap Scan on bookings  (cost=7.13..771.52 rows=277 width=0) (actual time=0.058..0.244 rows=275 loops=1)
        Recheck Cond: ((starts_at >= '2026-11-01 00:00:00'::timestamp without time zone) AND (starts_at < '2026-11-02 00:00:00'::timestamp without time zone))
        Heap Blocks: exact=275
        ->  Bitmap Index Scan on idx_bookings_starts_at  (cost=0.00..7.06 rows=277 width=0) (actual time=0.028..0.029 rows=275 loops=1)
              Index Cond: ((starts_at >= '2026-11-01 00:00:00'::timestamp without time zone) AND (starts_at < '2026-11-02 00:00:00'::timestamp without time zone))
Planning Time: 0.108 ms
Execution Time: 0.271 ms
```

Вывод. Способ доступа к `bookings` изменился с `Parallel Seq Scan` на `Bitmap Index Scan` по новому индексу `idx_bookings_starts_at`. PostgreSQL выбрал индекс, потому что запрос читает малую долю строк (275 из 200 027, ~0.14%), и чтение по индексу дешевле полного прохода: 8.17 мс → 0.27 мс. Последовательное сканирование в плане до индекса было оправдано: индекса по `starts_at` не было, а полноэкранный проход — единственный способ отфильтровать строки.
