'use strict';

const CONTROL_DATE = new Date('2026-12-01T00:00:00');

const clients = [{
    id: 1,
    fullName: 'Анна Белова',
    phone: '+7 900 101-01-01'
  },
  {
    id: 2,
    fullName: 'Марк Осипов',
    phone: '+7 900 101-01-02'
  },
  {
    id: 3,
    fullName: 'Глеб Харин',
    phone: '+7 900 101-01-03'
  },
  {
    id: 4,
    fullName: 'Даша Ким',
    phone: '+7 900 101-01-04'
  },
  {
    id: 5,
    fullName: 'Иван Стрельцов',
    phone: '+7 900 101-01-05'
  },
  {
    id: 6,
    fullName: 'Оля Морозова',
    phone: '+7 900 101-01-06'
  },
  {
    id: 7,
    fullName: 'Никита Волков',
    phone: '+7 900 101-01-07'
  },
  {
    id: 8,
    fullName: 'Света Ланова',
    phone: '+7 900 101-01-08'
  },
  {
    id: 9,
    fullName: 'Артём Гусев',
    phone: '+7 900 101-01-09'
  },
  {
    id: 10,
    fullName: 'Жанна Пак',
    phone: '+7 900 101-01-10'
  },
  {
    id: 11,
    fullName: 'Роберт Черных',
    phone: '+7 900 101-01-11'
  },
  {
    id: 12,
    fullName: 'Майя Седова',
    phone: '+7 900 101-01-12'
  },
  {
    id: 13,
    fullName: 'Лёва Штейн',
    phone: '+7 900 101-01-13'
  },
  {
    id: 14,
    fullName: 'Кира Ясень',
    phone: '+7 900 101-01-14'
  },
  {
    id: 15,
    fullName: 'Тимур Ходжаев',
    phone: '+7 900 101-01-15'
  },
  {
    id: 16,
    fullName: 'Вера Липова',
    phone: '+7 900 101-01-16'
  },
  {
    id: 17,
    fullName: 'Егор Ткач',
    phone: '+7 900 101-01-17'
  },
  {
    id: 18,
    fullName: 'Ника Дорош',
    phone: '+7 900 101-01-18'
  },
  {
    id: 19,
    fullName: 'Ася Мятлева',
    phone: '+7 900 101-01-19'
  },
  {
    id: 20,
    fullName: 'Ян Комов',
    phone: '+7 900 101-01-20'
  },
];

const rooms = [{
    id: 1,
    name: 'A1',
    capacity: 4,
    hourlyRate: 400
  },
  {
    id: 2,
    name: 'A2',
    capacity: 4,
    hourlyRate: 450
  },
  {
    id: 3,
    name: 'A3',
    capacity: 6,
    hourlyRate: 550
  },
  {
    id: 4,
    name: 'A4',
    capacity: 6,
    hourlyRate: 600
  },
  {
    id: 5,
    name: 'A5',
    capacity: 8,
    hourlyRate: 700
  },
  {
    id: 6,
    name: 'A6',
    capacity: 10,
    hourlyRate: 850
  },
  {
    id: 7,
    name: 'B1',
    capacity: 4,
    hourlyRate: 350
  },
  {
    id: 8,
    name: 'B2',
    capacity: 4,
    hourlyRate: 400
  },
  {
    id: 9,
    name: 'B3',
    capacity: 6,
    hourlyRate: 500
  },
  {
    id: 10,
    name: 'B4',
    capacity: 6,
    hourlyRate: 550
  },
  {
    id: 11,
    name: 'B5',
    capacity: 8,
    hourlyRate: 650
  },
  {
    id: 12,
    name: 'B6',
    capacity: 12,
    hourlyRate: 900
  },
  {
    id: 13,
    name: 'C1',
    capacity: 5,
    hourlyRate: 450
  },
  {
    id: 14,
    name: 'C2',
    capacity: 5,
    hourlyRate: 500
  },
  {
    id: 15,
    name: 'C3',
    capacity: 7,
    hourlyRate: 600
  },
  {
    id: 16,
    name: 'C4',
    capacity: 7,
    hourlyRate: 650
  },
  {
    id: 17,
    name: 'C5',
    capacity: 10,
    hourlyRate: 800
  },
  {
    id: 18,
    name: 'C6',
    capacity: 10,
    hourlyRate: 850
  },
  {
    id: 19,
    name: 'C7',
    capacity: 12,
    hourlyRate: 1000
  },
  {
    id: 20,
    name: 'C8',
    capacity: 15,
    hourlyRate: 1200
  },
];

