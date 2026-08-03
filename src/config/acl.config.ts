import ACL from "acl";
import redis from "./redis.config.js";

const backend = new ACL.redisBackend(redis as never, "acl_");
export const acl = new ACL(backend);
