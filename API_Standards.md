# API Standards

## Proyecto:
Sistema Académico Universitario

---

# 1. Estructura de Endpoints

Todos los endpoints deben comenzar con:

```text
/api
```

## Endpoints oficiales

```text
/api/auth
/api/users
/api/careers
/api/subjects
/api/enrollments
/api/prerequisites
/api/reports
```

## Reglas

- usar plural siempre
- no usar verbos en URLs
- usar métodos HTTP para acciones

## Ejemplos correctos

```text
POST /api/auth/login
GET /api/users
POST /api/enrollments
```

## Ejemplos incorrectos

```text
POST /api/loginUser
GET /api/getUsers
POST /api/createEnrollment
```

---

# 2. Formato de Respuestas

## Respuesta exitosa

```json
{
  "success": true,
  "message": "Operación realizada correctamente",
  "data": {}
}
```

## Respuesta con datos

```json
{
  "success": true,
  "message": "Lista de usuarios",
  "data": []
}
```

## Reglas

Todas las respuestas deben incluir:

- success
- message
- data

---

# 3. Manejo de Errores

## Estructura estándar

```json
{
  "success": false,
  "message": "Descripción del error",
  "errorCode": "ERROR_CODE"
}
```

## Ejemplos

### 401 Unauthorized

```json
{
  "success": false,
  "message": "No autorizado",
  "errorCode": "AUTH_REQUIRED"
}
```

### 403 Forbidden

```json
{
  "success": false,
  "message": "Acceso denegado",
  "errorCode": "FORBIDDEN"
}
```

### 404 Not Found

```json
{
  "success": false,
  "message": "Recurso no encontrado",
  "errorCode": "NOT_FOUND"
}
```

### 500 Internal Server Error

```json
{
  "success": false,
  "message": "Error interno del servidor",
  "errorCode": "SERVER_ERROR"
}
```

---

# 4. Naming Conventions

## Variables

Usar camelCase.

Ejemplo:

```js
const studentData
```

---

## Funciones

Usar camelCase.

Ejemplo:

```js
createEnrollment
```

---

## Archivos

Usar lowercase + dot notation.

Ejemplo:

```text
auth.controller.js
users.routes.js
```

---

## Endpoints

Usar lowercase o kebab-case.

Ejemplo:

```text
/api/academic-periods
```

---

# Regla General

Todo el backend debe seguir:

- misma estructura de respuestas
- mismos errores
- mismos patrones de rutas
- mismas convenciones

No deben existir excepciones.

