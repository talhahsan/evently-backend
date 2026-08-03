import express from "express";
import compression from "compression";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { API_RESPONSES } from "./constants/app.constant.js";
import { env } from "./config/env.config.js";
import { authenticateToken } from "./middlewares/auth.middleware.js";
import { checkAccess } from "./middlewares/acl.middleware.js";
import { auditContextMiddleware } from "./middlewares/audit_context.middleware.js";
import { errorHandler } from "./middlewares/error_handler.middleware.js";
import { requestIdMiddleware } from "./middlewares/request_id.middleware.js";
import { requestLoggerMiddleware } from "./middlewares/request_logger.middleware.js";
import routes from "./routes/index.js";

export const app = express();

const corsOrigins = env.CORS_ORIGINS.split(",").map((origin) => origin.trim()).filter(Boolean);

app.use(cors({
  origin: corsOrigins.length ? corsOrigins : true,
  credentials: true
}));
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(requestIdMiddleware);
app.use(auditContextMiddleware);
app.use(authenticateToken);
app.use(requestLoggerMiddleware);
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: API_RESPONSES.health.message,
    code: API_RESPONSES.health.code,
    data: null
  });
});

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Evently API",
      version: "1.0.0",
      description: `
## What Is Evently?
Evently is an event-management platform for public discovery, organizer operations, ticket booking, and on-site attendee check-in.

## Project Description
This backend follows the same Fortex/Padosi layering style:
- Node.js + Express + TypeScript
- PostgreSQL via Prisma for core business data
- Redis for ACL, session helpers, and short-lived caching
- MongoDB for audit logs and request logs only
- Swagger-first API documentation

## Core Product Domains
- Authentication and token lifecycle
- User profile and organizer profile management
- Public discovery for categories, venues, and published events
- Organizer event drafting, publishing, and owned-event management
- Ticket booking and payment-status placeholder handling
- Saved events, attendee reviews, and notification history
- Organizer/admin check-in workflows
- Admin moderation views over users and events

## Roles
- Guest: public discovery and login/refresh
- Attendee: bookings, favorites, reviews, profile, notifications
- Organizer: event creation, publishing, venue creation, check-ins
- Admin: platform categories, platform event review, user oversight

## Logging Strategy
- PostgreSQL stores business entities only
- MongoDB stores audit_logs and request_logs
- Audit logs are emitted on category, venue, event, booking, check-in, and profile mutations

## API Conventions
- Base path: /api/v1
- Envelope: success, message, code, data
- Pagination: page-based list endpoints
- Auth: Bearer token on protected endpoints
      `,
      contact: {
        name: "Fortex Backend Team"
      }
    },
    servers: [
      { url: env.SWAGGER_BASE_URL, description: "Configured environment" },
      { url: "http://localhost:8000", description: "Local development" }
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    }
  },
  apis: [path.join(process.cwd(), "resources/openapi/**/*.openapi.yml")]
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/v1", checkAccess, routes);
app.use(errorHandler);
