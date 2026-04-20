import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation";
import { getUserByEmail } from "@/lib/data";
import { createSessionToken, getSessionCookieOptions, verifyPassword } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body: unknown = await request.json();
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos" },
      { status: 400 }
    );
  }

  const user = await getUserByEmail(parsed.data.email);
  if (!user) {
    return NextResponse.json(
      { error: "Credenciales incorrectas" },
      { status: 401 }
    );
  }

  const valid = await verifyPassword(parsed.data.password, user.password_hash);
  if (!valid) {
    return NextResponse.json(
      { error: "Credenciales incorrectas" },
      { status: 401 }
    );
  }

  const token = await createSessionToken({
    id: user.id,
    name: user.name,
    email: user.email,
  });

  const response = NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email },
  });
  response.cookies.set("session", token, getSessionCookieOptions());
  return response;
}
