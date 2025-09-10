const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const tareasRouter = require("./routes/tareas_routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

app.use("/api/tareas", tareasRouter);

// 404: ruta no encontrada
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

// Manejo centralizado de errores
app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({ error: err.message || "Error interno del servidor" });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});