const equipment = [{
    id: 1,
    categoryId: 1,
    name: 'Shure SM58'
  },
  {
    id: 2,
    categoryId: 1,
    name: 'Shure SM58 #2'
  },
  {
    id: 3,
    categoryId: 1,
    name: 'Sennheiser e906'
  },
  {
    id: 4,
    categoryId: 1,
    name: 'AKG P5s'
  },
  {
    id: 5,
    categoryId: 2,
    name: 'Marshall DSL40'
  },
  {
    id: 6,
    categoryId: 2,
    name: 'Fender Rumble 40'
  },
  {
    id: 7,
    categoryId: 2,
    name: 'Ampeg BA-110'
  },
  {
    id: 8,
    categoryId: 2,
    name: 'Orange Crush 12'
  },
  {
    id: 9,
    categoryId: 3,
    name: 'Стойка K&M 210/21'
  },
  {
    id: 10,
    categoryId: 3,
    name: 'Стойка K&M 210/21 #2'
  },
  {
    id: 11,
    categoryId: 3,
    name: 'Стойка-журавль'
  },
  {
    id: 12,
    categoryId: 3,
    name: 'Стойка настольная'
  },
  {
    id: 13,
    categoryId: 4,
    name: 'Boss DD-8'
  },
  {
    id: 14,
    categoryId: 4,
    name: 'Electro-Harmonix Big Muff'
  },
  {
    id: 15,
    categoryId: 4,
    name: 'TC Electronic Ditto'
  },
  {
    id: 16,
    categoryId: 4,
    name: 'Korg Pitchclip 2'
  },
  {
    id: 17,
    categoryId: 5,
    name: 'Кабель XLR 10 м'
  },
  {
    id: 18,
    categoryId: 5,
    name: 'Патчкорд 3 м'
  },
  {
    id: 19,
    categoryId: 5,
    name: 'Кабель инструментальный 6 м'
  },
  {
    id: 20,
    categoryId: 5,
    name: 'Кабель спикерный 5 м'
  },
];

const categories = [{
    id: 1,
    name: 'микрофон'
  },
  {
    id: 2,
    name: 'комбик'
  },
  {
    id: 3,
    name: 'стойка'
  },
  {
    id: 4,
    name: 'педаль'
  },
  {
    id: 5,
    name: 'кабель'
  },
];

