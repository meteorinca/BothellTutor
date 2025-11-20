const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const calendarGrid = document.getElementById('calendar-grid');
const monthLabel = document.getElementById('month-label');
const selectedDateEl = document.getElementById('selected-date');
const slotList = document.getElementById('slot-list');
const ctaBtn = document.getElementById('cta-btn');
const sessionType = document.getElementById('session-type');
const navCta = document.getElementById('nav-cta');

const today = atMidnight(new Date());
let currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let selectedDate;
let selectedSlot = '';

const availability = buildAvailability();

function atMidnight(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function buildAvailability() {
  const baseSlots = [
    '09:00 AM',
    '10:15 AM',
    '11:30 AM',
    '01:30 PM',
    '03:00 PM',
    '05:15 PM'
  ];
  const map = {};
  for (let i = 0; i < 35; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const weekday = date.getDay();
    const key = formatKey(date);

    if (weekday === 0) {
      map[key] = []; // Sundays closed
      continue;
    }

    // Keep morning and afternoon slots, taper late afternoons deeper into the month
    const availableCount = 3 + Math.floor(Math.random() * 3);
    map[key] = baseSlots.slice(0, availableCount);
  }
  return map;
}

function formatKey(date) {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, '0');
  const d = `${date.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function findFirstAvailable() {
  const sorted = Object.keys(availability).sort();
  const nowKey = formatKey(today);
  for (const key of sorted) {
    if (availability[key]?.length && key >= nowKey) {
      const [y, m, d] = key.split('-').map(Number);
      return new Date(y, m - 1, d);
    }
  }
  return today;
}

function renderCalendar() {
  calendarGrid.innerHTML = '';
  monthLabel.textContent = currentMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

  dayNames.forEach(name => {
    const el = document.createElement('div');
    el.className = 'day-name';
    el.textContent = name;
    calendarGrid.appendChild(el);
  });

  const firstDayIndex = (currentMonth.getDay() + 6) % 7; // Monday-first offset
  for (let i = 0; i < firstDayIndex; i++) {
    const filler = document.createElement('div');
    calendarGrid.appendChild(filler);
  }

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const key = formatKey(date);
    const btn = document.createElement('button');
    btn.className = 'day';
    btn.textContent = day;

    if (date.getTime() === today.getTime()) btn.classList.add('today');
    if (availability[key]?.length) btn.classList.add('available');
    if (selectedDate && formatKey(selectedDate) === key) btn.classList.add('selected');
    if (date < today) btn.classList.add('disabled');

    if (!btn.classList.contains('disabled')) {
      btn.addEventListener('click', () => {
        selectedDate = date;
        selectedSlot = '';
        renderCalendar();
        renderSlots();
      });
    }

    calendarGrid.appendChild(btn);
  }
}

function renderSlots() {
  if (!selectedDate) return;
  const key = formatKey(selectedDate);
  const slots = availability[key] || [];
  selectedDateEl.textContent = selectedDate.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  slotList.innerHTML = '';

  if (!slots.length) {
    const empty = document.createElement('div');
    empty.className = 'muted';
    empty.textContent = 'No openings for this day. Join the waitlist and get the next available slot.';
    slotList.appendChild(empty);
    return;
  }

  slots.forEach(time => {
    const btn = document.createElement('div');
    btn.className = 'slot';
    btn.textContent = time;
    if (time === selectedSlot) btn.classList.add('selected');
    btn.addEventListener('click', () => {
      selectedSlot = time;
      renderSlots();
      updateCTA();
    });
    slotList.appendChild(btn);
  });
}

function updateCTA() {
  if (!selectedSlot) {
    ctaBtn.textContent = 'Book a session';
    ctaBtn.disabled = true;
    ctaBtn.style.opacity = 0.7;
  } else {
    const label = sessionType.options[sessionType.selectedIndex]?.text || 'Session';
    ctaBtn.textContent = `Request ${selectedSlot} • ${label}`;
    ctaBtn.disabled = false;
    ctaBtn.style.opacity = 1;
  }
}

document.getElementById('prev-month').addEventListener('click', () => {
  currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
  renderCalendar();
});

document.getElementById('next-month').addEventListener('click', () => {
  currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
  renderCalendar();
});

ctaBtn.addEventListener('click', () => {
  if (!selectedSlot) return;
  const label = sessionType.options[sessionType.selectedIndex]?.text || 'Session';
  const readableDate = selectedDate.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  alert(`Slot requested: ${selectedSlot} on ${readableDate} for ${label}. We'll hold this time until you approve it.`);
});

sessionType.addEventListener('change', updateCTA);

if (navCta) {
  navCta.addEventListener('click', () => {
    document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth' });
  });
}

window.addEventListener('resize', () => {
  const isMobile = window.innerWidth < 720;
  document.body.dataset.layout = isMobile ? 'mobile' : 'desktop';
});

// Initialize
selectedDate = findFirstAvailable();
renderCalendar();
renderSlots();
updateCTA();
window.dispatchEvent(new Event('resize'));
