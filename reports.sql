-- PODBASE, ДЗ 4. Три SQL-отчёта для администратора.
-- Запуск на базе из ДЗ 2 (schema.sql + seed.sql), PostgreSQL.
-- Отчёт 2 пойдёт на страницу ДЗ 7? НЕТ: на страницу берётся отчёт 1
-- за ноябрь (вариант с HAVING >= 5 в конце файла).

-- ============================================================================
-- Отчёт 1. Итоги за период: брони по сотрудникам и месяцам.
-- Вопрос: в каких месяцах 2026 года кто из администраторов оформил
-- не менее трёх броней?
-- Период: дата брони >= 2026-01-01 00:00 и < 2027-01-01 00:00.
-- Границы проверены: бронь № 1 начинается ровно 01.11.2026 00:00 — входит
-- в ноябрь; бронь № 20 начинается ровно 01.12.2026 00:00 — в ноябрь не входит.
-- Ожидание: ноябрь — Орлова 8, Левин 6, Ким 3 (Гуров с 2 не проходит HAVING).
-- Для страницы: не этот запрос, а его ноябрьский вариант с HAVING >= 5 ниже.
SELECT DATE_TRUNC('month', b.starts_at) AS month,
       s.full_name AS staff,
       COUNT(*) AS bookings
FROM bookings b
JOIN staff s ON s.id = b.staff_id
WHERE b.starts_at >= TIMESTAMP '2026-01-01 00:00'
  AND b.starts_at <  TIMESTAMP '2027-01-01 00:00'
GROUP BY DATE_TRUNC('month', b.starts_at), s.full_name
HAVING COUNT(*) >= 3
ORDER BY month, bookings DESC;

-- ============================================================================
-- Отчёт 2. Сроки и просрочки: брони с просрочкой закрытия выше средней.
-- Вопрос: какие брони на контрольную дату 01.12.2026 просрочены и у кого
-- просрочка выше средней по той же выборке?
-- Правило: бронь началась до контрольной даты, сеанс должен был закончиться
-- до неё, а закрытия либо нет (closed_at IS NULL), либо оно позже ends_at.
-- Просрочка = COALESCE(closed_at, контрольная дата) - ends_at.
-- Ручные проверки:
--   бронь № 7: сеанс до 18.11 22:00, не закрыта, просрочка 12 суток 2 ч = 290 ч;
--   бронь № 6: закрыта 02.12, ПОСЛЕ контрольной даты, просрочка 396 ч.
-- Средняя по выборке ~132.5 ч, обе проверки выше средней.
-- Для страницы: не используется.
SELECT b.id,
       cl.full_name AS client,
       r.name AS room,
       b.ends_at AS due_at,
       b.closed_at,
       ROUND(EXTRACT(EPOCH FROM (COALESCE(b.closed_at, TIMESTAMP '2026-12-01 00:00') - b.ends_at)) / 3600, 1) AS overdue_hours
FROM bookings b
JOIN clients cl ON cl.id = b.client_id
JOIN rooms r ON r.id = b.room_id
WHERE b.starts_at < TIMESTAMP '2026-12-01 00:00'
  AND b.ends_at <= TIMESTAMP '2026-12-01 00:00'
  AND (b.closed_at IS NULL OR b.closed_at > b.ends_at)
  AND ROUND(EXTRACT(EPOCH FROM (COALESCE(b.closed_at, TIMESTAMP '2026-12-01 00:00') - b.ends_at)) / 3600, 1) > (
        SELECT ROUND(AVG(EXTRACT(EPOCH FROM (COALESCE(b2.closed_at, TIMESTAMP '2026-12-01 00:00') - b2.ends_at)) / 3600), 1)
        FROM bookings b2
        WHERE b2.starts_at < TIMESTAMP '2026-12-01 00:00'
          AND b2.ends_at <= TIMESTAMP '2026-12-01 00:00'
          AND (b2.closed_at IS NULL OR b2.closed_at > b2.ends_at)
  )
ORDER BY overdue_hours DESC;

-- ============================================================================
-- Отчёт 3. Лента событий: начала сеансов и закрытия броней.
-- Вопрос: что происходило с комнатами — когда начинались сеансы и когда брони
-- закрывались? Оба события объединены через UNION ALL, для каждой строки:
-- время, тип события, комната. Ожидание: есть события обоих типов.
-- Для страницы: не используется.
SELECT b.starts_at AS event_time,
       'начало сеанса' AS event,
       r.name AS room
FROM bookings b
JOIN rooms r ON r.id = b.room_id
UNION ALL
SELECT b.closed_at,
       'закрытие брони',
       r.name
FROM bookings b
JOIN rooms r ON r.id = b.room_id
WHERE b.closed_at IS NOT NULL
ORDER BY event_time
LIMIT 20;

-- ============================================================================
-- Отчёт для страницы ДЗ 7: брони за ноябрь 2026, не менее 5 на сотрудника.
-- Вопрос: кто из администраторов оформил за ноябрь 2026 не менее пяти броней?
-- Ожидание: Орлова М. — 8, Левин И. — 6.
-- Ноябрь: starts_at >= 2026-11-01 00:00 (включая ровно 00:00)
-- и < 2026-12-01 00:00 (бронь № 20 от 01.12 не входит).
SELECT s.full_name AS staff,
       COUNT(*) AS bookings
FROM bookings b
JOIN staff s ON s.id = b.staff_id
WHERE b.starts_at >= TIMESTAMP '2026-11-01 00:00'
  AND b.starts_at <  TIMESTAMP '2026-12-01 00:00'
GROUP BY s.full_name
HAVING COUNT(*) >= 5
ORDER BY bookings DESC;
