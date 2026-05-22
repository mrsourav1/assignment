# Candidate Project (IMS + OMS)

This project contains:
- **IMS (Inventory Management System)** for internal product management
- **OMS (Order Management System)** for storefront browsing and ordering

## Prerequisites
- Docker Desktop (or Docker Engine + Docker Compose)

## Run From GitHub
```bash
git clone https://github.com/mrsourav1/assignment.git
cd assignment
git checkout candidate/mrsourav1
docker compose up --build
```

## Start the Project
From the repository root:

```bash
docker compose up --build
```

This will:
- Start PostgreSQL
- Build and start backend (Spring Boot)
- Build and start frontend (Vite)

## App URLs
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8080`

## Stop the Project
```bash
docker compose down
```

To reset database data completely:
```bash
docker compose down -v
```

## Seed Data
Backend seeds 10 products automatically **only if product table is empty**.

If you want to reseed from scratch:
1. `docker compose down -v`
2. `docker compose up --build`

## Key API Endpoints
### IMS
- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/products`
- `PUT /api/products/{id}`
- `DELETE /api/products/{id}`
- `PATCH /api/products/{id}/stock?amount={integer}`

### OMS
- `GET /api/store/products?page=0&size=10`
- `GET /api/store/products/{id}`
- `POST /api/orders`
- `GET /api/orders?page=0&size=10`
- `GET /api/orders/{id}`
- `POST /api/orders/{id}/cancel`

## Notes
- Order statuses: `CREATED`, `CANCELLED`
- Product category is enum-based:
  - `Electronics`, `Clothing`, `HomeAndGarden`, `Sports`, `Books`, `Other`
- OMS list endpoints return paginated responses (`items`, `page`, `size`, `totalElements`, etc.)

## Troubleshooting
- If containers run but UI shows old behavior, rebuild:
  ```bash
  docker compose up -d --build
  ```
- If enum/category errors appear from old DB data, reset DB volume:
  ```bash
  docker compose down -v
  docker compose up --build
  ```