const bookings = [{
    id: 1,
    clientId: 1,
    staffId: 1,
    roomId: 1,
    startsAt: '2026-11-01T00:00',
    endsAt: '2026-11-01T04:00',
    closedAt: '2026-11-01T05:00',
    note: 'ночная смена'
  },
  {
    id: 2,
    clientId: 4,
    staffId: 1,
    roomId: 8,
    startsAt: '2026-11-03T18:00',
    endsAt: '2026-11-03T22:00',
    closedAt: '2026-11-03T22:30',
    note: null
  },
  {
    id: 3,
    clientId: 5,
    staffId: 1,
    roomId: 3,
    startsAt: '2026-11-06T18:00',
    endsAt: '2026-11-06T22:00',
    closedAt: '2026-11-06T22:00',
    note: null
  },
  {
    id: 4,
    clientId: 7,
    staffId: 1,
    roomId: 14,
    startsAt: '2026-11-09T18:00',
    endsAt: '2026-11-09T22:00',
    closedAt: '2026-11-09T22:00',
    note: null
  },
  {
    id: 5,
    clientId: 9,
    staffId: 1,
    roomId: 2,
    startsAt: '2026-11-12T14:00',
    endsAt: '2026-11-12T18:00',
    closedAt: '2026-11-12T18:00',
    note: null
  },
  {
    id: 6,
    clientId: 11,
    staffId: 1,
    roomId: 10,
    startsAt: '2026-11-15T18:00',
    endsAt: '2026-11-15T22:00',
    closedAt: '2026-12-02T10:00',
    note: null
  },
  {
    id: 7,
    clientId: 13,
    staffId: 1,
    roomId: 17,
    startsAt: '2026-11-18T18:00',
    endsAt: '2026-11-18T22:00',
    closedAt: null,
    note: 'не вернули микрофон'
  },
  {
    id: 8,
    clientId: 15,
    staffId: 1,
    roomId: 1,
    startsAt: '2026-11-24T18:00',
    endsAt: '2026-11-24T22:00',
    closedAt: '2026-11-24T22:10',
    note: null
  },
  {
    id: 9,
    clientId: 2,
    staffId: 2,
    roomId: 7,
    startsAt: '2026-11-04T18:00',
    endsAt: '2026-11-04T22:00',
    closedAt: '2026-11-04T22:00',
    note: null
  },
  {
    id: 10,
    clientId: 6,
    staffId: 2,
    roomId: 15,
    startsAt: '2026-11-07T18:00',
    endsAt: '2026-11-07T23:00',
    closedAt: '2026-11-08T12:00',
    note: null
  },
  {
    id: 11,
    clientId: 8,
    staffId: 2,
    roomId: 4,
    startsAt: '2026-11-10T18:00',
    endsAt: '2026-11-10T22:00',
    closedAt: '2026-11-10T22:00',
    note: null
  },
  {
    id: 12,
    clientId: 10,
    staffId: 2,
    roomId: 9,
    startsAt: '2026-11-13T14:00',
    endsAt: '2026-11-13T18:00',
    closedAt: '2026-11-13T18:00',
    note: null
  },
  {
    id: 13,
    clientId: 12,
    staffId: 2,
    roomId: 19,
    startsAt: '2026-11-20T22:00',
    endsAt: '2026-11-21T02:00',
    closedAt: null,
    note: 'репетиция перед фестивалем'
  },
  {
    id: 14,
    clientId: 14,
    staffId: 2,
    roomId: 5,
    startsAt: '2026-11-27T18:00',
    endsAt: '2026-11-27T22:00',
    closedAt: '2026-11-27T22:00',
    note: null
  },
  {
    id: 15,
    clientId: 3,
    staffId: 3,
    roomId: 13,
    startsAt: '2026-11-05T18:00',
    endsAt: '2026-11-05T22:00',
    closedAt: '2026-11-05T22:00',
    note: null
  },
  {
    id: 16,
    clientId: 16,
    staffId: 3,
    roomId: 11,
    startsAt: '2026-11-14T18:00',
    endsAt: '2026-11-14T22:00',
    closedAt: '2026-11-14T22:00',
    note: null
  },
  {
    id: 17,
    clientId: 17,
    staffId: 3,
    roomId: 6,
    startsAt: '2026-11-19T18:00',
    endsAt: '2026-11-19T22:00',
    closedAt: '2026-11-20T10:00',
    note: null
  },
  {
    id: 18,
    clientId: 18,
    staffId: 4,
    roomId: 16,
    startsAt: '2026-11-11T18:00',
    endsAt: '2026-11-11T22:00',
    closedAt: '2026-11-11T22:00',
    note: null
  },
  {
    id: 19,
    clientId: 19,
    staffId: 4,
    roomId: 12,
    startsAt: '2026-11-21T14:00',
    endsAt: '2026-11-21T18:00',
    closedAt: null,
    note: null
  },
  {
    id: 20,
    clientId: 1,
    staffId: 1,
    roomId: 1,
    startsAt: '2026-12-01T00:00',
    endsAt: '2026-12-01T04:00',
    closedAt: null,
    note: 'ночная смена'
  },
  {
    id: 21,
    clientId: 2,
    staffId: 2,
    roomId: 8,
    startsAt: '2026-12-05T18:00',
    endsAt: '2026-12-05T22:00',
    closedAt: null,
    note: null
  },
  {
    id: 22,
    clientId: 5,
    staffId: 3,
    roomId: 18,
    startsAt: '2026-12-08T18:00',
    endsAt: '2026-12-08T22:00',
    closedAt: null,
    note: null
  },
  {
    id: 23,
    clientId: 9,
    staffId: 4,
    roomId: 2,
    startsAt: '2026-12-19T18:00',
    endsAt: '2026-12-19T22:00',
    closedAt: null,
    note: null
  },
  {
    id: 24,
    clientId: 4,
    staffId: 2,
    roomId: 7,
    startsAt: '2026-12-27T20:00',
    endsAt: '2026-12-28T00:00',
    closedAt: null,
    note: 'репетиция под Новый год'
  },
  {
    id: 25,
    clientId: 3,
    staffId: 3,
    roomId: 20,
    startsAt: '2026-10-15T18:00',
    endsAt: '2026-10-15T22:00',
    closedAt: '2026-10-15T22:00',
    note: null
  },
  {
    id: 26,
    clientId: 6,
    staffId: 2,
    roomId: 3,
    startsAt: '2026-10-20T18:00',
    endsAt: '2026-10-20T23:00',
    closedAt: '2026-10-21T19:00',
    note: null
  },
  {
    id: 27,
    clientId: 20,
    staffId: 4,
    roomId: 10,
    startsAt: '2026-10-28T18:00',
    endsAt: '2026-10-28T22:00',
    closedAt: '2026-10-28T22:00',
    note: null
  },
];

