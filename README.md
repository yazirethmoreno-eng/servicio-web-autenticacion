# Servicio web de registro e inicio de sesión

Evidencia **GA7-220501096-AA5-EV01** – Diseño y desarrollo de servicios web (caso).
Componente formativo: *Construcción de API*.

**Aprendiz:** Yazireth Llerena  
**Programa:** Análisis y Desarrollo de Software – SENA  
**Ficha:** 3336196  
**Instructora:** Bibiana Arias  
**Repositorio:** https://github.com/yazirethmoreno-eng/servicio-web-autenticacion

Servicio web tipo **API REST** construido con **Node.js** y **Express**. Ofrece dos servicios reutilizables:

1. **Registro** de usuarios (usuario + contraseña).
2. **Inicio de sesión**: si los datos son correctos responde *"Autenticación satisfactoria"*; si no, responde *"Error en la autenticación"*.

## Tecnologías

| Herramienta | Uso |
|---|---|
| Node.js 18 o superior | Entorno de ejecución |
| Express | Framework para crear el servicio web |
| bcryptjs | Cifrado (hash) de contraseñas |
| Git / GitHub | Control de versiones |

## Estructura del proyecto

```
servicio-web-autenticacion/
├── server.js                          # Arranca el servidor
├── package.json                       # Dependencias y scripts
├── src/
│   ├── app.js                         # Configuración de Express
│   ├── rutas/auth.rutas.js            # Endpoints /registro y /login
│   ├── controladores/auth.controlador.js  # Lógica de registro y login
│   ├── validaciones/auth.validaciones.js  # Validación de datos de entrada
│   └── datos/usuarios.js              # Guardado de usuarios en archivo JSON
├── pruebas/auth.test.js               # Pruebas automáticas
└── ENLACE_REPOSITORIO.txt             # Enlace al repositorio en GitHub
```

## Instalación y ejecución

```bash
npm install     # instala las dependencias
npm start       # inicia el servidor en http://localhost:3000
npm test        # ejecuta las pruebas automáticas
```

## Endpoints

### 1. Registro – `POST /api/auth/registro`

Cuerpo (JSON):

```json
{ "usuario": "aprendiz.sena", "contrasena": "Clave1234" }
```

| Código | Respuesta |
|---|---|
| 201 | `{ "exito": true, "mensaje": "Usuario registrado correctamente", ... }` |
| 400 | Datos inválidos (lista de `errores`) |
| 409 | `"El usuario ya se encuentra registrado"` |

### 2. Inicio de sesión – `POST /api/auth/login`

Cuerpo (JSON):

```json
{ "usuario": "aprendiz.sena", "contrasena": "Clave1234" }
```

| Código | Respuesta |
|---|---|
| 200 | `{ "exito": true, "mensaje": "Autenticación satisfactoria", ... }` |
| 400 | Faltan datos (lista de `errores`) |
| 401 | `{ "exito": false, "mensaje": "Error en la autenticación" }` |

## Validaciones implementadas

- El usuario y la contraseña son **obligatorios**, deben ser **texto** y **no pueden estar vacíos**.
- El usuario debe tener **entre 4 y 20 caracteres** (letras, números, punto o guion bajo).
- La contraseña debe tener **mínimo 8 caracteres**, con **al menos una letra y un número**.
- No se permiten **usuarios repetidos** (sin distinguir mayúsculas y minúsculas).
- Se rechaza un cuerpo que **no sea JSON válido**.
- La contraseña se guarda **cifrada con bcrypt**, nunca en texto plano.
- En el login se da el **mismo mensaje de error** si falla el usuario o la contraseña, para no revelar qué usuarios existen.

## Cómo probar con Postman (o Thunder Client)

1. Ejecute `npm start`.
2. Cree una petición **POST** a `http://localhost:3000/api/auth/registro`.
3. En *Body* → *raw* → *JSON*, escriba `{ "usuario": "aprendiz.sena", "contrasena": "Clave1234" }` y envíe.
4. Cambie la URL a `http://localhost:3000/api/auth/login` y envíe los mismos datos: verá **"Autenticación satisfactoria"**.
5. Cambie la contraseña y envíe de nuevo: verá **"Error en la autenticación"**.

También con `curl`:

```bash
curl -X POST http://localhost:3000/api/auth/registro -H "Content-Type: application/json" -d "{\"usuario\":\"aprendiz.sena\",\"contrasena\":\"Clave1234\"}"
curl -X POST http://localhost:3000/api/auth/login    -H "Content-Type: application/json" -d "{\"usuario\":\"aprendiz.sena\",\"contrasena\":\"Clave1234\"}"
```

## Testing con Postman (evidencia AA5-EV02)

La carpeta `postman/` tiene la colección con **11 peticiones y 35 pruebas automáticas** (códigos de estado, mensajes, tiempo de respuesta y que no se devuelva la contraseña).

1. Inicie la API con `npm start`.
2. En Postman: **Import** → seleccione `postman/API_Autenticacion.postman_collection.json` y `postman/Local.postman_environment.json`.
3. Elija el entorno **Local - Servicio de autenticación** y pulse **Send** en cada petición, o use **Run collection** para ejecutarlas todas.

También desde la terminal (con el servidor encendido): `npm run test:postman`.

Los endpoints documentados están en `ENDPOINTS.md` y el reporte de la última ejecución en `pruebas/reporte_postman_newman.html`.

## Control de versiones

El proyecto se creó con **Git** desde el inicio (ver historial con `git log --oneline`) y se sube a **GitHub**. El enlace del repositorio está en el archivo `ENLACE_REPOSITORIO.txt`.

### Subir el proyecto a GitHub

1. En GitHub cree un repositorio **vacío** llamado `servicio-web-autenticacion` (sin README ni .gitignore).
2. En la carpeta del proyecto ejecute:

```bash
git remote add origin https://github.com/yazirethmoreno-eng/servicio-web-autenticacion.git
git push -u origin main
```

3. Copie el enlace del repositorio en `ENLACE_REPOSITORIO.txt`.
