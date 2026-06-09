# API de Productos

API REST para registrar y consultar productos, desarrollada con Node.js y Express.

## Requisitos

- Node.js
- npm

## Instalación

```bash
npm install
```

## Iniciar servidor

```bash
npm start
```

El servidor corre en `http://localhost:3000`

## Modelo de producto

```json
{
  "id": 1,
  "nombre": "Laptop Lenovo",
  "precio": 3500000,
  "stock": 10,
  "categoria": "Tecnologia",
  "marca": "Lenovo"
}
```

## Endpoints

### Registrar producto
```
POST /productos
```
Body (JSON):
```json
{
  "nombre": "Laptop Lenovo",
  "precio": 3500000,
  "stock": 10,
  "categoria": "Tecnologia",
  "marca": "Lenovo"
}
```

### Listar todos los productos
```
GET /productos
```

### Consultar producto por ID
```
GET /productos/:id
```

### Buscar por nombre
```
GET /productos/buscar?nombre=laptop
```

### Buscar por categoría
```
GET /productos/categoria/:categoria
```

## Validaciones

Los siguientes campos son obligatorios al registrar un producto:
- `nombre`
- `precio` (debe ser mayor a 0)
- `stock` (debe ser mayor o igual a 0)
- `categoria`
- `marca`

Si alguno falta o es inválido, la API responde:
```json
{
  "mensaje": "Datos inválidos"
}
```
