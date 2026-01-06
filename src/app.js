// Importar Express
const express = require('express');

// Inicializar app
const app = express();

// Middleware para leer JSON
app.use(express.json());

// Usuarios en memoria
const users = [];

// Servicio de registro
app.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Datos obligatorios' });
  }

  const exists = users.find(u => u.username === username);
  if (exists) {
    return res.status(409).json({ message: 'Usuario ya existe' });
  }

  users.push({ username, password });
  res.json({ message: 'Usuario registrado correctamente' });
});

// Servicio de login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    res.json({ message: 'Autenticación satisfactoria' });
  } else {
    res.status(401).json({ message: 'Error en la autenticación' });
  }
});

// Levantar servidor
app.listen(3000, () => {
  console.log('Servidor ejecutándose en el puerto 3000');
});
