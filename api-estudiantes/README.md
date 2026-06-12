# API Estudiantes

API REST construida con Express.js para gestionar estudiantes, con middlewares de logging y validación.

**Taller Clase 4 SENA**

## Requisitos

- Node.js v18+
- npm

## Instalación

```bash
npm install
```

## Iniciar el servidor

```bash
npm start
```

El servidor corre en `http://localhost:3000`.

## Estructura del proyecto

```
api-estudiantes/
├── .gitignore
├── package.json
├── app.js                          # Servidor principal
├── middlewares/
│   ├── logger.js                   # Registra cada request con método, URL y fecha
│   └── validaciones.js             # Valida nombre, correo y edad
└── routes/
    └── estudiantes.routes.js       # Rutas CRUD de estudiantes
```

## Endpoints

### Estudiantes

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/estudiantes` | Obtener todos los estudiantes |
| POST | `/estudiantes` | Crear un estudiante |
| PUT | `/estudiantes/:id` | Actualizar un estudiante |
| DELETE | `/estudiantes/:id` | Eliminar un estudiante |

**Body requerido para POST y PUT:**
```json
{
  "nombre": "Ana",
  "correo": "ana@correo.com",
  "edad": 21
}
```

### Utilidades

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Verificar que el servidor está activo |
| GET | `/logs` | Ver historial de todos los requests |

## Validaciones

**Estudiantes:**
- `nombre` — obligatorio, no puede estar vacío
- `correo` — obligatorio, debe tener formato válido (user@dominio.com)
- `edad` — obligatoria, debe ser número y mayor o igual a 18

## Ejemplos de uso

```bash
# Obtener estudiantes
curl http://localhost:3000/estudiantes

# Crear estudiante
curl -X POST http://localhost:3000/estudiantes \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Ana","correo":"ana@correo.com","edad":21}'
```

## Autor
Franky Almario
