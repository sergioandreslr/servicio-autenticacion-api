// ============================================================
// PUNTO DE ENTRADA DEL SERVICIO
// Levanta el servidor Express en el puerto configurado.
// ============================================================

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
