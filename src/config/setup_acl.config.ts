import { acl } from "./acl.config.js";
import { Roles } from "../enums/roles.enum.js";

export function setupAcl() {
  acl.allow([
    {
      roles: Roles.Guest,
      allows: [
        { resources: "/auth/login", permissions: "post" },
        { resources: "/auth/refresh", permissions: "post" },
        { resources: "/categories", permissions: "get" },
        { resources: "/venues", permissions: "get" },
        { resources: ["/events", "/events/featured", "/events/upcoming", "/events/:id"], permissions: "get" }
      ]
    },
    {
      roles: Roles.Attendee,
      allows: [
        { resources: "/auth/logout", permissions: "post" },
        { resources: ["/users/me", "/users/me/notifications"], permissions: "get" },
        { resources: "/users/me", permissions: "patch" },
        { resources: ["/bookings", "/bookings/:id", "/favorites", "/reviews"], permissions: ["get", "post"] },
        { resources: "/favorites/:eventId", permissions: "delete" }
      ]
    },
    {
      roles: Roles.Organizer,
      allows: [
        { resources: ["/venues", "/events", "/events/:id/publish", "/events/:id/unpublish", "/check-ins"], permissions: ["post", "patch"] },
        { resources: ["/organizer/events"], permissions: "get" }
      ]
    },
    {
      roles: Roles.Admin,
      allows: [
        { resources: ["/admin/users", "/categories", "/venues", "/admin/events"], permissions: ["get", "post", "patch"] }
      ]
    }
  ] as never);
}
