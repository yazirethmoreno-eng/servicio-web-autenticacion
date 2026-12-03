/**
 * src/app.js
 * ---------------------------------------------------------------
 * Configuración de la aplicación Express:
 *  - Habilita la lectura de cuerpos JSON.
 *  - Registra las rutas de autenticación.
 *  - Maneja rutas inexistentes (404) y errores generales (500).
 * Se exporta la app sin iniciar el servidor para poder probarla.
 * ---------------------------------------------------------------
 */

const express = require('express');
const rutasAuth = require('./rutas/auth.rutas');

const app = express();

// Middleware que convierte el cuerpo de la petición (JSON) en un objeto JavaScript
app.use(express.json());

// Ruta de bienvenida para comprobar que el servicio está activo
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Servicio web de registro e inicio de sesión activo',
    endpoints: {
      registro: 'POST /api/auth/registro',
      login: 'POST /api/auth/login'
    }
  });
});

// Todas las rutas de autenticación quedan bajo el prefijo /api/auth
app.use('/api/auth', rutasAuth);

// Manejo de rutas que no existen
app.use((req, res) => {
  res.status(404).json({ exito: false, mensaje: 'Ruta no encontrada' });
});

// Manejo de errores generales (por ejemplo, JSON mal formado)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ exito: false, mensaje: 'El cuerpo de la petición no es un JSON válido' });
  }
  console.error(err);
  res.status(500).json({ exito: false, mensaje: 'Error interno del servidor' });
});

module.exports = app;
