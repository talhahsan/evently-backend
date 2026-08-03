import jwt, { type Secret, type SignOptions } from "jsonwebtoken";
import { env } from "../config/env.config.js";

export interface JwtPayloadShape {
  sub: string;
  email: string;
  role: string;
}

export function signAccessToken(payload: JwtPayloadShape) {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET as Secret, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"]
  });
}

export function signRefreshToken(payload: JwtPayloadShape) {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET as Secret, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"]
  });
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayloadShape;
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as JwtPayloadShape;
}
