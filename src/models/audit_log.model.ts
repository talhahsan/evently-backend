import { Schema, model } from "mongoose";

const auditLogSchema = new Schema(
  {
    actorId: { type: String },
    action: { type: String, required: true },
    entityType: { type: String, required: true },
    entityId: { type: String },
    before: { type: Schema.Types.Mixed },
    after: { type: Schema.Types.Mixed },
    metadata: { type: Schema.Types.Mixed }
  },
  {
    collection: "audit_logs",
    timestamps: true
  }
);

export const AuditLogModel = model("AuditLog", auditLogSchema);
