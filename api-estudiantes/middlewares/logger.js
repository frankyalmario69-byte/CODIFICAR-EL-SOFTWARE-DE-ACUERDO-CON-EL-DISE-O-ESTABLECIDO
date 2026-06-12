const historial = [];

function logger(req, res, next) {
  const fecha = new Date().toLocaleString("es-CO", {
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit",
  });
  const registro = `${req.method} - ${req.url} - ${fecha}`;
  console.log(registro);
  historial.push(registro);
  next();
}

module.exports = { logger, historial };

