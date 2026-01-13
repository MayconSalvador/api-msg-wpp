const whatsappService = require('../services/whatsappService');
const { validatePhone } = require('../utils/validators');

class WhatsappController {
  
  async sendMessage(req, res) {
    try {
      const { phone, message } = req.body;

      // 1. Validação de inputs
      if (!phone || !message) {
        return res.status(400).json({
          success: false,
          error: 'Telefone e mensagem são obrigatórios'
        });
      }

      // 2. Validação e limpeza do telefone
      const cleanPhone = validatePhone(phone);
      if (!cleanPhone) {
        return res.status(400).json({
          success: false,
          error: 'Número de telefone inválido. Certifique-se de usar o formato brasileiro com DDD (ex: 5511999999999)'
        });
      }

      // 3. Envio via Serviço
      const result = await whatsappService.sendText(cleanPhone, message);

      if (result.success) {
        return res.status(200).json({
          success: true,
          providerResponse: result.data
        });
      } else {
        // Erro do provedor ou de configuração
        return res.status(502).json({ // 502 Bad Gateway é apropriado para erro de upstream
          success: false,
          error: 'Falha ao enviar mensagem via provedor',
          details: result.error
        });
      }

    } catch (error) {
      console.error('Erro interno no controller:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }
}

module.exports = new WhatsappController();
