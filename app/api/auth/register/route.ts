import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validation";
import { createUser, getUserByEmail } from "@/lib/data";
import { createSessionToken, getSessionCookieOptions, hashPassword } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body: unknown = await request.json();
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos" },
      { status: 400 }
    );
  }

  const existing = await getUserByEmail(parsed.data.email);
  if (existing) {
    return NextResponse.json(
      { error: "El correo ya está registrado" },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const user = await createUser({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash,
  });

  const token = await createSessionToken(user);
  const response = NextResponse.json({ user });
  response.cookies.set("session", token, getSessionCookieOptions());
  return response;
}
