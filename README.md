# Lucho Miranda — Demo

Maqueta funcional del sitio web del comediante **Lucho Miranda**, desplegada en
Cloudflare Pages. Pensada como propuesta para el equipo del artista.

**Ver demo en línea:** https://lucho-miranda-demo.pages.dev

## Características

- **Cartelera de fechas en vivo** con los shows reales del artista.
- **Cada show con su afiche**, fecha, lugar, hora, precio y botón de compra de
  entradas.
- **Panel de administración** protegido con PIN (`/admin`): permite agregar, editar
  y eliminar fechas en segundos, sin tocar código.
- **Secciones de bio, proyectos y redes sociales**, con un diseño único de
  "cartel / marquesina de teatro" inspirado en la paleta de los afiches del artista
  (rojo, carbón y blanco).
- Responsive: se ve impecable en celular, tablet y escritorio.

## Stack

- **Cloudflare Pages** (hosting estático + Functions)
- **Cloudflare D1** (SQLite distribuida) para la cartelera
- HTML, CSS y JavaScript vanilla — sin frameworks
- Google Fonts (Anton + Space Grotesk)

## Estructura del proyecto

```
functions/            Endpoints de la API (Cloudflare Pages Functions)
  api/events.js       GET (lista) y POST (crear) eventos
  api/events/[id].js  DELETE (eliminar) evento
  api/login.js        Validación de PIN de administrador
  api/_utils.js       Helper común (respuestas, validación)
public/               Sitio estático
  index.html          Landing pública
  admin.html          Panel de administración
  css/style.css       Estilos
  js/app.js           Lógica de la landing
  js/admin.js         Lógica del panel admin
schema.sql            Esquema y datos semilla de la tabla de eventos
wrangler.toml         Configuración de Pages + D1
```

## Requisitos

- Node.js 20+ y Wrangler (`npm i -g wrangler`)
- Cuenta en Cloudflare con un API token con permisos de Pages, Workers y D1

## Puesta en marcha

```bash
# Instalar dependencias
npm install

# Crear la base D1 (una sola vez)
wrangler d1 create lucho-events

# Cargar esquema y datos semilla en la base remota
wrangler d1 execute lucho-events --remote --file schema.sql

# Configurar el PIN del panel de administración (por stdin)
# echo "TU_PIN" | wrangler pages secret put ADMIN_PIN --project-name lucho-miranda-demo

# Desplegar en producción
wrangler pages deploy public --project-name lucho-miranda-demo --branch main
```

## Administración

- Entra a `/admin` e ingresa el PIN (se define como secret `ADMIN_PIN` de Cloudflare
  Pages; no se publica en el repositorio).
- Desde ahí puedes **crear**, **editar** y **eliminar** fechas de la cartelera.

## Repositorio y demo

- Código fuente: https://github.com/Manuel-GY/LuchoMiranda_Demo
- Sitio en producción: https://lucho-miranda-demo.pages.dev

---

Proyecto demo con fines de propuesta comercial. Los datos, afiches y marcas
pertenecen a sus respectivos dueños.
