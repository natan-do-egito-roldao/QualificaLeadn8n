const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

// Permite que o seu HTML envie dados para o servidor local sem bloqueios de segurança
app.use(cors());
// Configura o servidor para aceitar textos grandes no formato JSON
app.use(express.json({ limit: '50mb' }));

// URL do seu Webhook do n8n
const N8N_WEBHOOK_URL = 'https://essenciadigital.app.n8n.cloud/webhook/05143614-d57a-4479-80b5-2cc6918de85e';

app.post('/enviar-lead', async (req, res) => {
    const { conversa } = req.body;

    if (!conversa) {
        return res.status(400).json({ error: "O campo conversa está vazio." });
    }

    try {
        console.log("📥 Recebida conversa tratada do Front-end.");

        // Dispara o JSON perfeitamente formatado direto para o n8n
        await axios.post(N8N_WEBHOOK_URL, {
            conversa: conversa
        }, {
            headers: { 'Content-Type': 'application/json' }
        });

        console.log("📤 Dados encaminhados para o n8n com sucesso.");
        return res.status(200).json({ message: "Sucesso" });

    } catch (error) {
        console.error("❌ Erro ao enviar para o n8n:", error.message);
        return res.status(500).json({ error: "Falha ao enviar dados para o n8n." });
    }
});

// Inicia o servidor na porta 3000
app.listen(3000, () => {
    console.log("🚀 Servidor Back-end rodando em http://localhost:3000");
});