/**
 * Valida se o número de telefone é um móvel brasileiro válido para API.
 * Formato esperado: 55 + DDD + 9 dígitos (ex: 5511999999999)
 * Aceita também sem o 9 extra se for fixo, mas o requisito diz "celular" implicitamente ("WhatsApp").
 * Porém, a API do WhatsApp Business aceita fixos também.
 * Vamos focar em limpar e garantir o 55 e tamanho mínimo.
 * 
 * @param {string} phone 
 * @returns {string|null} Retorna o número limpo ou null se inválido
 */
const validatePhone = (phone) => {
  if (!phone) return null;

  // Remove tudo que não for número
  const cleanPhone = phone.replace(/\D/g, '');

  // Verifica se começa com 55
  if (!cleanPhone.startsWith('55')) {
    return null;
  }

  // Validação básica de tamanho:
  // 55 (2) + DDD (2) + Numero (8 ou 9) = 12 ou 13 dígitos
  if (cleanPhone.length < 12 || cleanPhone.length > 13) {
    return null;
  }

  return cleanPhone;
};

module.exports = {
  validatePhone
};
