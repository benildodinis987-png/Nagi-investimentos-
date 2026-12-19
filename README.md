# NAGI INVESTIMENTOS | Reservas

Aplicação inicial responsiva para consulta de viagens, reservas e emissão de bilhetes digitais. Inclui estrutura PWA e configuração para Android via Capacitor.

## Funcionalidades do MVP
- Pesquisa por origem, destino e data.
- Criação de reserva com dados do passageiro e lugar.
- Bilhete imprimível com QR Code e estado de pagamento pendente.
- Painel administrativo inicial para publicar viagens e confirmar pagamentos manualmente.
- Schema SQL inicial para Supabase.

## Executar localmente
1. Instalar Node.js 20 ou superior.
2. Executar `npm install`.
3. Copiar `.env.example` para `.env` e preencher as credenciais Supabase.
4. Executar `npm run dev`.
5. Gerar produção com `npm run build`.

Sem Supabase configurado, a aplicação funciona em modo de demonstração. As reservas não são persistentes.

## Supabase
Executar `supabase/schema.sql` no SQL Editor e configurar:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Android
Instalar Capacitor, executar `npm run build`, depois `npx cap add android` e `npx cap sync android`.

## Segurança antes de produção
Este MVP não deve ser utilizado para venda real antes de implementar:
- Criação e consulta segura de reservas no servidor.
- Bloqueio atómico de assentos para evitar reservas duplicadas.
- Autorização por função (admin, agente, fiscal).
- Políticas RLS restritivas e validação server-side.
- Expiração de reservas e regras de cancelamento.
- Integração oficial M-Pesa/e-Mola via webhook.
- QR Code assinado e validação online no embarque.
- Política de privacidade e retenção de dados.

## Dados de demonstração
A rota Pemba–Nampula e o valor de 1.200 MT foram usados apenas como referência do recibo fornecido. Todos os preços, horários, rotas e regras devem ser confirmados pela NAGI INVESTIMENTOS antes da publicação.

**Estado:** protótipo/MVP em desenvolvimento. Não representa autorização comercial da empresa.
