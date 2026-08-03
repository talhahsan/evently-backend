import { Schema, model } from "mongoose";

const requestLogSchema = new Schema(
  {
    requestId: { type: String, required: true },
    method: { type: String, required: true },
    path: { type: String, required: true },
    statusCode: { type: Number, required: true },
    durationMs: { type: Number, required: true },
    ip: { type: String },
    userAgent: { type: String },
    userId: { type: String },
    error: { type: Schema.Types.Mixed }
  },
  {
    collection: "request_logs",
    timestamps: true
  }
);

export const RequestLogModel = model("RequestLog", requestLogSchema);
