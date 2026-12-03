/**
 * pruebas/auth.test.js
 * ---------------------------------------------------------------
 * Pruebas automáticas de los servicios de registro e inicio de
 * sesión. Se ejecutan con: npm test
 * Usan un archivo de datos temporal para no tocar los datos reales.
 * ---------------------------------------------------------------
 */

const { test, before, after } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

// Archivo temporal de usuarios solo para las pruebas
const archivoTemporal = path.join(os.tmpdir(), `usuarios-prueba-${Date.now()}.json`);
process.env.ARCHIVO_USUARIOS = archivoTemporal;

const app = require('../src/app');

let servidor;
let URL_BASE;

// Levantar el servidor en un puerto libre antes de las pruebas
before(() => new Promise((resolve) => {
  servidor = app.listen(0, () => {
    URL_BASE = `http://localhost:${servidor.address().port}/api/auth`;
    resolve();
  });
}));

// Apagar el servidor y borrar el archivo temporal al terminar
after(() => {
  servidor.close();
  fs.rmSync(archivoTemporal, { force: true });
});

// Función auxiliar para enviar peticiones POST con JSON
async function post(ruta, cuerpo) {
  const respuesta = await fetch(URL_BASE + ruta, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cuerpo)
  });
  return { estado: respuesta.status, datos: await respuesta.json() };
}

test('Registro exitoso de un usuario nuevo', async () => {
  const { estado, datos } = await post('/registro', { usuario: 'aprendiz.sena', contrasena: 'Clave1234' });
  assert.strictEqual(estado, 201);
  assert.strictEqual(datos.mensaje, 'Usuario registrado correctamente');
});

test('No permite registrar un usuario repetido', async () => {
  const { estado } = await post('/registro', { usuario: 'aprendiz.sena', contrasena: 'Clave1234' });
  assert.strictEqual(estado, 409);
});

test('Rechaza registro con campos vacíos', async () => {
  const { estado, datos } = await post('/registro', { usuario: '', contrasena: '' });
  assert.strictEqual(estado, 400);
  assert.strictEqual(datos.errores.length, 2);
});

test('Rechaza registro con contraseña débil', async () => {
  const { estado } = await post('/registro', { usuario: 'otro_usuario', contrasena: '123' });
  assert.strictEqual(estado, 400);
});

test('Login correcto: autenticación satisfactoria', async () => {
  const { estado, datos } = await post('/login', { usuario: 'aprendiz.sena', contrasena: 'Clave1234' });
  assert.strictEqual(estado, 200);
  assert.strictEqual(datos.mensaje, 'Autenticación satisfactoria');
});

test('Login con contraseña incorrecta: error en la autenticación', async () => {
  const { estado, datos } = await post('/login', { usuario: 'aprendiz.sena', contrasena: 'Equivocada1' });
  assert.strictEqual(estado, 401);
  assert.strictEqual(datos.mensaje, 'Error en la autenticación');
});

test('Login con usuario inexistente: error en la autenticación', async () => {
  const { estado } = await post('/login', { usuario: 'no.existe', contrasena: 'Clave1234' });
  assert.strictEqual(estado, 401);
});

test('Login sin datos: error de validación', async () => {
  const { estado } = await post('/login', {});
  assert.strictEqual(estado, 400);
});

test('La contraseña se guarda cifrada (no en texto plano)', () => {
  const usuarios = JSON.parse(fs.readFileSync(archivoTemporal, 'utf-8'));
  assert.notStrictEqual(usuarios[0].contrasena, 'Clave1234');
  assert.ok(usuarios[0].contrasena.startsWith('$2'));
});
