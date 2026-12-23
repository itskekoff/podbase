-- PODBASE, ДЗ 5. Операция «оформить бронь» в транзакции.
-- Операция из ДЗ 1: администратор создаёт бронь и добавляет к ней выбранный
-- инвентарь. Минимум два связанных изменения:
--   1) новая строка в bookings (клиент, комната, время);
--   2) по одной строке в booking_items на каждую единицу инвентаря.
--
-- Запускать шаги каждого сценария В ОДНОМ подключении (вкладка Query Tool).
-- Данные двух запусков не мешают друг другу: сценарий А — бронь № 28,
-- сценарий Б — бронь № 29.
-- Файл не выполнять целиком: сценарий Б содержит намеренную ошибку.

-- ============================================================================
-- ПРОВЕРКА ДО ОБОИХ СЦЕНАРИЕВ
SELECT id, client_id, room_id, starts_at, closed_at
FROM bookings
WHERE id >= 28;

SELECT booking_id, equipment_id
FROM booking_items
WHERE booking_id >= 28;

-- ============================================================================
-- СЦЕНАРИЙ А. Все шаги успешны.
-- Оформляем бронь № 28: клиент Марк Осипов (id 2), комната A2 (id 2),
-- 30.12.2026 18:00-22:00, инвентарь № 11 «Стойка-журавль» и № 15 «TC Electronic Ditto»
-- (обе единицы свободны по каталогу из ДЗ 3).

BEGIN;

INSERT INTO bookings (id, client_id, staff_id, room_id, starts_at, ends_at, closed_at, note, created_at)
VALUES (28, 2, 1, 2, '2026-12-30 18:00', '2026-12-30 22:00', NULL, 'бронь через рабочий стол', '2026-12-20 12:00');

INSERT INTO booking_items (booking_id, equipment_id) VALUES
    (28, 11),
    (28, 15);

COMMIT;

-- Проверка после: видны бронь № 28 и обе её позиции.
SELECT id, client_id, room_id, starts_at, closed_at
FROM bookings
WHERE id = 28;

SELECT booking_id, equipment_id
FROM booking_items
WHERE booking_id = 28;

-- ============================================================================
-- СЦЕНАРИЙ Б. Ошибка после первого шага.
-- Оформляем бронь № 29: клиент Глеб Харин (id 3), комната B5 (id 11),
-- 31.12.2026. Первый шаг корректен, второй ссылается на несуществующий
-- инвентарь № 999 — должен отказать внешний ключ.

-- Шаг 1. Начать транзакцию и создать бронь.
BEGIN;

INSERT INTO bookings (id, client_id, staff_id, room_id, starts_at, ends_at, closed_at, note, created_at)
VALUES (29, 3, 2, 11, '2026-12-31 18:00', '2026-12-31 22:00', NULL, NULL, '2026-12-20 12:00');

-- Шаг 2. Сохранить результат: внутри транзакции бронь № 29 видна.
SELECT id, client_id, room_id, starts_at, closed_at
FROM bookings
WHERE id = 29;

-- Шаг 3. Некорректные данные: инвентарь № 999 не существует.
INSERT INTO booking_items (booking_id, equipment_id) VALUES (29, 999);
-- ERROR:  insert or update on table "booking_items" violates foreign key constraint
--         "booking_items_equipment_id_fkey"
-- DETAIL:  Key (equipment_id)=(999) is not present in table "equipment".

-- Шаг 4. Откат в том же подключении.
ROLLBACK;

-- Проверка после отката: состояние совпало с исходным —
-- брони № 29 нет, её позиций нет, бронь № 28 из сценария А на месте.
SELECT id, client_id, room_id, starts_at, closed_at
FROM bookings
WHERE id >= 28;

SELECT booking_id, equipment_id
FROM booking_items
WHERE booking_id >= 28;
