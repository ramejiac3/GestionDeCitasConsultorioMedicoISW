# Frontend - Gestión de Citas

Frontend creado con React que consume la API del backend.

## Desarrollo local

```bash
npm install
npm start
```

La aplicación se abrirá en http://localhost:3000

## Build para producción

```bash
npm run build
```

## Docker

El Dockerfile usa una construcción multi-etapa:
1. Build de la aplicación React
2. Servir con Nginx

Nginx también hace proxy de `/api/*` al backend.
