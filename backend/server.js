const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Rutas
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
