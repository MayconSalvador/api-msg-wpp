const axios = require('axios');

/**
 * Serviço para envio de mensagens via WhatsApp Business API (Provedor Genérico)
 */
class WhatsappService {
  constructor() {
    this.apiUrl = process.env.WHATSAPP_API_URL;
    this.apiToken = process.env.WHATSAPP_API_TOKEN;
  }

  /**
   * Envia uma mensagem de texto simples
   * @param {string} phone Número formatado (55...)
   * @param {string} message Conteúdo da mensagem
   * @returns {Promise<Object>} Resposta do provedor
   */
  async sendText(phone, message) {
    try {
      if (!this.apiUrl || !this.apiToken) {
        throw new Error('Configurações da API do WhatsApp não encontradas (.env)');
      }

      const payload = {
        phone: phone,
        message: message
      };

      const config = {
        headers: {
          'Authorization': `Bearer ${this.apiToken}`,
          'Content-Type': 'application/json'
        }
      };

      const response = await axios.post(`${this.apiUrl}/send`, payload, config);
      
      return {
        success: true,
        data: response.data
      };

    } catch (error) {
      console.error('Erro no envio para WhatsApp:', error.response?.data || error.message);
      
      // Retorna erro estruturado sem quebrar a aplicação
      return {
        success: false,
        error: error.response?.data || error.message
      };
    }
  }

  /**
   * (EXTRA) Envia um template (Exemplo de implementação futura)
   * @param {string} phone 
   * @param {string} templateName 
   * @param {Array} parameters 
   */
  async sendTemplate(phone, templateName, parameters = []) {
     // Implementação similar ao sendText, mas com payload de template
     // Isso depende muito do provedor específico
     console.log(`Simulando envio de template ${templateName} para ${phone}`);
     return { success: true, simulated: true };
  }
}

module.exports = new WhatsappService();
