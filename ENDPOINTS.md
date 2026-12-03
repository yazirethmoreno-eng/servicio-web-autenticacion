# ENDPOINTS de la API – Registro e inicio de sesión

Evidencia **GA7-220501096-AA5-EV02 – API**
Aprendiz: **Yazireth Llerena** · Ficha: **3336196** · Instructora: **Bibiana Arias**

**URL base:** `http://localhost:3000`
**Formato:** JSON (encabezado `Content-Type: application/json`)

| # | Método | Endpoint | Descripción |
|---|---|---|---|
| 1 | GET | `/` | Verifica que el servicio está activo y lista los endpoints |
| 2 | POST | `/api/auth/registro` | Registra un usuario nuevo (contraseña cifrada con bcrypt) |
| 3 | POST | `/api/auth/login` | Inicia sesión: responde "Autenticación satisfactoria" o "Error en la autenticación" |

---

## 1. GET `/`

**Respuesta 200**
```json
{
  "mensaje": "Servicio web de registro e inicio de sesión activo",
  "endpoints": { "registro": "POST /api/auth/registro", "login": "POST /api/auth/login" }
}
```

## 2. POST `/api/auth/registro`

**Cuerpo**
```json
{ "usuario": "yazireth_llerena", "contrasena": "Sena2026Clave" }
```

Reglas: usuario de 4 a 20 caracteres (letras, números, `.` o `_`); contraseña de mínimo 8 caracteres con al menos una letra y un número.

| Código | Cuándo | Respuesta |
|---|---|---|
| 201 Created | Registro correcto | `{ "exito": true, "mensaje": "Usuario registrado correctamente", "usuario": { "id": "...", "usuario": "..." } }` |
| 400 Bad Request | Datos inválidos o vacíos | `{ "exito": false, "mensaje": "Datos de registro inválidos", "errores": [ ... ] }` |
| 400 Bad Request | JSON mal formado | `{ "exito": false, "mensaje": "El cuerpo de la petición no es un JSON válido" }` |
| 409 Conflict | El usuario ya existe | `{ "exito": false, "mensaje": "El usuario ya se encuentra registrado" }` |

## 3. POST `/api/auth/login`

**Cuerpo**
```json
{ "usuario": "yazireth_llerena", "contrasena": "Sena2026Clave" }
```

| Código | Cuándo | Respuesta |
|---|---|---|
| 200 OK | Usuario y contraseña correctos | `{ "exito": true, "mensaje": "Autenticación satisfactoria", "usuario": { ... } }` |
| 400 Bad Request | Campos vacíos o faltantes | `{ "exito": false, "mensaje": "Datos de inicio de sesión inválidos", "errores": [ ... ] }` |
| 401 Unauthorized | Usuario o contraseña incorrectos | `{ "exito": false, "mensaje": "Error en la autenticación" }` |

## Otros

| Código | Cuándo | Respuesta |
|---|---|---|
| 404 Not Found | Ruta que no existe | `{ "exito": false, "mensaje": "Ruta no encontrada" }` |

## Colección de Postman

- `postman/API_Autenticacion.postman_collection.json` (11 peticiones con 35 pruebas automáticas)
- `postman/Local.postman_environment.json` (variable `baseUrl = http://localhost:3000`)
