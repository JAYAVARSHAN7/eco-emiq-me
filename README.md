# EMIQ

**Emissions intelligence for teams that operate real-world assets.**

EMIQ (EcoTronics) brings emissions monitoring, sensor confidence, anomaly detection, and maintenance planning into one role-based workspace. It is built to help teams move from “something changed” to “here is what needs attention.”

[![Frontend build](https://github.com/JAYAVARSHAN7/eco-emiq-me/actions/workflows/frontend-build.yml/badge.svg?branch=main)](https://github.com/JAYAVARSHAN7/eco-emiq-me/actions/workflows/frontend-build.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**[Open the live demo](https://eco-emiq.vercel.app/)** · **[Explore the repository](https://github.com/JAYAVARSHAN7/eco-emiq-me)**

## Product highlights

- Role-based workspaces for generator operators, industrial teams, and city administrators.
- An emissions-intelligence landing experience with a prioritized example attention queue.
- Operational views for compliance, anomalies, maintenance, alerts, ward analytics, and predictions.
- Supporting services for authentication, machine-learning models, notifications, and geographic heatmaps.
- Edge-device firmware and shared measurement types for an end-to-end IoT direction.

The frontend includes mock-data hooks for demo and development use. Live device integrations depend on the configured services and are not implied by the sample dashboards.

## Architecture

```text
React + TypeScript dashboard
       │
       ├── Auth service (TypeScript, Prisma)
       ├── ML service (Python, FastAPI, scikit-learn)
       ├── Notification and heatmap services (Python)
       └── Edge firmware (PlatformIO / ESP32)
```

The repository is organized as independently runnable parts:

| Path                    | Responsibility                                             |
| ----------------------- | ---------------------------------------------------------- |
| `frontend/`             | React application, public pages, and role-based dashboards |
| `backend/auth-service/` | Authentication API, JWT, and role-based access             |
| `ml-service/`           | Anomaly, forecasting, and maintenance models/API           |
| `notification-service/` | Notification rules and email/MQTT integrations             |
| `heatmap-service/`      | Geographic aggregation and air-quality visualization       |
| `edge-device/`          | Embedded firmware and sensor processing                    |
| `shared/`               | Shared TypeScript types                                    |
| `tests/`                | Python unit, integration, and load tests                   |
| `docs/`                 | Architecture documentation                                 |

## Run the frontend

**Requirements:** Node.js 18 or newer and npm 9 or newer.

```bash
git clone https://github.com/JAYAVARSHAN7/eco-emiq-me.git
cd eco-emiq-me/frontend
npm ci
npm run dev
```

Vite prints the local URL when the development server starts. To create and preview a production build:

```bash
npm run lint
npm run build
npm run preview
```

Service-specific configuration examples are in each service's `.env.example` or README. Do not commit local credentials or environment files.

## Built with

React · TypeScript · Vite · Tailwind CSS · React Router · Recharts · Node.js · Prisma · Python · FastAPI · scikit-learn · PlatformIO

## Project status

This is an actively developed portfolio project. The repository combines a working frontend and service implementations with demo/mock data in selected flows; check each service's documentation and configuration before using it as a production system.

## License

Released under the [MIT License](LICENSE).
