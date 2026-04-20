import type { ProductRecord, PublicUser, UserRecord } from "@/lib/types";
import { query } from "@/lib/db";

export async function getUserByEmail(email: string) {
  const result = await query<UserRecord>(
    "SELECT id, name, email, password_hash, created_at FROM users WHERE email = $1",
    [email]
  );
  return result.rows[0] ?? null;
}

export async function getUserById(id: number) {
  const result = await query<UserRecord>(
    "SELECT id, name, email, password_hash, created_at FROM users WHERE id = $1",
    [id]
  );
  return result.rows[0] ?? null;
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
}): Promise<PublicUser> {
  const result = await query<PublicUser>(
    "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email",
    [input.name, input.email, input.passwordHash]
  );
  const user = result.rows[0];
  if (!user) {
    throw new Error("Failed to create user");
  }
  return user;
}

export async function listProducts(): Promise<ProductRecord[]> {
  const result = await query<ProductRecord>(
    "SELECT id, name, description, price_cents, image_url FROM products ORDER BY id ASC"
  );
  return result.rows;
}
