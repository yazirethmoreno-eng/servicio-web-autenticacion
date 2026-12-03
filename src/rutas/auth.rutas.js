/**
 * src/rutas/auth.rutas.js
 * ---------------------------------------------------------------
 * Define las rutas (endpoints) del servicio de autenticación.
 * Cada ruta pasa primero por su validación y luego por el
 * controlador que ejecuta la lógica.
 * ---------------------------------------------------------------
 */

const { Router } = require('express');
const { registrar, iniciarSesion } = require('../controladores/auth.controlador');
const { validarRegistro, validarLogin } = require('../validaciones/auth.validaciones');

const router = Router();

// Servicio de registro: POST /api/auth/registro
router.post('/registro', validarRegistro, registrar);

// Servicio de inicio de sesión: POST /api/auth/login
router.post('/login', validarLogin, iniciarSesion);

module.exports = router;
