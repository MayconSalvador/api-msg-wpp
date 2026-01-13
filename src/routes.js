const express = require('express');
const router = express.Router();
const whatsappController = require('./controllers/whatsappController');

// Rota de Health Check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Rota de envio de mensagem
router.post('/send-whatsapp', (req, res) => whatsappController.sendMessage(req, res));

module.exports = router;
