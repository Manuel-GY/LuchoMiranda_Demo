DROP TABLE IF EXISTS events;

CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT,
  city TEXT NOT NULL,
  venue TEXT NOT NULL,
  address TEXT,
  price TEXT,
  ticketUrl TEXT,
  poster TEXT,
  description TEXT
);

CREATE INDEX IF NOT EXISTS idx_events_date ON events(date);

INSERT INTO events (id, title, date, time, city, venue, address, price, ticketUrl, poster, description) VALUES
('seed-comedy-19ago', 'Lucho Miranda en vivo', '2026-08-19', '19:30', 'Santiago', 'Comedy Restobar', 'Seminario 614, Providencia', '$16.000', 'https://comedypass.online/tienda/lucho-miranda-19-agosto-1930-hrs-comedy-restobar/', 'https://i0.wp.com/comedypass.online/wp-content/uploads/2026/07/19_LUCHOMIRANDA.webp', 'Stand up comedy en Comedy Restobar, la catedral del humor en Chile. Función agotada.'),
('seed-comedy-26ago', 'Lucho Miranda en vivo', '2026-08-26', '22:00', 'Santiago', 'Comedy Restobar', 'Seminario 614, Providencia', '$16.000', 'https://comedypass.online/tienda/lucho-miranda-26-agosto-2200-hrs-comedy-restobar/', 'https://i0.wp.com/comedypass.online/wp-content/uploads/2026/07/26_LUCHOMIRANDA.webp', 'Stand up comedy en Comedy Restobar, la catedral del humor en Chile.'),
('seed-comedy-2sep', 'Lucho Miranda en vivo', '2026-09-02', '22:00', 'Santiago', 'Comedy Restobar', 'Seminario 614, Providencia', '$16.000', 'https://comedypass.online/tienda/lucho-miranda-2-de-septiembre-2200-hrs-comedy-restobar/', 'https://i0.wp.com/comedypass.online/wp-content/uploads/2026/08/Afiches-SEP-Comedy_2SEP-2200-Lucho-Miranda-scaled.webp', 'Stand up comedy en Comedy Restobar, la catedral del humor en Chile.'),
('seed-comedy-9sep', 'Lucho Miranda en vivo', '2026-09-09', '22:00', 'Santiago', 'Comedy Restobar', 'Seminario 614, Providencia', '$16.000', 'https://comedypass.online/tienda/lucho-miranda-9-de-septiembre-2200-hrs-comedy-restobar/', 'https://i0.wp.com/comedypass.online/wp-content/uploads/2026/08/Afiches-SEP-Comedy_9SEP-2200-Lucho-Miranda-scaled.webp', 'Stand up comedy en Comedy Restobar, la catedral del humor en Chile.'),
('seed-valpo-16oct', 'Abriendo las manos', '2026-10-16', '20:00', 'Valparaíso', 'Teatro Aula Magna USM', 'Avenida España 1680', 'Consultar', 'https://www.ticketpro.cl/evento/4731/lucho-miranda-abriendo-las-manos--valparaiso', 'https://telonticket.cl/wp-content/uploads/2025/09/1-40.jpg', 'Unipersonal de stand up cargado de humor negro, ironía y observaciones políticamente incorrectas.');
