# Auth + Productos (Next.js + Postgres)

Proyecto con registro, login y dashboard de productos. Las contraseñas se hashean con `bcryptjs` y las sesiones usan JWT en cookie `httpOnly`.

## Requisitos

- Node.js 20+
- Docker (opcional, recomendado para Postgres)

# Auth + Productos (Next.js + Postgres)

Este README explica cómo levantar el proyecto y cómo conectar la base de datos Postgres desde **DBeaver**.

## Resumen rápido

- Levantar stack (app + Postgres): `docker compose up --build`.
- Conectar en DBeaver con:
	- Host: `localhost`
	- Puerto: `5432`
	- Database: `userhistory`
	- User: `postgres`
	- Password: `postgres`

> Estos valores coinciden con la configuración por defecto del `docker-compose.yml` de este repo.

---

## 1) Requisitos

- Docker + Docker Compose (recomendado)
- DBeaver (última versión) instalado en tu máquina

## 2) Preparar variables de entorno

El proyecto incluye un `.env.local` de ejemplo. Asegúrate de que contiene al menos:

```env
DATABASE_URL=postgres://postgres:postgres@db:5432/userhistory
AUTH_SECRET=<TU_SECRETO_AQUI>
NODE_ENV=development
PORT=3000
```

- Si ejecutas la app fuera de Docker (Next en tu máquina) y quieres usar la DB del contenedor, reemplaza `db` por `localhost` en `DATABASE_URL`.

## 3) Levantar el stack con Docker (recomendado)

1. Desde la raíz del repo:

```bash
docker compose up --build -d
```

2. Espera a que el contenedor `db` esté listo. Puedes ver los logs:

```bash
docker compose logs -f db
```

Busca una línea tipo: `database system is ready to accept connections`.

## 4) Conectar DBeaver (paso a paso)

1. Abre DBeaver.
2. `Database` → `New Database Connection`.
3. Selecciona `PostgreSQL` y `Next`.
4. Rellena estos campos:
	 - **Host**: `localhost`
	 - **Port**: `5432`
	 - **Database**: `userhistory`
	 - **Username**: `postgres`
	 - **Password**: `postgres`
5. Opcional: marca `Save password`.
6. Haz clic en `Test Connection`.

Si la conexión es correcta verás un mensaje de éxito. Pulsa `Finish` para guardar la conexión.

### Notas según plataforma

- macOS / Windows con Docker Desktop: `localhost` funciona.
- Linux con Docker y *no* Docker Desktop: `localhost` también funciona si el puerto está mapeado en `docker-compose.yml` (en este repo 5432 está mapeado a host).
- Si usas Docker Toolbox o una máquina remota, usa la IP de la máquina (`docker-machine ip <name>`) en lugar de `localhost`.

## 5) Probar consultas (ejemplo)

En DBeaver abre la conexión y ejecuta:

```sql
SELECT id, name, description, price_cents FROM products LIMIT 10;
```

Deberías ver las filas semilla que están en `db/init.sql`.

## 6) Verificación alternativa desde terminal

- Con `psql` desde tu máquina (si Docker expone el puerto):

```bash
psql "postgres://postgres:postgres@localhost:5432/userhistory"
# luego dentro: \dt ; SELECT * FROM products LIMIT 5;
```

- Desde dentro del contenedor Postgres:

```bash
docker compose exec db psql -U postgres -d userhistory
# luego: SELECT * FROM products LIMIT 5;
```

## 7) Problemas comunes y soluciones

- Conexión rechazada / timeout:
	- Verifica que `docker compose ps` muestre `db` en estado `Up`.
	- Revisa logs: `docker compose logs db`.
	- Asegúrate de que en `docker-compose.yml` el puerto `5432` esté mapeado.
- Error de autenticación:
	- Revisa `POSTGRES_USER` y `POSTGRES_PASSWORD` en `docker-compose.yml` y usa esas credenciales en DBeaver.
- Tablas vacías:
	- El script `db/init.sql` solo corre la primera vez que se crea el volumen de Postgres. Si ya habías creado el volumen sin el seed, borra el volumen `db-data` o ejecuta manualmente `psql -f db/init.sql` dentro del contenedor.

## 8) Ajustes SSL en DBeaver

Si tu proveedor remoto exige SSL, en la pestaña `SSL` de la conexión de DBeaver activa la configuración requerida (o selecciona SSL mode `require`). Para desarrollo local normalmente **desactiva** SSL.

## 9) Parar el stack

```bash
docker compose down
```

## 10) Recursos

- SQL de inicialización: `db/init.sql`
- Docker compose: `docker-compose.yml`

---

Si quieres, puedo:
- añadir un pequeño script `Makefile` o `npm` script para levantar la DB y esperar a que esté lista, o
- probar aquí (guiándote por comandos) la creación de un usuario de prueba y una consulta desde DBeaver.

¿Qué prefieres que haga ahora?
