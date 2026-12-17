import { SignJWT, jwtVerify } from "jose";
const secret = () => new TextEncoder().encode(process.env.SESSION_SECRET || "");
export async function makeSession(userId: string) {
  if ((process.env.SESSION_SECRET || "").length < 32) throw new Error("SESSION_SECRET must be at least 32 characters");
  return new SignJWT({ userId }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(secret());
}
export async function readSession(token?: string) {
  if (!token) return null;
  try { const { payload } = await jwtVerify(token, secret()); return typeof payload.userId === "string" ? payload.userId : null; }
  catch { return null; }
}