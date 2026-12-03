/**
 * server.js
 * ---------------------------------------------------------------
 * Punto de entrada del servicio web.
 * Se encarga únicamente de arrancar el servidor HTTP en el puerto
 * indicado. La configuración de la aplicación está en src/app.js.
 * ---------------------------------------------------------------
 */

const app = require('./src/app');

// Puerto donde escuchará el servidor (variable de entorno o 3000 por defecto)
const PUERTO = process.env.PORT || 3000;

app.listen(PUERTO, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PUERTO}`);
  console.log('Endpoints disponibles:');
  console.log('  POST /api/auth/registro');
  console.log('  POST /api/auth/login');
});
