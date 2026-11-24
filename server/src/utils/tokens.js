import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import RefreshToken from "../models/RefreshToken.js";
import { DAY_MS } from "./dates.js";

const ALGORITHM = "HS256";
const COOKIE = "gearup_refresh";
const COOKIE_PATH = "/api/auth";

export const signAccessToken = (user) =>
  jwt.sign({ role: user.role, ver: user.tokenVersion }, env.accessSecret, {
    subject: user.id,
    expiresIn: env.accessExpires,
    algorithm: ALGORITHM,
  });

export const verifyAccessToken = (token) => jwt.verify(token, env.accessSecret, { algorithms: [ALGORITHM] });
export const verifyRefreshToken = (token) => jwt.verify(token, env.refreshSecret, { algorithms: [ALGORITHM] });

/** Only the hash is stored, so a leaked database cannot be used to sign in. */
export const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex");

export async function issueRefreshToken(user) {
  const token = jwt.sign({ ver: user.tokenVersion }, env.refreshSecret, {
    subject: user.id,
    expiresIn: `${env.refreshDays}d`,
    jwtid: crypto.randomUUID(),
    algorithm: ALGORITHM,
  });
  await RefreshToken.create({
    user: user._id,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + env.refreshDays * DAY_MS),
  });
  return token;
}

const cookieOptions = () => ({
  httpOnly: true,
  secure: env.isProduction || env.cookieSameSite === "none",
  sameSite: env.cookieSameSite,
  path: COOKIE_PATH,
});

export const setRefreshCookie = (res, token) =>
  res.cookie(COOKIE, token, { ...cookieOptions(), maxAge: env.refreshDays * DAY_MS });
export const clearRefreshCookie = (res) => res.clearCookie(COOKIE, cookieOptions());
export const readRefreshCookie = (req) => req.cookies?.[COOKIE];
