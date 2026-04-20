CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price_cents INTEGER NOT NULL,
  image_url TEXT
);

INSERT INTO products (name, description, price_cents, image_url)
VALUES
  (
    'Auriculares Nebula',
    'Sonido claro, batería 40h y cancelación activa.',
    129900,
    'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'Teclado Orion',
    'Mecánico, switches táctiles y retroiluminación RGB.',
    89900,
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'Monitor Helios 27"',
    'QHD 165Hz con HDR y baja latencia.',
    1649900,
    'https://images.unsplash.com/photo-1527443224154-c4d3d73c6e8a?auto=format&fit=crop&w=800&q=80'
  )
ON CONFLICT DO NOTHING;
