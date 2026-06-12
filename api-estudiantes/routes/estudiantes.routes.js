const express = require("express");
const router = express.Router();
const { validarNombre, validarCorreo, validarEdad } = require("../middlewares/validaciones");

let estudiantes = [
  { id: 1, nombre: "Juan Perez", correo: "juan@correo.com", edad: 20 },
  { id: 2, nombre: "Maria Lopez", correo: "maria@correo.com", edad: 22 },
];
let siguienteId = 3;

router.get("/", (req, res) => {
  res.json(estudiantes);
});

router.post("/", validarNombre, validarCorreo, validarEdad, (req, res) => {
  const { nombre, correo, edad } = req.body;
  const nuevo = { id: siguienteId++, nombre, correo, edad };
  estudiantes.push(nuevo);
  res.status(201).json({ mensaje: "Estudiante creado", estudiante: nuevo });
});

router.put("/:id", validarNombre, validarCorreo, validarEdad, (req, res) => {
  const id = Number(req.params.id);
  const estudiante = estudiantes.find((e) => e.id === id);
  if (!estudiante) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }
  const { nombre, correo, edad } = req.body;
  estudiante.nombre = nombre;
  estudiante.correo = correo;
  estudiante.edad = edad;
  res.json({ mensaje: "Estudiante actualizado", estudiante });
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const existe = estudiantes.some((e) => e.id === id);
  if (!existe) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }
  estudiantes = estudiantes.filter((e) => e.id !== id);
  res.json({ mensaje: "Estudiante eliminado" });
});

module.exports = router;
