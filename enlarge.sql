-- PODBASE, ДЗ 6. Увеличение тестового набора для замера планов.
-- Выполнять НА КОПИИ базы: 200 000 дополнительных броней поверх seed.sql.
-- Столбцы bookings заполнены как в seed, created_at и note — константы,
-- чтобы набор генерировался одним запросом и повторялся один в один.

INSERT INTO bookings (client_id, staff_id, room_id, starts_at, ends_at, closed_at, note, created_at)
SELECT (g % 20) + 1,
       (g % 4)  + 1,
       (g % 20) + 1,
       TIMESTAMP '2025-01-01 00:00' + ((g * 7) % 730) * INTERVAL '1 day' + (g % 10) * INTERVAL '2 hours',
       TIMESTAMP '2025-01-01 00:00' + ((g * 7) % 730) * INTERVAL '1 day' + (g % 10) * INTERVAL '2 hours' + INTERVAL '4 hours',
       CASE WHEN g % 5 = 0
            THEN NULL
            ELSE TIMESTAMP '2025-01-01 00:00' + ((g * 7) % 730) * INTERVAL '1 day' + (g % 10) * INTERVAL '2 hours' + INTERVAL '5 hours'
       END,
       NULL,
       TIMESTAMP '2024-12-01 00:00'
FROM generate_series(1, 200000) AS g;

-- Обновить статистику таблицы после загрузки.
ANALYZE bookings;

-- Проверить размер набора.
SELECT COUNT(*) AS bookings FROM bookings;
