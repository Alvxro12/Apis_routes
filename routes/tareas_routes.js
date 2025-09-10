const { Router } = require("express");
const db = require("../data/db");
const router = Router();

function parseId(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
    res.status(400).json({ error: "El parámetro :id debe ser un número entero" });
    return null;
    }
    return id;
}

// GET /
router.get("/", (req, res) => {
    res.json(db.getAll());
});

// GET /:id
router.get("/:id", (req, res) => {
    const id = parseId(req, res); if (id === null) return;
    const tarea = db.getById(id);
    if (!tarea) return res.status(404).json({ error: `No existe la tarea ${id}` });
    res.json(tarea);
});

// POST /
router.post("/", (req, res) => {
    const { titulo } = req.body || {};
    if (typeof titulo !== "string" || !titulo.trim()) {
    return res.status(400).json({ error: "El campo 'titulo' es requerido y no puede estar vacío" });
    }
    const dup = db.getAll().some(t => t.titulo.toLowerCase() === titulo.trim().toLowerCase());
    if (dup) return res.status(409).json({ error: "Ya existe una tarea con ese título" });

    const nueva = db.add(titulo.trim());
    res.status(201).json(nueva);
});

// PUT /:id
router.put("/:id", (req, res) => {
    const id = parseId(req, res); if (id === null) return;
    const { titulo, completada } = req.body || {};
    if (typeof titulo !== "string" || !titulo.trim())
    return res.status(400).json({ error: "El campo 'titulo' es requerido y no puede estar vacío" });
    if (typeof completada !== "boolean")
    return res.status(400).json({ error: "El campo 'completada' es requerido y debe ser boolean" });

    const exists = db.getById(id);
    if (!exists) return res.status(404).json({ error: `No existe la tarea ${id}` });

    const dup = db.getAll().some(t => t.id !== id && t.titulo.toLowerCase() === titulo.trim().toLowerCase());
    if (dup) return res.status(409).json({ error: "Ya existe una tarea con ese título" });

    const updated = db.update(id, { titulo: titulo.trim(), completada });
    res.json(updated);
});

// PATCH /:id
router.patch("/:id", (req, res) => {
    const id = parseId(req, res); if (id === null) return;

    const actual = db.getById(id);
    if (!actual) return res.status(404).json({ error: `No existe la tarea ${id}` });

    const data = {};
    if ("titulo" in (req.body || {})) {
    const { titulo } = req.body;
    if (typeof titulo !== "string" || !titulo.trim())
        return res.status(400).json({ error: "Si envías 'titulo', debe ser string no vacío" });
    const dup = db.getAll().some(t => t.id !== id && t.titulo.toLowerCase() === titulo.trim().toLowerCase());
    if (dup) return res.status(409).json({ error: "Ya existe una tarea con ese título" });
    data.titulo = titulo.trim();
    }
    if ("completada" in (req.body || {})) {
    const { completada } = req.body;
    if (typeof completada !== "boolean")
        return res.status(400).json({ error: "Si envías 'completada', debe ser boolean" });
    data.completada = completada;
    }

    const updated = db.update(id, data);
    res.json(updated);
});

// PATCH /:id/toggle
router.patch("/:id/toggle", (req, res) => {
    const id = parseId(req, res); if (id === null) return;
    const actual = db.getById(id);
    if (!actual) return res.status(404).json({ error: `No existe la tarea ${id}` });

    const updated = db.update(id, { completada: !actual.completada });
    res.json(updated);
});

// DELETE /:id
router.delete("/:id", (req, res) => {
    const id = parseId(req, res); if (id === null) return;
    const ok = db.remove(id);
    if (!ok) return res.status(404).json({ error: `No existe la tarea ${id}` });
    res.json({ mensaje: `Tarea ${id} eliminada` });
});

module.exports = router;
