-- PODBASE, ДЗ 3. Три запроса SELECT для администратора.
-- Запуск на базе из ДЗ 2 (schema.sql + seed.sql), PostgreSQL.
-- Контрольная дата для статусов: 01.12.2026 00:00.
-- Статусы инвентаря: свободен = нет открытых броней; в брони = числится
-- за незакрытой бронью, сеанс заканчивается после контрольной даты;
-- не возвращён = незакрытая бронь, чей сеанс должен был пройти до неё.

-- ============================================================================
-- Запрос 1. Список комнат для клиента.
-- Что показывает: первые 10 комнат, отсортированные по цене часа.
-- Вход: без параметров. Ожидание: 10 строк, от 1200 до 600 руб/час.
-- Для страницы: не используется.
SELECT r.id,
       r.name,
       l.name AS location,
       r.capacity,
       r.hourly_rate
FROM rooms r
JOIN locations l ON l.id = r.location_id
ORDER BY r.hourly_rate DESC, r.id
LIMIT 10;

-- ============================================================================
-- Запрос 2. Поиск инвентаря по фрагменту + только свободный.
-- Что показывает: единицы, у которых фрагент есть в названии или категории,
-- и которые свободны: нет ни одной незакрытой брони с этой единицей.
-- Вход 1: фрагент 'микро' — 4 строки без фильтра, 1 свободная (AKG P5s).
-- Вход 2: фрагент 'стойка' — 4 строки без фильтра, 2 свободные (журавль, настольная).
-- Сравнение: смена фрагента меняет набор, фильтр убирает занятый инвентарь
-- (Shure SM58 — ночная бронь № 20, стойка K&M — незакрытая бронь № 21).
-- Для страницы: тот же запрос с '%%' — весь каталог из 20 строк.
SELECT e.id,
       e.name,
       c.name AS category
FROM equipment e
JOIN equipment_categories c ON c.id = e.category_id
WHERE (e.name ILIKE '%микро%' OR c.name ILIKE '%микро%')
  AND NOT EXISTS (
      SELECT 1
      FROM booking_items bi
      JOIN bookings b ON b.id = bi.booking_id
      WHERE bi.equipment_id = e.id
        AND b.closed_at IS NULL
  )
ORDER BY e.id;

-- ============================================================================
-- Запрос 3. Список операций: брони со статусом и длительностью.
-- Что показывает: последние 10 броней. Длительность сеанса в часах — вычисляемый
-- столбец. Статус на контрольную дату 01.12.2026. Открытость проверяется через
-- closed_at IS NULL, отсутствующий комментарий заменён через COALESCE.
-- Вход: контрольная дата 01.12.2026. Ожидание: 10 строк; есть записи
-- с NULL (открытые брони № 20-24) и без NULL (закрытые).
-- Для страницы: не используется.
SELECT b.id,
       cl.full_name AS client,
       r.name AS room,
       ROUND(EXTRACT(EPOCH FROM (b.ends_at - b.starts_at)) / 3600, 1) AS hours,
       CASE
           WHEN b.closed_at IS NOT NULL THEN 'закрыта'
           WHEN b.starts_at > TIMESTAMP '2026-12-01 00:00' THEN 'запланирована'
           WHEN b.ends_at > TIMESTAMP '2026-12-01 00:00' THEN 'идёт'
           ELSE 'просрочена'
       END AS status,
       COALESCE(b.note, '—') AS note
FROM bookings b
JOIN clients cl ON cl.id = b.client_id
JOIN rooms r ON r.id = b.room_id
ORDER BY b.id DESC
LIMIT 10;

-- ============================================================================
-- Каталог инвентаря со статусами — вариант для страницы ДЗ 7.
SELECT e.id,
       e.name,
       c.name AS category,
       CASE
           WHEN b.id IS NULL THEN 'свободен'
           WHEN b.ends_at > TIMESTAMP '2026-12-01 00:00' THEN 'в брони'
           ELSE 'не возвращён'
       END AS status
FROM equipment e
JOIN equipment_categories c ON c.id = e.category_id
LEFT JOIN LATERAL (
    SELECT b.id, b.ends_at
    FROM bookings b
    JOIN booking_items bi ON bi.booking_id = b.id
    WHERE bi.equipment_id = e.id
      AND b.closed_at IS NULL
    ORDER BY b.ends_at DESC
    LIMIT 1
) b ON TRUE
ORDER BY e.id;
