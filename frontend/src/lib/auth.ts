import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { NextRequest } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET_KEY || "development_secret_key_math_geek_production_fallback_2026";
const JWT_EXPIRES_IN = "24h";

export interface TokenPayload {
  sub: string;
  role: "admin" | "student";
  email?: string;
  name?: string;
}

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export function verifyPassword(plain: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(plain, hashed);
}

export function signJwt(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyJwt(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

export function extractBearerToken(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  return authHeader.substring(7).trim();
}

export function getAuthenticatedUser(request: NextRequest): TokenPayload | null {
  const token = extractBearerToken(request);
  if (!token) return null;
  return verifyJwt(token);
}

export function requireAdmin(request: NextRequest): TokenPayload | null {
  const user = getAuthenticatedUser(request);
  if (!user || user.role !== "admin") {
    return null;
  }
  return user;
}

