# Shifa Lite – Free Tailwind CSS Clinic & Hospital Admin Dashboard

A free, open-source **Tailwind CSS 4** admin dashboard template for clinics, medical centers and hospitals.
Plain HTML + JavaScript, no framework. **English + Arabic (full RTL)**, **light + dark mode**.

**[Live demo of the full version →](https://shifa-clinic-demo.vercel.app/)**

![Shifa dashboard – light](screenshots/dashboard-light.png)
![Shifa dashboard – Arabic RTL, dark](screenshots/dashboard-rtl-dark.png)

## What's included (free)
- Dashboard with KPI cards and Chart.js charts
- Patients list with search, filters and pagination
- Login, register, forgot password and 404 pages
- LTR/RTL switch (English / Arabic) and light/dark mode, saved in the browser
- Responsive layout for mobile, tablet and desktop

## Lite vs Pro
| Feature | Lite (free) | Pro |
|---|:---:|:---:|
| Dashboard, patients, auth and 404 pages | ✅ | ✅ |
| English + Arabic RTL, light/dark mode | ✅ | ✅ |
| Appointments + calendar / schedule | – | ✅ |
| Patient profile (vitals, history, files) | – | ✅ |
| Doctors, pharmacy / inventory | – | ✅ |
| Billing + printable invoice | – | ✅ |
| Messages / chat, settings | – | ✅ |
| Full documentation + support | – | ✅ |

**Pro has 15 pages.** See them all in the [live demo](https://shifa-clinic-demo.vercel.app/).

## Quick start
Open `dist/index.html` in your browser. Nothing to install.

To change styles, install Node.js 18+ and run:
```bash
npm install
npm run dev     # rebuilds pages and watches CSS
npm run build   # production build into /dist
```

## Project structure
```
src/pages/      page content
src/partials/   shared layout (sidebar, top bar, head)
src/js/         app, charts, demo data, translations
src/css/        Tailwind entry file
dist/           ready-to-use build
```

## License
MIT – free for personal and commercial projects. Icons: Lucide (ISC). Charts: Chart.js (MIT). Fonts: Google Fonts (OFL).
All names and data in the demo are fictional.
