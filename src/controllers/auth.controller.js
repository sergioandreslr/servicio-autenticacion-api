// ============================================================
// CONTROLADOR DE AUTENTICACIÓN
// Contiene la lógica de negocio para el registro de usuarios
// y el inicio de sesión (login).
// ============================================================

const bcrypt = require('bcryptjs');
const { buscarUsuario, guardarUsuario } = require('../models/usuario.model');

/**
 * Registra un nuevo usuario.
 * Recibe usuario y contraseña por el body de la petición.
 */
async function registrar(req, res) {
  const { usuario, contraseña } = req.body;

  // Validación básica: los campos no pueden venir vacíos
  if (!usuario || !contraseña) {
    return res.status(400).json({ mensaje: 'El usuario y la contraseña son obligatorios' });
  }

  // Se valida que el usuario no exista previamente
  const usuarioExistente = buscarUsuario(usuario);
  if (usuarioExistente) {
    return res.status(409).json({ mensaje: 'El usuario ya se encuentra registrado' });
  }

  // La contraseña se encripta antes de guardarla.
  // NUNCA se debe almacenar una contraseña en texto plano.
  const salt = await bcrypt.genSalt(10);
  const contraseñaEncriptada = await bcrypt.hash(contraseña, salt);

  // Se guarda el nuevo usuario en la "base de datos" en memoria
  guardarUsuario({ usuario, contraseña: contraseñaEncriptada });

  return res.status(201).json({ mensaje: 'Usuario registrado exitosamente' });
}

/**
 * Inicia sesión validando usuario y contraseña.
 * Devuelve mensaje de autenticación satisfactoria o error.
 */
async function login(req, res) {
  const { usuario, contraseña } = req.body;

  // Validación básica de campos obligatorios
  if (!usuario || !contraseña) {
    return res.status(400).json({ mensaje: 'El usuario y la contraseña son obligatorios' });
  }

  // Se busca el usuario en la "base de datos"
  const usuarioEncontrado = buscarUsuario(usuario);

  // Si el usuario no existe, se retorna error de autenticación
  // (no se especifica si es el usuario o la contraseña, por seguridad)
  if (!usuarioEncontrado) {
    return res.status(401).json({ mensaje: 'Error en la autenticación' });
  }

  // Se compara la contraseña ingresada con el hash almacenado
  const contraseñaValida = await bcrypt.compare(contraseña, usuarioEncontrado.contraseña);

  if (!contraseñaValida) {
    return res.status(401).json({ mensaje: 'Error en la autenticación' });
  }

  // Las credenciales son correctas
  return res.status(200).json({ mensaje: 'Autenticación satisfactoria' });
}

module.exports = { registrar, login };
