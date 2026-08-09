// ============================================================
// CONFIGURACIÓN DE LA APLICACIÓN EXPRESS
// Se separa de server.js para poder probar la app con Jest/Supertest
// sin necesidad de levantar el servidor en un puerto real.
// ============================================================

const express = require('express');
const authRoutes = require('./routes/auth.routes');

const app = express();

// Middleware para poder leer JSON en el body de las peticiones
app.use(express.json());

// Todas las rutas de autenticación quedan bajo el prefijo /api/auth
app.use('/api/auth', authRoutes);

module.exports = app;
