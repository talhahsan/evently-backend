# Evently Backend API

Backend service for **Evently**, built in the same Fortex backend style as `padosi-backend`: modular Express + TypeScript, Prisma + PostgreSQL, Redis-backed ACL/session helpers, Mongo-only operational logs, and Swagger-first documentation.

## Tech Stack

- Runtime: Node.js 20+
- Framework: Express 5
- Language: TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Cache / ACL backend: Redis + `node_acl`
- Operational logging: MongoDB
- Documentation: Swagger / OpenAPI
- Containerization: Docker + Docker Compose

## Project Structure

- `src/app.ts`: app bootstrap, middleware, Swagger, route mounting
- `src/server.ts`: process bootstrap and infrastructure connections
- `src/controllers`: endpoint handlers
- `src/services`: business workflows
- `src/repositories`: database and log persistence
- `src/middlewares`: auth, ACL, request logging, error handling
- `src/config`: Prisma, Redis, Mongo, env, ACL setup
- `prisma`: schema and seed script
- `resources/openapi`: OpenAPI YAML files
- `docs`: repo-level architecture and workflow docs

## Prerequisites

- Node.js 20+
- npm
- Docker Desktop
- PostgreSQL, Redis, and MongoDB only if you are not using Docker

## Environment Setup

Create the local env file:

```bash
cp .env.example .env
```

Important defaults:

- API runs on `http://localhost:8000`
- Swagger runs on `http://localhost:8000/api-docs`
- PostgreSQL default DB is `evently`
- Redis default password is `evently_redis`
- MongoDB stores only `audit_logs` and `request_logs`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Start infrastructure:

```bash
docker compose up -d postgres redis mongo
```

3. Generate Prisma client:

```bash
npm run prisma:generate
```

4. Run migrations:

```bash
npm run prisma:deploy
```

5. Seed sample data:

```bash
npm run seed
```

6. Start the API:

```bash
npm run dev
```

## Docker Scripts

Create `.env` from the example first:

```bash
cp .env.example .env
```

Main commands:

```bash
./docker-scripts/manage.sh up
./docker-scripts/manage.sh bootstrap
./docker-scripts/manage.sh db-sync
./docker-scripts/manage.sh seed
./docker-scripts/manage.sh logs api
./docker-scripts/manage.sh down
```

Available commands:

- `./docker-scripts/manage.sh up`: start infra, create the PostgreSQL database if missing, apply checked-in Prisma migrations, then start the API
- `./docker-scripts/manage.sh bootstrap`: same as `up`, then seed the database
- `./docker-scripts/manage.sh infra`: start only PostgreSQL, Redis, and MongoDB
- `./docker-scripts/manage.sh db-sync`: create the PostgreSQL database if missing, then apply the checked-in Prisma migrations
- `./docker-scripts/manage.sh migrate`: alias for `db-sync`
- `./docker-scripts/manage.sh seed`: ensure the database and schema exist, then seed sample data
- `./docker-scripts/manage.sh shell`: open a shell in the API container
- `./docker-scripts/manage.sh logs api`: follow API logs
- `./docker-scripts/manage.sh down --volumes`: stop the stack and remove persisted volumes

Note:

- Inside Docker, service hostnames are injected automatically as `postgres`, `redis`, and `mongo`, so `.env.example` can stay local-development friendly.

## Database Notes

- `prisma/schema.prisma` is the source of truth for PostgreSQL tables, relations, indexes, and delete behavior.
- Checked-in migrations live under `prisma/migrations` and should be applied with `npm run prisma:deploy` in shared or production environments.
- Create new migrations during development with `npx prisma migrate dev --name <change-name>` so schema edits stay reviewable and reproducible.

## Default Seed Users

- Admin: `admin@evently.local` / `Admin123!`
- Attendee: `attendee@evently.local` / `Attendee123!`

## Available Scripts

- `npm run dev`: start development server with watch mode
- `npm run build`: compile TypeScript to `dist/`
- `npm run start`: run compiled server
- `npm run prisma:generate`: generate Prisma client
- `npm run prisma:migrate`: create/apply a local dev migration
- `npm run prisma:deploy`: apply migrations in deploy environments
- `npm run seed`: seed categories, venue, event, and sample users
- `npm run test`: run Vitest checks

## Swagger

Swagger UI is exposed at:

```text
http://localhost:8000/api-docs
```

Protected endpoints require `Authorization: Bearer <token>`.

## Logging Model

- PostgreSQL stores product entities only
- MongoDB stores:
  - `audit_logs`
  - `request_logs`

Audit logs are written for profile, category, venue, event, booking, and check-in mutations.

Request logs are written for every completed HTTP request and include:

- request ID
- method
- path
- status code
- duration
- user ID when authenticated
- serialized error payload for non-2xx responses

## Troubleshooting

PostgreSQL connection issues:

- verify `DATABASE_URL`
- check `docker compose ps`
- run `docker compose logs postgres`

Redis connection issues:

- verify `REDIS_HOST`, `REDIS_PORT`, and `REDIS_PASSWORD`
- ensure Redis is healthy with `docker compose logs redis`
- confirm the password matches the container command

Mongo connection issues:

- verify `MONGODB_URI`
- ensure the URI includes `authSource=admin`
- run `docker compose logs mongo`

Swagger missing routes:

- confirm `resources/openapi/**/*.openapi.yml` exists
- rebuild the API after OpenAPI edits

ACL denials on valid routes:

- confirm `setupAcl()` includes the resource and HTTP verb
- confirm the signed-in user role matches the intended route audience
