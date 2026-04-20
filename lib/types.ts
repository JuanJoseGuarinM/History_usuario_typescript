export type UserRecord = {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  created_at: Date;
};

export type PublicUser = {
  id: number;
  name: string;
  email: string;
};

export type ProductRecord = {
  id: number;
  name: string;
  description: string;
  price_cents: number;
  image_url: string | null;
};

export type AuthTokenPayload = {
  sub: string;
  email: string;
  name: string;
};
