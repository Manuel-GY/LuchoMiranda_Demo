const MONTHS = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

const DATE_FORMAT = new Intl.DateTimeFormat('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  if (isNaN(d)) return dateStr;
  const label = DATE_FORMAT.format(d);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function monthShort(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return isNaN(d) ? '' : MONTHS[d.getMonth()];
}

function dayNum(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return isNaN(d) ? '' : String(d.getDate());
}

function isUpcoming(event) {
  return new Date(event.date + 'T23:59:59') >= new Date();
}

async function loadEvents() {
  const res = await fetch('/api/events');
  if (!res.ok) throw new Error('No pude cargar las fechas');
  return res.json();
}

function renderEvents(events) {
  const list = document.getElementById('events-list');
  const upcoming = events.filter(isUpcoming);

  if (upcoming.length === 0) {
    list.innerHTML = '<div class="empty-state">No hay fechas publicadas por ahora. Volvé pronto… o invitame a tu ciudad.</div>';
    return;
  }

  list.innerHTML = upcoming.map((e) => eventCard(e)).join('');
}

function eventCard(e) {
  const ticket = e.ticketUrl
    ? `<a class="btn btn-primary" href="${e.ticketUrl}" target="_blank" rel="noopener">Entradas</a>`
    : '<span class="event-price">Próximamente</span>';

  const dateBadge =
    `<span class="event-date"><span class="day">${dayNum(e.date)}</span><span class="mon">${monthShort(e.date)}</span></span>`;

  const poster = e.poster
    ? `<a class="event-poster" href="${e.poster}" target="_blank" rel="noopener" aria-label="Afiche del evento">
         <img src="${e.poster}" alt="Afiche: ${e.title}" loading="lazy" />
         ${dateBadge}
       </a>`
    : `<div class="event-poster event-poster-empty" aria-hidden="true">
         ${dateBadge}
         <svg class="ph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/><path d="M8 22h8"/></svg>
         <small>Afiche próximamente</small>
       </div>`;

  return `
    <article class="event-card">
      ${poster}
      <div class="event-body">
        <h3>${e.title}</h3>
        <p><strong>${e.venue}</strong> · ${e.city}${e.address ? ' · ' + e.address : ''}</p>
        <div class="event-meta">
          <span>🕘 ${e.time || 'A confirmar'}</span>
          <span>📍 ${e.city}</span>
          <span>💰 <strong>${e.price || 'Consultar'}</strong></span>
        </div>
        ${e.description ? `<p class="event-desc">${e.description}</p>` : ''}
      </div>
      <div class="event-side">${ticket}</div>
    </article>`;
}

async function init() {
  try {
    const events = await loadEvents();
    renderEvents(events);
  } catch (err) {
    document.getElementById('events-list').innerHTML =
      `<div class="empty-state">Ups… no pude cargar las fechas. <br><small>${err.message}</small></div>`;
  }
}

init();
