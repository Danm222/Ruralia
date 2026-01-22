// Importar Express y la conexión a la BD
const express = require('express');
const db = require('./db');

// Inicializar app
const app = express();
app.use(express.json());

// Servicio de registro
app.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Datos obligatorios' });
  }

  try {
    const { rows } = await db.query('SELECT id FROM users WHERE username = $1', [username]);
    if (rows.length > 0) {
      return res.status(409).json({ message: 'Usuario ya existe' });
    }

    await db.query('INSERT INTO users (username, password) VALUES ($1, $2)', [username, password]);
    res.status(201).json({ message: 'Usuario registrado correctamente' });
  } catch (err) {
    console.error('Error en /register:', err.message || err);
    res.status(500).json({ message: 'Error interno' });
  }
});

// Servicio de login
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const { rows } = await db.query('SELECT id FROM users WHERE username = $1 AND password = $2', [username, password]);
    if (rows.length > 0) {
      res.json({ message: 'Autenticación satisfactoria' });
    } else {
      res.status(401).json({ message: 'Error en la autenticación' });
    }
  } catch (err) {
    console.error('Error en /login:', err.message || err);
    res.status(500).json({ message: 'Error interno' });
  }
});

// Levantar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
