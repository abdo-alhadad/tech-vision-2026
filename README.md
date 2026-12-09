# Tech Vision 2026

An operations dashboard for one reporting year: quarterly revenue, headcount, tickets, service health and the risks someone should be looking at.

**Live:** https://abdo-alhadad.github.io/tech-vision-2026/

## What it does
- Quarter switcher that moves every KPI and the revenue chart together
- Revenue chart drawn as plain SVG-free divs, no chart library
- Service table with uptime, p95 latency and a status pill; click a row for regional load per region
- Risk list with owner and severity
- All figures come from a local snapshot in `src/data.json`

## Tech
- React 18 + Vite
- Plain CSS with custom properties
- No chart or table libraries
