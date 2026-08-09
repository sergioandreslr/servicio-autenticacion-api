# Servicio de Autenticación (Registro y Login)

Evidencia del componente formativo **Construcción de API** – Tecnología en Análisis y Desarrollo de Software (ADSO) – SENA.

## Descripción

Servicio web REST desarrollado en **Node.js + Express** que permite:

- Registrar un usuario (usuario y contraseña).
- Iniciar sesión validando las credenciales.
- Si la autenticación es correcta, retorna el mensaje `"Autenticación satisfactoria"`.
- Si es incorrecta, retorna el mensaje `"Error en la autenticación"`.

Las contraseñas se almacenan encriptadas usando `bcryptjs` (nunca en texto plano).

## Tecnologías

- Node.js
- Express
- bcryptjs (encriptación de contraseñas)
- Jest + Supertest (pruebas automatizadas)

## Estructura del proyecto

```
servicio-autenticacion-api/
├── src/
│   ├── app.js                   # Configuración de Express
│   ├── server.js                # Punto de entrada del servidor
│   ├── routes/
│   │   └── auth.routes.js       # Rutas /registro y /login
│   ├── controllers/
│   │   └── auth.controller.js   # Lógica de negocio
│   └── models/
│       └── usuario.model.js     # "Base de datos" en memoria
├── tests/
│   └── auth.test.js             # Pruebas automatizadas
├── package.json
├── .gitignore
└── enlace-repositorio.txt       # Enlace del repositorio en GitHub
```

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

El servicio quedará disponible en `http://localhost:3000`.

## Pruebas

```bash
npm test
```

## Endpoints

### 1. Registro de usuario

`POST /api/auth/registro`

**Body (JSON):**
```json
{
  "usuario": "sergio.rodriguez",
  "contraseña": "Clave123*"
}
```

**Respuesta exitosa (201):**
```json
{ "mensaje": "Usuario registrado exitosamente" }
```

### 2. Inicio de sesión

`POST /api/auth/login`

**Body (JSON):**
```json
{
  "usuario": "sergio.rodriguez",
  "contraseña": "Clave123*"
}
```

**Respuesta exitosa (200):**
```json
{ "mensaje": "Autenticación satisfactoria" }
```

**Respuesta con error (401):**
```json
{ "mensaje": "Error en la autenticación" }
```

## Prueba rápida con curl

```bash
curl -X POST http://localhost:3000/api/auth/registro -H "Content-Type: application/json" -d "{\"usuario\":\"sergio\",\"contraseña\":\"Clave123*\"}"

curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d "{\"usuario\":\"sergio\",\"contraseña\":\"Clave123*\"}"
```

## Repositorio

Ver archivo `enlace-repositorio.txt`.

## Autor

Sergio Andrés Rodríguez — Aprendiz ADSO, SENA.
