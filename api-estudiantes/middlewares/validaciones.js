function validarNombre(req, res, next) {
  const { nombre } = req.body;
  if (!nombre || nombre.trim() === "") {
    return res.status(400).json({ mensaje: "El nombre es obligatorio" });
  }
  next();
}

function validarCorreo(req, res, next) {
  const { correo } = req.body;
  if (!correo || correo.trim() === "") {
    return res.status(400).json({ mensaje: "El correo es obligatorio" });
  }
  const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formato.test(correo)) {
    return res.status(400).json({ mensaje: "El correo no tiene un formato valido" });
  }
  next();
}

function validarEdad(req, res, next) {
  const { edad } = req.body;
  if (edad === undefined || edad === null) {
    return res.status(400).json({ mensaje: "La edad es obligatoria" });
  }
  if (typeof edad !== "number" || isNaN(edad)) {
    return res.status(400).json({ mensaje: "La edad debe ser un numero" });
  }
  if (edad < 18) {
    return res.status(400).json({ mensaje: "El estudiante debe ser mayor de edad (18+)" });
  }
  next();
}

module.exports = { validarNombre, validarCorreo, validarEdad };
