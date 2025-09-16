const express = require('express');
const router = express.Router();

// Usuarios
router.get('/users', (req, res) => {
  res.json({ message: "Listar usuarios" });
});


module.exports = router;
