const express = require("express");
const { logger, historial } = require("./middlewares/logger");
const estudiantesRoutes = require("./routes/estudiantes.routes");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.send("Servidor activo");
});

app.get("/logs", (req, res) => {
  res.json(historial);
});

app.use("/estudiantes", estudiantesRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
