let tareas = [
    { id: 1, titulo: "Estudiar Express", completada: false },
    { id: 2, titulo: "Avanzar en UniSport", completada: true }
];

// Calcula el siguiente id al iniciar
let nextId = tareas.length ? Math.max(...tareas.map(t => t.id)) + 1 : 1;

// (Opcional) helpers mínimos
function getAll() {
    return tareas;
}
function getById(id) {
    return tareas.find(t => t.id === id) || null;
}
function add(titulo) {
    const nueva = { id: nextId++, titulo, completada: false };
    tareas.push(nueva);
    return nueva;
}
function update(id, data) {
    const idx = tareas.findIndex(t => t.id === id);
    if (idx === -1) return null;
  tareas[idx] = { ...tareas[idx], ...data, id }; // fuerza id
    return tareas[idx];
}
function remove(id) {
    const exists = tareas.some(t => t.id === id);
    tareas = tareas.filter(t => t.id !== id);
    return exists;
}

module.exports = {
    tareasRef: () => tareas, 
    getAll, getById, add, update, remove
};
