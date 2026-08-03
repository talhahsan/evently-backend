import { Redis } from "ioredis";
import { env } from "./env.config.js";

const redis = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  password: env.REDIS_PASSWORD,
  maxRetriesPerRequest: null
});

redis.on("error", (error: Error) => {
  console.error("Redis Client Error", error);
});

redis.on("connect", () => {
  console.log("Redis connected");
});

export default redis;