const bookingItems = [{
    bookingId: 1,
    equipmentId: 1
  },
  {
    bookingId: 1,
    equipmentId: 17
  },
  {
    bookingId: 2,
    equipmentId: 5
  },
  {
    bookingId: 3,
    equipmentId: 9
  },
  {
    bookingId: 4,
    equipmentId: 3
  },
  {
    bookingId: 5,
    equipmentId: 13
  },
  {
    bookingId: 6,
    equipmentId: 14
  },
  {
    bookingId: 7,
    equipmentId: 2
  },
  {
    bookingId: 8,
    equipmentId: 15
  },
  {
    bookingId: 9,
    equipmentId: 6
  },
  {
    bookingId: 10,
    equipmentId: 4
  },
  {
    bookingId: 10,
    equipmentId: 18
  },
  {
    bookingId: 11,
    equipmentId: 7
  },
  {
    bookingId: 12,
    equipmentId: 1
  },
  {
    bookingId: 13,
    equipmentId: 14
  },
  {
    bookingId: 14,
    equipmentId: 8
  },
  {
    bookingId: 15,
    equipmentId: 19
  },
  {
    bookingId: 16,
    equipmentId: 5
  },
  {
    bookingId: 17,
    equipmentId: 4
  },
  {
    bookingId: 18,
    equipmentId: 18
  },
  {
    bookingId: 19,
    equipmentId: 10
  },
  {
    bookingId: 20,
    equipmentId: 1
  },
  {
    bookingId: 20,
    equipmentId: 17
  },
  {
    bookingId: 21,
    equipmentId: 5
  },
  {
    bookingId: 21,
    equipmentId: 9
  },
  {
    bookingId: 22,
    equipmentId: 3
  },
  {
    bookingId: 22,
    equipmentId: 18
  },
  {
    bookingId: 23,
    equipmentId: 13
  },
  {
    bookingId: 24,
    equipmentId: 6
  },
  {
    bookingId: 25,
    equipmentId: 7
  },
  {
    bookingId: 26,
    equipmentId: 19
  },
  {
    bookingId: 27,
    equipmentId: 8
  },
];

const CURRENT_STAFF_ID = 1;


const $ = (id) => document.getElementById(id);

const categoryName = (id) => categories.find((c) => c.id === id).name;
const pad2 = (n) => String(n).padStart(2, '0');

function openBookingsOfItem(equipmentId) {
  return bookings.filter(
    (b) => !b.closedAt &&
    bookingItems.some((i) => i.bookingId === b.id && i.equipmentId === equipmentId)
  );
}

