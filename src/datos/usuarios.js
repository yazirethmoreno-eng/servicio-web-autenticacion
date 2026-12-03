/**
 * src/datos/usuarios.js
 * ---------------------------------------------------------------
 * Capa de acceso a datos. Guarda los usuarios en un archivo JSON
 * (datos/usuarios.json) para que no se pierdan al reiniciar el
 * servidor. En un proyecto real esto se reemplazaría por una base
 * de datos (MySQL, MongoDB, etc.).
 * ---------------------------------------------------------------
 */

const fs = require('fs');
const path = require('path');

// Ruta del archivo donde se guardan los usuarios (se puede cambiar con una variable de entorno)
const ARCHIVO_USUARIOS = process.env.ARCHIVO_USUARIOS
  || path.join(__dirname, '..', '..', 'datos', 'usuarios.json');

/**
 * Lee todos los usuarios del archivo. Si el archivo no existe,
 * devuelve una lista vacía.
 */
function leerUsuarios() {
  if (!fs.existsSync(ARCHIVO_USUARIOS)) {
    return [];
  }
  const contenido = fs.readFileSync(ARCHIVO_USUARIOS, 'utf-8');
  return contenido.trim() ? JSON.parse(contenido) : [];
}

/**
 * Escribe la lista completa de usuarios en el archivo.
 */
function guardarUsuarios(usuarios) {
  fs.mkdirSync(path.dirname(ARCHIVO_USUARIOS), { recursive: true });
  fs.writeFileSync(ARCHIVO_USUARIOS, JSON.stringify(usuarios, null, 2));
}

/**
 * Busca un usuario por su nombre (sin distinguir mayúsculas y minúsculas).
 * @returns {object|undefined} el usuario encontrado o undefined
 */
function buscarPorUsuario(usuario) {
  const nombre = usuario.toLowerCase();
  return leerUsuarios().find((u) => u.usuario.toLowerCase() === nombre);
}

/**
 * Agrega un nuevo usuario y lo guarda en el archivo.
 */
function crearUsuario(nuevoUsuario) {
  const usuarios = leerUsuarios();
  usuarios.push(nuevoUsuario);
  guardarUsuarios(usuarios);
  return nuevoUsuario;
}

module.exports = { buscarPorUsuario, crearUsuario };
