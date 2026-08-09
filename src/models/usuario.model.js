// ============================================================
// MODELO DE USUARIO
// Simula una base de datos en memoria para almacenar los
// usuarios registrados. En un entorno real, este arreglo se
// reemplazaría por una conexión a una base de datos
// (MySQL, PostgreSQL, MongoDB, etc.)
// ============================================================

const usuarios = [];

/**
 * Busca un usuario por su nombre de usuario.
 * @param {string} usuario - nombre de usuario a buscar
 * @returns {object|undefined} el usuario encontrado o undefined
 */
function buscarUsuario(usuario) {
  return usuarios.find((u) => u.usuario === usuario);
}

/**
 * Agrega un nuevo usuario al arreglo en memoria.
 * @param {object} nuevoUsuario - objeto con { usuario, contraseña }
 */
function guardarUsuario(nuevoUsuario) {
  usuarios.push(nuevoUsuario);
}

module.exports = { usuarios, buscarUsuario, guardarUsuario };
