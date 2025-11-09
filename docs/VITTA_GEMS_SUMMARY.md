📘 Vitta Gems – Centralized API Documentation Service
✅ Overview

This service hosts a centralized API documentation portal for all Vitta Gems microservices using Swagger UI + TypeScript + Express.

It provides a unified interface to explore, test, and understand every microservice's API — including Auth Service, Admin Service, and Stable Token Service.

🧩 What’s Included
🔹 1. Central Documentation Service

Standalone Express server dedicated only to API documentation

No database logic or auth middleware required

Runs on its own port for easy access

Default Port: 4015
Swagger UI: http://localhost:4015/v1/docs



| Service                     | File                       | Status     |
| --------------------------- | -------------------------- | ---------- |
| Auth Service                | `auth-service.yml`         | ✅ Added    |
| Admin Service               | `admin-service.yml`        | ✅ Added    |
| Stable Token Service        | `stable-token-service.yml` | ✅ New      |
| Shared Components & Schemas | `components.yml`           | ✅ Reusable |
| Docs Service                | `docs          `           | ✅ Added |

| Feature             | Description                              |
| ------------------- | ---------------------------------------- |
| Interactive Try-out | Test APIs directly from UI               |
| Token Support       | Bearer JWT authorization                 |
| Shared Schemas      | Reusable models & responses              |
| Grouped Endpoints   | Organized per microservice               |
| Env-based Servers   | Switch between Dev / Staging / Prod APIs |

docs/
├── src/
│   ├── config/
│   │   ├── config.ts              # Env configuration
│   │   ├── logger.ts              # Logging
│   │   └── morgan.ts              # Request logging
│   ├── docs/
│   │   ├── components.yml         # Common schemas & responses
│   │   ├── auth-service.yml       # Auth service APIs
│   │   ├── admin-service.yml      # Admin service APIs
│   │   ├── stable-token-service.yml # Stable token service APIs (NEW)
│   │   └── swaggerDef.ts          # Swagger definition & setup
│   ├── routes/
│   │   └── v1/
│   │       ├── docs.route.ts      # Docs route handler
│   │       └── index.ts           # Routes export
│   ├── app.ts                     # Express app
│   └── index.ts                   # Service entrypoint
├── .env
├── package.json
└── README.md


cd docs/
npm install
npm run build
npm start


http://localhost:4015


