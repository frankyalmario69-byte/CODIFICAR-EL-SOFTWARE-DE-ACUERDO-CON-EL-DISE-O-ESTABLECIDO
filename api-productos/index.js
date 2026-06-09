const express = require("express");
const app = express();

app.use(express.json());

let productos = [];
let nextId = 1;

// POST /productos - Registrar producto
app.post("/productos", (req, res) => {
  const { nombre, precio, stock, categoria, marca } = req.body;

  if (
    !nombre ||
    !precio ||
    !categoria ||
    !marca ||
    precio <= 0 ||
    stock === undefined ||
    stock < 0
  ) {
    return res.status(400).json({ mensaje: "Datos inválidos" });
  }

  const producto = {
    id: nextId++,
    nombre,
    precio,
    stock,
    categoria,
    marca,
  };

  productos.push(producto);
  res.status(201).json(producto);
});

// GET /productos - Listar todos los productos
app.get("/productos", (req, res) => {
  res.json(productos);
});

// GET /productos/buscar?nombre=laptop - Buscar por nombre
app.get("/productos/buscar", (req, res) => {
  const { nombre } = req.query;

  if (!nombre) {
    return res.status(400).json({ mensaje: "Datos inválidos" });
  }

  const resultado = productos.filter((p) =>
    p.nombre.toLowerCase().includes(nombre.toLowerCase())
  );

  res.json(resultado);
});

// GET /productos/categoria/:categoria - Buscar por categoría
app.get("/productos/categoria/:categoria", (req, res) => {
  const { categoria } = req.params;

  const resultado = productos.filter(
    (p) => p.categoria.toLowerCase() === categoria.toLowerCase()
  );

  res.json(resultado);
});

// GET /productos/:id - Consultar producto por ID
app.get("/productos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const producto = productos.find((p) => p.id === id);

  if (!producto) {
    return res.status(404).json({ mensaje: "Producto no encontrado" });
  }

  res.json(producto);
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
