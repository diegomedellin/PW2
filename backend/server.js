const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

/**
 * ================================
 *       AUTENTICACIÓN
 * ================================
 */
app.post("/api/auth/register", (req, res) => {
  res.json({ message: "Registrar usuario", body: req.body });
});

app.post("/api/auth/login", (req, res) => {
  res.json({ message: "Login usuario", body: req.body });
});

/**
 * ================================
 *            USUARIOS
 * ================================
 */
app.get("/api/usuarios/:id", (req, res) => {
  res.json({ message: "Perfil público del usuario", id: req.params.id });
});

app.put("/api/usuarios/:id", (req, res) => {
  res.json({ message: "Actualizar perfil de usuario", id: req.params.id, body: req.body });
});

/**
 * ================================
 *           RECORRIDOS
 * ================================
 */
app.get("/api/recorridos", (req, res) => {
  res.json({ message: "Listar recorridos con filtros", query: req.query });
});

app.get("/api/recorridos/:id", (req, res) => {
  res.json({ message: "Detalle de recorrido", id: req.params.id });
});

app.post("/api/recorridos", (req, res) => {
  res.json({ message: "Crear recorrido", body: req.body });
});

app.put("/api/recorridos/:id", (req, res) => {
  res.json({ message: "Actualizar recorrido", id: req.params.id, body: req.body });
});

app.delete("/api/recorridos/:id", (req, res) => {
  res.json({ message: "Eliminar recorrido", id: req.params.id });
});

/**
 * ================================
 *           ACTIVIDADES
 * ================================
 */
app.get("/api/actividades", (req, res) => {
  res.json({ message: "Listar actividades culturales" });
});

app.get("/api/actividades/:id", (req, res) => {
  res.json({ message: "Detalle de actividad", id: req.params.id });
});

app.post("/api/actividades", (req, res) => {
  res.json({ message: "Crear actividad", body: req.body });
});

app.put("/api/actividades/:id", (req, res) => {
  res.json({ message: "Actualizar actividad", id: req.params.id, body: req.body });
});

app.delete("/api/actividades/:id", (req, res) => {
  res.json({ message: "Eliminar actividad", id: req.params.id });
});

/**
 * ================================
 *             EVENTOS
 * ================================
 */
app.get("/api/eventos", (req, res) => {
  res.json({ message: "Listar eventos" });
});

app.get("/api/eventos/:id", (req, res) => {
  res.json({ message: "Detalle de evento", id: req.params.id });
});

app.post("/api/eventos", (req, res) => {
  res.json({ message: "Crear evento", body: req.body });
});

app.put("/api/eventos/:id", (req, res) => {
  res.json({ message: "Actualizar evento", id: req.params.id, body: req.body });
});

app.delete("/api/eventos/:id", (req, res) => {
  res.json({ message: "Eliminar evento", id: req.params.id });
});

/**
 * ================================
 *             RESERVAS
 * ================================
 */
app.post("/api/reservas", (req, res) => {
  res.json({ message: "Crear reserva", body: req.body });
});

app.get("/api/reservas", (req, res) => {
  res.json({ message: "Listar reservas del usuario", query: req.query });
});

app.put("/api/reservas/:id", (req, res) => {
  res.json({ message: "Actualizar estado de la reserva", id: req.params.id, body: req.body });
});

/**
 * ================================
 *             RESEÑAS
 * ================================
 */
app.post("/api/reseñas", (req, res) => {
  res.json({ message: "Crear reseña", body: req.body });
});

app.get("/api/reseñas", (req, res) => {
  res.json({ message: "Listar reseñas por referencia", query: req.query });
});

/**
 * ================================
 *         RECOMENDACIONES
 * ================================
 */
app.get("/api/recomendaciones/:usuario_id", (req, res) => {
  res.json({ message: "Obtener recomendaciones", usuario: req.params.usuario_id });
});

/**
 * ================================
 *           SERVIDOR
 * ================================
 */
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
