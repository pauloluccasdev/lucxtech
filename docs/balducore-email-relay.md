# Relay de e-mail do BalduCore

Rota adicionada: `POST /api/email/balducore`. Implementação preparada para revisão, sem envio externo realizado nesta entrega. Reutiliza o SMTP existente da Lucx Tech; a rota Liora permanece inalterada.

## Contrato

Autenticação: `Authorization: Bearer <BALDUCORE_EMAIL_RELAY_SECRET>`; segredo dedicado de 32 a 512 caracteres ASCII imprimíveis, distinto de LIORA_EMAIL_RELAY_SECRET. HTTPS entre aplicações. Content-Type application/json.

```json
{
  "to": ["aluno@example.test"],
  "subject": "Convite de acompanhamento",
  "text": "Conteúdo do convite",
  "html": "<p>Conteúdo do convite</p>"
}
```

Exatamente um destinatário por requisição: convites não expõem outros alunos. Pelo menos text ou html não vazio. Assunto até 180 caracteres, texto até 20.000, HTML até 60.000; corpo total até 90.000 bytes, medidos também durante leitura do stream. Campos adicionais e caracteres de controle em cabeçalhos são recusados. Não aceitar remetente ou Reply-To do cliente.

Resposta 200 com `{ "ok": true }` indica aceitação SMTP confirmada para o destinatário, não entrega na caixa postal. Erros 400/401/413/415/503 recusam a operação antes do envio; 502 indica falha ou resultado não confirmado. Uma resposta perdida pode ocorrer depois da aceitação: não repetir automaticamente sem reconciliação/decisão da aplicação. Esta rota não implementa idempotência externa ou rastreamento de entrega.

## Configuração

No ambiente da Lucx Tech:

- Reutilizar SMTP_HOST, SMTP_PORT, SMTP_USER e SMTP_PASSWORD já empregados pelo relay existente. Não copiar esses segredos para o BalduCore.
- BALDUCORE_EMAIL_RELAY_SECRET: segredo próprio; configurar como variável privada na hospedagem.
- BALDUCORE_EMAIL_REPLY_TO: opcional, endereço controlado pelo servidor.
- Remetente fixo: nome BalduCore via Lucx Tech e endereço SMTP_USER.

Portas SMTP permitidas: 465 com TLS imediato ou 587 com STARTTLS obrigatório. Timeouts limitados; logs/debug SMTP desabilitados; erros não ecoam detalhes do provedor. Acesso a arquivos e URLs pelo Nodemailer desabilitado.

No BalduCore: EMAIL_RELAY_URL aponta para a rota dedicada, EMAIL_RELAY_SECRET tem o mesmo valor do segredo do servidor e EMAIL_PROVIDER permanece disabled até publicar/configurar e revisar a ativação. URL e segredo ficam somente no backend. Não usar `/api/email/liora` nem o segredo do Liora.

Os segredos SMTP não estavam disponíveis no clone local inspecionado. A consulta aos metadados da Vercel não pôde confirmar o ambiente hospedado porque a conexão exige reautenticação. Isso não comprova ausência de configuração em produção. Não houve pull de segredos, deploy, mudança de variáveis remotas ou envio de e-mail.

## Validação e publicação

Usar Node 24 para `npm run test:email` (TypeScript nativo apenas nos testes), `npm exec tsc -- --noEmit` e `npm run build`. Os testes injetam transporte controlado sem conectar SMTP, cobrindo autenticação, limites reais de bytes, formato, destinatário único, remetente fixo, configuração e sanitização de erros.

Após revisão do PR: configurar o segredo dedicado no ambiente hospedado e no backend, publicar a rota e validar com destinatário de teste autorizado antes de habilitar convites reais. A criação do relay não ativa automaticamente os fluxos de convite, recuperação ou Garmin no BalduCore.
