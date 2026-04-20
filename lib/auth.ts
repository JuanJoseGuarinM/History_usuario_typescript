import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import type { AuthTokenPayload, PublicUser } from "@/lib/types";
import { cookies } from "next/headers";

const TOKEN_TTL_SECONDS = 60 * 60 * 8;

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is not set");
  }
  return new TextEncoder().encode(secret);
}

export async function hashPassword(plain: string) {
  const saltRounds = 12;
  return bcrypt.hash(plain, saltRounds);
}

export async function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}

export async function createSessionToken(user: PublicUser) {
  const payload: AuthTokenPayload = {
    sub: String(user.id),
    email: user.email,
    name: user.name,
  };

  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${TOKEN_TTL_SECONDS}s`)
    .sign(getAuthSecret());
}

export async function verifySessionToken(token: string) {
  const { payload } = await jwtVerify<AuthTokenPayload>(token, getAuthSecret());
  return payload;
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session");
  if (!token?.value) {
    return null;
  }

  try {
    const payload = await verifySessionToken(token.value);
    const userId = Number(payload.sub);
    if (!Number.isInteger(userId)) {
      return null;
    }
    const user: PublicUser = {
      id: userId,
      name: payload.name,
      email: payload.email,
    };
    return user;
  } catch {
    return null;
  }
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    maxAge: TOKEN_TTL_SECONDS,
    path: "/",
  };
}
