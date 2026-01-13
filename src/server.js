require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
  🚀 Servidor rodando na porta ${PORT}
  -----------------------------------
  URL Base: http://localhost:${PORT}
  Endpoint: POST http://localhost:${PORT}/api/send-whatsapp
  `);
});
