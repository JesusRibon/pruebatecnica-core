# pruebatecnica-core

API REST construida con NestJS y SQL Server para consultar productos y ventas.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior
- SQL Server accesible desde la maquina donde corre la API

## Configuracion

1. Crear el archivo `.env` a partir de `.env.example`.
2. Ajustar las variables de conexion a SQL Server.

```env
PORT=3000
CORS_ORIGIN=http://localhost:5173,http://localhost:3001
DB_HOST=localhost
DB_PORT=1433
DB_USERNAME=sa
DB_PASSWORD=ChangeMe123!
DB_NAME=master
DB_ENCRYPT=false
DB_TRUST_SERVER_CERTIFICATE=true
```

### Variables de entorno

- `PORT`: puerto HTTP de la API. Si no se define, usa `3000`.
- `CORS_ORIGIN`: lista de origenes permitidos separados por coma. Si no se define, la API acepta cualquier origen.
- `DB_HOST`: host de SQL Server.
- `DB_PORT`: puerto de SQL Server.
- `DB_USERNAME`: usuario de la base de datos.
- `DB_PASSWORD`: clave del usuario.
- `DB_NAME`: base de datos a consultar.
- `DB_ENCRYPT`: `true` o `false` para cifrado de conexion.
- `DB_TRUST_SERVER_CERTIFICATE`: `true` o `false` para confiar en el certificado del servidor.

## Como conectarte

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar la API

```bash
npm run start:dev
```

Tambien puedes usar:

```bash
npm run start
npm run build
npm run start:prod
```

### 3. URL base

Con la configuracion por defecto, la API queda disponible en:

```text
http://localhost:3000
```

La aplicacion tiene CORS habilitado. Si quieres restringirlo a tu frontend, configura `CORS_ORIGIN` con el origen exacto, por ejemplo `http://localhost:5173`.

## Dependencias de base de datos

La API consulta directamente estos objetos en SQL Server:

- Tabla `Producto`
- Tabla `Venta`
- Tabla `VentaDetalle`
- Stored procedure `sp_ObtenerVentasPorRangoFecha`

Si alguno no existe o no es accesible con el usuario configurado, la API respondera con error `500`.

## Endpoints

### `GET /`

Endpoint basico de verificacion.

#### Respuesta esperada

```json
"Hello World!"
```

### `GET /productos`

Obtiene todos los productos ordenados por `IdProducto`.

#### Ejemplo

```bash
curl http://localhost:3000/productos
```

#### Consulta SQL usada

```sql
SELECT *
FROM Producto
ORDER BY IdProducto
```

### `GET /ventas`

Obtiene el detalle de ventas. Tiene dos modos:

- Sin parametros: devuelve todas las ventas.
- Con `fechaInicio` y `fechaFin`: filtra por rango de fechas usando un stored procedure.

#### Consultar todas las ventas

```bash
curl http://localhost:3000/ventas
```

#### Consultar ventas por rango

```bash
curl "http://localhost:3000/ventas?fechaInicio=2026-01-01&fechaFin=2026-01-31"
```

#### Parametros

- `fechaInicio`: fecha inicial en formato `YYYY-MM-DD`
- `fechaFin`: fecha final en formato `YYYY-MM-DD`

#### Reglas de validacion

- Si envias un filtro, debes enviar ambos parametros.
- Las fechas deben tener formato `YYYY-MM-DD`.
- `fechaInicio` no puede ser mayor que `fechaFin`.



```json
{
  "statusCode": 400,
  "message": "Debe enviar fechaInicio y fechaFin para filtrar las ventas.",
  "timestamp": "2026-03-24T21:00:00.000Z"
}
```

### Errores comunes

- `400`: parametros invalidos o rango de fechas incorrecto.
- `500`: error de conexion, consulta SQL fallida o problema interno del servidor.

## Pruebas

```bash
npm run test
npm run test:e2e
```
