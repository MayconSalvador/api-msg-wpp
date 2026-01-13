# API de Envio de WhatsApp

Back-end simples e seguro para envio de mensagens de WhatsApp via API externa.

## 🚀 Como Rodar

### Pré-requisitos
- Node.js instalado (v14+)
- Conta em um provedor de API de WhatsApp (ex: Z-API, Twilio, etc)

### Instalação

1. Clone o repositório e entre na pasta:
   ```bash
   cd api-wpp
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   - Copie o arquivo `.env.example` para `.env`:
     ```bash
     cp .env.example .env
     # ou no Windows: copy .env.example .env
     ```
   - Edite o arquivo `.env` com suas credenciais reais.

4. Inicie o servidor:
   ```bash
   npm start
   ```

## 📡 Endpoints

### Enviar Mensagem
`POST /api/send-whatsapp`

**Body:**
```json
{
  "phone": "5511999999999",
  "message": "Olá, teste de envio!"
}
```

**Retorno Sucesso (200):**
```json
{
  "success": true,
  "providerResponse": { ... }
}
```

**Retorno Erro (400/502):**
```json
{
  "success": false,
  "error": "Descrição do erro"
}
```

## 🛠️ Tecnologias
- Node.js
- Express
- Axios
- Dotenv
