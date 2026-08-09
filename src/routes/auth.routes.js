// ============================================================
// RUTAS DE AUTENTICACIÓN
// Define los endpoints del servicio: registro y login.
// ============================================================

const express = require('express');
const router = express.Router();
const { registrar, login } = require('../controllers/auth.controller');

// POST /api/auth/registro -> registra un nuevo usuario
router.post('/registro', registrar);

// POST /api/auth/login -> valida las credenciales del usuario
router.post('/login', login);

module.exports = router;
