# Gestión de citas - Consultorio médico

Este proyecto es una aplicación full-stack (Frontend React + Backend Node/Express + PostgreSQL) orquestada con Docker Compose. Incluye **autenticación JWT** y un CRUD completo para la gestión de citas médicas.

## ✨ Características

- 🔐 **Autenticación**: Login y registro con JWT
- 📋 **CRUD de Citas**: Crear, leer, actualizar y eliminar citas
- 👥 **Roles de Usuario**: Admin, Doctor, Recepcionista
- 🐳 **Docker**: Despliegue completo con Docker Compose
- 💾 **Base de Datos**: PostgreSQL con persistencia

## 🚀 Requisitos
- Docker y Docker Compose instalados

## 📦 Levantar la aplicación

En PowerShell (Windows):

```powershell
docker-compose up --build
```

## 🌐 URLs

- **Frontend**: http://localhost:3100
- **Backend API**: http://localhost:4100
- **Endpoints de autenticación**:
  - POST http://localhost:4100/api/auth/register
  - POST http://localhost:4100/api/auth/login
  - GET http://localhost:4100/api/auth/me
- **Endpoints de citas** (requieren autenticación):
  - GET/POST http://localhost:4100/api/appointments
  - GET/PUT/DELETE http://localhost:4100/api/appointments/:id

## 🔑 Primer uso

1. Accede a http://localhost:3100
2. Regístrate con un nuevo usuario (elige un rol: admin, doctor, o receptionist)
3. Una vez autenticado, podrás gestionar las citas

## 🛠️ Tecnologías utilizadas

### Backend
- Node.js + Express
- PostgreSQL + Sequelize ORM
- JWT (jsonwebtoken)
- bcryptjs (encriptación de contraseñas)
- CORS

### Frontend
- React 18
- CSS vanilla
- Fetch API

### DevOps
- Docker + Docker Compose
- Nginx (servidor frontend)

## 🔐 Variables de entorno (backend)

- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `APP_PORT`
- `JWT_SECRET` (secreto para firmar tokens)

## 📝 Notas

- La base de datos PostgreSQL persiste en un volumen Docker llamado `db-data`.
- El backend sincroniza las tablas automáticamente al inicio.
- Los tokens JWT expiran en 24 horas.
- Las rutas de `/api/appointments` están protegidas y requieren un token válido.