function itemStatus(equipmentId) {
  const open = openBookingsOfItem(equipmentId);
  if (open.length === 0) return 'свободен';
  const latest = open.reduce((a, b) => (b.endsAt > a.endsAt ? b : a));
  return new Date(latest.endsAt) > CONTROL_DATE ? 'в брони' : 'не возвращён';
}


const badgeClass = {
  'свободен': 'st-free',
  'в брони': 'st-booked',
  'не возвращён': 'st-late'
};

function renderCatalog(filter = '') {
  const body = $('catalogBody');
  const q = filter.trim().toLowerCase();
  const rows = equipment.filter((e) => {
    if (!q) return true;
    return e.name.toLowerCase().includes(q) || categoryName(e.categoryId).toLowerCase().includes(q);
  });

  body.innerHTML = '';
  rows.forEach((e) => {
    const status = itemStatus(e.id);
    const tr = document.createElement('tr');
    tr.innerHTML =
      '<td class="mono cell-id">' + pad2(e.id) + '</td>' +
      '<td>' + e.name + '</td>' +
      '<td class="cell-category cell-muted">' + categoryName(e.categoryId) + '</td>' +
      '<td><span class="badge ' + badgeClass[status] + '">' + status + '</span></td>';
    body.appendChild(tr);
  });

  $('catalogEmpty').hidden = rows.length !== 0;
  $('catalogEmpty').querySelector('p').textContent = q ?
    'Ничего не найдено по запросу «' + filter.trim() + '».' :
    'Ничего не найдено.';
}

$('searchInput').addEventListener('input', (e) => renderCatalog(e.target.value));
$('resetSearch').addEventListener('click', () => {
  $('searchInput').value = '';
  renderCatalog();
});


function fillSelects() {
  const clientSelect = $('clientSelect');
  const roomSelect = $('roomSelect');
  clients.forEach((c) => {
    const o = document.createElement('option');
    o.value = c.id;
    o.textContent = c.fullName;
    clientSelect.appendChild(o);
  });
  rooms.forEach((r) => {
    const o = document.createElement('option');
    o.value = r.id;
    o.textContent = r.name + ' · ' + r.capacity + ' ' + (r.capacity < 5 ? 'места' : 'мест') +
      ' · ' + r.hourlyRate + ' ₽/час';
    roomSelect.appendChild(o);
  });
}

function renderItemsGrid() {
  const grid = $('itemsGrid');
  grid.innerHTML = '';
  equipment.forEach((e) => {
    const status = itemStatus(e.id);
    const label = document.createElement('label');
    label.className = 'item-option' + (status !== 'свободен' ? ' is-busy' : '');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = e.id;
    label.appendChild(input);
    const idSpan = document.createElement('span');
    idSpan.className = 'mono';
    idSpan.textContent = '№ ' + pad2(e.id);
    label.appendChild(idSpan);
    label.appendChild(document.createTextNode(e.name + ' — ' + status));
    grid.appendChild(label);
  });
  updateSummary();
}

function selectedEquipmentIds() {
  return Array.from($('itemsGrid').querySelectorAll('input:checked'))
    .map((i) => Number(i.value));
}

function updateSummary() {
  const ids = selectedEquipmentIds();
  const summary = $('selectedSummary');
  summary.textContent = ids.length === 0 ?
    '— ничего' :
    ids.map((id) => {
      const e = equipment.find((x) => x.id === id);
      return '№ ' + pad2(e.id) + ' ' + e.name;
    }).join(', ');
}

$('itemsGrid').addEventListener('change', updateSummary);

function showError(key, message) {
  const el = $(key + 'Error');
  el.textContent = message;
  el.hidden = !message;
  const field = el.closest('.form-field');
  if (field) field.classList.toggle('field-invalid', Boolean(message));
}

function clearErrors() {
  ['client', 'room', 'start', 'end', 'items'].forEach((k) => showError(k, ''));
}

function roomIsFree(roomId, start, end) {
  return !bookings.some((b) =>
    b.roomId === roomId &&
    new Date(b.startsAt) < end &&
    new Date(b.endsAt) > start
  );
}

