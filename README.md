# Homenagem Coletiva Express

Produto digital que permite criar homenagens coletivas personalizadas para datas especiais.
A família inteira contribui com mensagens, fotos e áudios. Você entrega uma página com QR Code.

---

## Requisitos

- Node.js 18+
- npm 9+
- Conta no [Supabase](https://supabase.com) (opcional no modo desenvolvimento)

---

## Instalação

```bash
cd homenagem-coletiva
npm install
cp .env.example .env.local
```

Edite o `.env.local` com suas variáveis (veja abaixo).

---

## Variáveis de ambiente

| Variável | Obrigatório | Descrição |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Produção | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Produção | Chave pública do Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Produção | Chave service role (backend) |
| `NEXT_PUBLIC_APP_URL` | Sim | URL base da aplicação |
| `ADMIN_PASSWORD` | Sim | Senha do painel admin |
| `MERCADO_PAGO_ACCESS_TOKEN` | Opcional | Credencial MP (sem ela, usa modo simulado) |
| `NEXT_PUBLIC_PAYMENT_MODE` | Opcional | `production` para ativar MP |
| `SESSION_SECRET` | Produção | String aleatória para cookies |

Sem Supabase configurado, o sistema usa armazenamento em memória (reinicia a cada deploy).

---

## Rodar localmente

```bash
npm run dev
```

Acesse: http://localhost:3000

---

## Configurar banco de dados (Supabase)

1. Crie um projeto em supabase.com
2. Vá em SQL Editor e execute o arquivo `supabase/schema.sql`
3. Vá em Storage e crie os buckets:
   - `contribution-photos` (público)
   - `contribution-audios` (público)
   - `contribution-videos` (público)
4. Configure as variáveis de ambiente com as chaves do projeto

---

## Testar o fluxo completo

### Fluxo do comprador
1. Acesse `/` — landing page
2. Clique em Criar minha homenagem
3. Preencha o formulário em `/criar`
4. Simule o pagamento em `/checkout/[orderId]`
5. Clique em Já paguei
6. Você cai em `/obrigado/[orderId]` com o link secreto

### Fluxo da família
1. Acesse o link secreto `/convite/[token]`
2. Preencha nome, mensagem e (opcional) foto
3. Envie a contribuição

### Fluxo admin
1. Acesse `/admin/login`
2. Senha padrão: `admin123` (altere em `ADMIN_PASSWORD`)
3. Veja pedidos em `/admin/pedidos`
4. Abra um pedido, preencha título, intro e mensagem final
5. Clique em Publicar homenagem
6. A página final fica disponível em `/homenagem/[slug]`

---

## Planos e preços

| Plano | Preço | Mensagens | Fotos | Áudio/Vídeo |
|---|---|---|---|---|
| Básico | R$ 39,90 | Até 5 | x | x |
| Família | R$ 69,90 | Até 15 | ok | x |
| Premium | R$ 97,00 | Ilimitadas | ok | ok |
| Urgente (+24h) | +R$ 30,00 | — | — | — |

Altere os valores em `types/index.ts` na constante `PLANS`.

---

## Limitações do MVP

- Pagamento Mercado Pago preparado mas não ativado (use modo Pix manual)
- Upload de áudio e vídeo preparado no backend mas apenas foto no formulário
- Sem notificação automática ao admin quando pedido chega
- Armazenamento em memória reinicia sem Supabase configurado

## Próximos passos recomendados

1. Configurar Supabase e rodar o schema
2. Ativar Mercado Pago com as credenciais reais
3. Adicionar upload de áudio e vídeo no formulário de contribuição
4. Notificação automática ao admin via WhatsApp/email
5. Envio automático do link final ao cliente quando publicado
6. Domínio personalizado + SSL

---

## Dev server (original)

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
