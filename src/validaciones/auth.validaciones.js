/**
 * src/validaciones/auth.validaciones.js
 * ---------------------------------------------------------------
 * Middlewares de validación. Revisan los datos que llegan en la
 * petición ANTES de llegar al controlador. Si algo no cumple,
 * responden de inmediato con código 400 y la lista de errores.
 * ---------------------------------------------------------------
 */

// Reglas del nombre de usuario: 4 a 20 caracteres, letras, números, punto o guion bajo
const REGEX_USUARIO = /^[a-zA-Z0-9._]{4,20}$/;

// Reglas de la contraseña: mínimo 8 caracteres, al menos una letra y un número
const REGEX_CONTRASENA = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

/**
 * Revisa que el campo exista, sea texto y no esté vacío.
 * @returns {string|null} mensaje de error o null si está bien
 */
function validarCampoTexto(valor, nombreCampo) {
  if (valor === undefined || valor === null) {
    return `El campo "${nombreCampo}" es obligatorio`;
  }
  if (typeof valor !== 'string') {
    return `El campo "${nombreCampo}" debe ser texto`;
  }
  if (valor.trim() === '') {
    return `El campo "${nombreCampo}" no puede estar vacío`;
  }
  return null;
}

/**
 * Validación para el registro: además de que los campos existan,
 * exige el formato del usuario y la seguridad de la contraseña.
 */
function validarRegistro(req, res, next) {
  const { usuario, contrasena } = req.body || {};
  const errores = [];

  // 1. Validar el usuario
  const errorUsuario = validarCampoTexto(usuario, 'usuario');
  if (errorUsuario) {
    errores.push(errorUsuario);
  } else if (!REGEX_USUARIO.test(usuario.trim())) {
    errores.push('El usuario debe tener entre 4 y 20 caracteres y solo puede contener letras, números, punto (.) o guion bajo (_)');
  }

  // 2. Validar la contraseña
  const errorContrasena = validarCampoTexto(contrasena, 'contrasena');
  if (errorContrasena) {
    errores.push(errorContrasena);
  } else if (!REGEX_CONTRASENA.test(contrasena)) {
    errores.push('La contraseña debe tener mínimo 8 caracteres e incluir al menos una letra y un número');
  }

  // Si hay errores se responde 400 (petición incorrecta)
  if (errores.length > 0) {
    return res.status(400).json({ exito: false, mensaje: 'Datos de registro inválidos', errores });
  }

  next(); // Todo correcto: continúa al controlador
}

/**
 * Validación para el inicio de sesión: solo exige que lleguen
 * el usuario y la contraseña como texto no vacío.
 */
function validarLogin(req, res, next) {
  const { usuario, contrasena } = req.body || {};
  const errores = [];

  const errorUsuario = validarCampoTexto(usuario, 'usuario');
  if (errorUsuario) errores.push(errorUsuario);

  const errorContrasena = validarCampoTexto(contrasena, 'contrasena');
  if (errorContrasena) errores.push(errorContrasena);

  if (errores.length > 0) {
    return res.status(400).json({ exito: false, mensaje: 'Datos de inicio de sesión inválidos', errores });
  }

  next();
}

module.exports = { validarRegistro, validarLogin };
