
## API reference (for `front_lukyphone`)

Base URL: `http://localhost:8080`. CORS currently only allows `http://localhost:4200` — update `SecurityConfig.corsConfigurationSource()` if the frontend runs on a different origin.

### Auth

- `POST /auth/login` — public. Body `{"usuario","password"}` → `200 {"token","rol","nombre"}`, or `401` on bad credentials. Send the token as `Authorization: Bearer <token>` on every other request.

### Public storefront (no auth required)

- `GET /api/public/productos?page=&size=&sort=` → `Page<Producto>`
- `GET /api/public/productos/{id}` → `Producto` or `404`
- `GET /api/public/categorias?page=&size=&sort=` → `Page<CategoriaProducto>`

### Products — `/products` (GET: USER or ADMIN, writes: ADMIN only)

- `GET /products?page=&size=&sort=`
- `GET /products/{id}`
- `GET /products/buscar?nombre=|idCategoria=|idProveedor=|precioMin=&precioMax=|codigoBarras=|stockMenorQue=&page=&size=&sort=` — first matching filter param wins; no filter = same as `listar`
- `POST /products` / `PUT /products/{id}` — body validated: `nombre` required, `precio >= 0`, `stock >= 0`
- `DELETE /products/{id}` — soft delete

### Categories, suppliers, users, roles, payment methods — ADMIN only

- `/api/categorias` — CRUD, paginated `GET`, soft delete
- `/api/proveedores` — CRUD, paginated `GET`, soft delete
- `/api/usuarios` — CRUD, paginated `GET` (returns `UsuarioResponseDTO`, no password field), soft delete
- `/api/roles` — `GET` only, plain array, fixed `ADMIN`/`USER`
- `/api/metodos-pago` — CRUD, plain array (not paginated)

### Sales & inventory — USER or ADMIN

- `GET /api/ventas?page=&size=&sort=` (default sorted by `fecha` desc)
- `GET /api/ventas/{id}/detalles` — plain list
- `POST /api/ventas` — body `{"tipoComprobante","metodoPago":{"idMetodoPago"},"detalles":[{"producto":{"idProducto"},"cantidad"}]}`; the selling user is taken from the JWT — don't send it
- `GET /api/inventario?page=&size=&sort=`, `GET /api/inventario/producto/{idProducto}`, `GET /api/inventario/tipo/{tipo}` (default sorted by `fechaCreacion` desc)
- `POST /api/inventario` — body `{"producto":{"idProducto"},"tipo":"ENTRADA"|"SALIDA"|"AJUSTE","cantidad","observacion"}`

### Errors

All non-2xx responses are `{"status","message","timestamp","errors"?}` — `errors` is a field→message map, present only on 400 validation failures.

### Pagination response shape

Every paginated endpoint returns Spring Data's default `Page` JSON: `{"content":[...],"totalElements","totalPages","number","size","first","last",...}`. Read `content` for the rows and the rest for pager UI (page count, current page, etc.).
