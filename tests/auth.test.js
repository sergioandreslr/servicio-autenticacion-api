// ============================================================
// PRUEBAS DEL SERVICIO DE AUTENTICACIÓN
// Verifica registro, login exitoso y login fallido.
// ============================================================

const request = require('supertest');
const app = require('../src/app');

describe('Servicio de autenticación', () => {
  const usuarioPrueba = { usuario: 'sergio.rodriguez', contraseña: 'Clave123*' };

  test('Debe registrar un nuevo usuario correctamente', async () => {
    const res = await request(app).post('/api/auth/registro').send(usuarioPrueba);
    expect(res.statusCode).toBe(201);
    expect(res.body.mensaje).toBe('Usuario registrado exitosamente');
  });

  test('No debe permitir registrar el mismo usuario dos veces', async () => {
    const res = await request(app).post('/api/auth/registro').send(usuarioPrueba);
    expect(res.statusCode).toBe(409);
  });

  test('Debe autenticar correctamente con credenciales válidas', async () => {
    const res = await request(app).post('/api/auth/login').send(usuarioPrueba);
    expect(res.statusCode).toBe(200);
    expect(res.body.mensaje).toBe('Autenticación satisfactoria');
  });

  test('Debe rechazar credenciales inválidas', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ usuario: 'sergio.rodriguez', contraseña: 'ClaveIncorrecta' });
    expect(res.statusCode).toBe(401);
    expect(res.body.mensaje).toBe('Error en la autenticación');
  });
});
