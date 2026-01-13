const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();

// Middlewares
app.use(cors()); // Permite requisições de outros domínios (Front-end)
app.use(express.json()); // Parse de JSON no body

// Rotas
app.use('/api', routes); // Prefixo /api para organização

// Middleware de erro global (opcional, mas boa prática)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Algo deu errado!' });
});

module.exports = app;