function formatDate(d) {
  return d.toLocaleDateString('ru-RU') + ' ' +
    pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}

$('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();
  $('resultBanner').hidden = true;

  let ok = true;

  const clientId = Number($('clientSelect').value);
  if (!clientId) {
    showError('client', 'Выберите клиента из списка.');
    ok = false;
  }

  const roomId = Number($('roomSelect').value);
  if (!roomId) {
    showError('room', 'Выберите комнату.');
    ok = false;
  }

  const startRaw = $('startInput').value;
  const endRaw = $('endInput').value;
  if (!startRaw) {
    showError('start', 'Укажите дату и время начала.');
    ok = false;
  }
  if (!endRaw) {
    showError('end', 'Укажите дату и время окончания.');
    ok = false;
  }
  if (startRaw && endRaw && new Date(endRaw) <= new Date(startRaw)) {
    showError('end', 'Окончание должно быть позже начала.');
    ok = false;
  }

  const ids = selectedEquipmentIds();

  const busy = ids.filter((id) => openBookingsOfItem(id).length > 0);
  if (busy.length > 0) {
    const names = busy.map((id) => {
      const e = equipment.find((x) => x.id === id);
      return '№ ' + pad2(e.id) + ' ' + e.name;
    }).join(', ');
    showError('items', 'Занято, нельзя добавить: ' + names + '. Уберите из выбора или подберите замену.');
    ok = false;
  }

  const start = startRaw ? new Date(startRaw) : null;
  const end = endRaw ? new Date(endRaw) : null;
  if (ok && roomId && start && end && !roomIsFree(roomId, start, end)) {
    const room = rooms.find((r) => r.id === roomId);
    showError('room', 'Комната ' + room.name + ' занята на это время. Выберите другую комнату или другое время.');
    ok = false;
  }

  if (!ok) return;

  const nextId = bookings.reduce((m, b) => Math.max(m, b.id), 0) + 1;
  bookings.push({
    id: nextId,
    clientId,
    staffId: CURRENT_STAFF_ID,
    roomId,
    startsAt: startRaw,
    endsAt: endRaw,
    closedAt: null,
    note: null,
  });
  ids.forEach((equipmentId) => {
    bookingItems.push({
      bookingId: nextId,
      equipmentId
    });
  });

  renderCatalog($('searchInput').value);
  renderItemsGrid();

  const client = clients.find((c) => c.id === clientId);
  const room = rooms.find((r) => r.id === roomId);
  const itemsText = ids.length ?
    ids.map((id) => '№ ' + pad2(id) + ' ' + equipment.find((x) => x.id === id).name).join(', ') :
    'без инвентаря';

  $('resultTitle').textContent = 'БРОНЬ № ' + nextId + ' ОФОРМЛЕНА';
  $('resultBody').textContent = client.fullName + ' · комната ' + room.name + ' · ' +
    formatDate(start) + ' — ' + formatDate(end) + ' · инвентарь: ' + itemsText + '.';
  $('resultBanner').hidden = false;

  $('bookingForm').reset();
  updateSummary();
  updateFacts();
});

function updateFacts() {
  $('factBookings').textContent = bookings.length;
}

const sectionTitles = {
  catalog: 'КАТАЛОГ',
  booking: 'БРОНЬ',
  report: 'ОТЧЁТ'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && sectionTitles[entry.target.id]) {
      $('sectionIndicator').textContent = 'РАБОЧЕЕ МЕСТО · ' + sectionTitles[entry.target.id];
    }
  });
}, {
  rootMargin: '-40% 0px -55% 0px'
});

Object.keys(sectionTitles).forEach((id) => {
  const el = $(id);
  if (el) sectionObserver.observe(el);
});

window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
  $('scrollProgress').style.width = p + '%';
}, {
  passive: true
});

document.querySelectorAll('.section').forEach((el) => {
  el.classList.add('reveal');
  new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08
  }).observe(el);
});


fillSelects();
renderItemsGrid();
renderCatalog();
updateFacts();
