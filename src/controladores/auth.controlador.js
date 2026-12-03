/**
 * src/controladores/auth.controlador.js
 * ---------------------------------------------------------------
 * Contiene la lógica de los servicios de registro e inicio de
 * sesión. Las contraseñas NUNCA se guardan en texto plano: se
 * cifran con bcrypt (hash + sal) antes de almacenarse.
 * ---------------------------------------------------------------
 */

const bcrypt = require('bcryptjs');
const { buscarPorUsuario, crearUsuario } = require('../datos/usuarios');

// Número de rondas de cifrado de bcrypt (a mayor número, más seguro pero más lento)
const RONDAS_HASH = 10;

/**
 * Servicio de REGISTRO
 * Recibe: { "usuario": "...", "contrasena": "..." }
 * - 201: usuario registrado correctamente
 * - 409: el usuario ya existe
 */
async function registrar(req, res, next) {
  try {
    const usuario = req.body.usuario.trim();
    const { contrasena } = req.body;

    // Verificar que el nombre de usuario no esté ocupado
    if (buscarPorUsuario(usuario)) {
      return res.status(409).json({ exito: false, mensaje: 'El usuario ya se encuentra registrado' });
    }

    // Cifrar la contraseña antes de guardarla
    const contrasenaCifrada = await bcrypt.hash(contrasena, RONDAS_HASH);

    // Guardar el nuevo usuario
    const nuevoUsuario = crearUsuario({
      id: Date.now().toString(),
      usuario,
      contrasena: contrasenaCifrada,
      fechaRegistro: new Date().toISOString()
    });

    // Responder sin devolver la contraseña
    return res.status(201).json({
      exito: true,
      mensaje: 'Usuario registrado correctamente',
      usuario: { id: nuevoUsuario.id, usuario: nuevoUsuario.usuario }
    });
  } catch (error) {
    next(error); // Se envía al manejador de errores de app.js
  }
}

/**
 * Servicio de INICIO DE SESIÓN
 * Recibe: { "usuario": "...", "contrasena": "..." }
 * - 200: "Autenticación satisfactoria"
 * - 401: "Error en la autenticación"
 */
async function iniciarSesion(req, res, next) {
  try {
    const usuario = req.body.usuario.trim();
    const { contrasena } = req.body;

    // Buscar el usuario registrado
    const usuarioEncontrado = buscarPorUsuario(usuario);

    // Comparar la contraseña recibida con el hash guardado
    const contrasenaValida = usuarioEncontrado
      ? await bcrypt.compare(contrasena, usuarioEncontrado.contrasena)
      : false;

    // Por seguridad, se da el mismo mensaje si falla el usuario o la contraseña
    if (!contrasenaValida) {
      return res.status(401).json({ exito: false, mensaje: 'Error en la autenticación' });
    }

    return res.status(200).json({
      exito: true,
      mensaje: 'Autenticación satisfactoria',
      usuario: { id: usuarioEncontrado.id, usuario: usuarioEncontrado.usuario }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { registrar, iniciarSesion };
