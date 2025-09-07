# Contab Full App

Este é um app web de contabilidade completo (Next.js + Prisma + CRUD).

Inclui:
- Dashboard com receitas/despesas
- CRUD de Clientes
- CRUD de Plano de Contas
- API integrada com Prisma
- Configuração para deploy automático na Vercel

## Rodar local
```bash
npm install
npx prisma db push
npm run dev
```

## Deploy na Vercel
1. Suba para um repositório GitHub.
2. Importe no painel da Vercel.
3. Configure variáveis:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `GITHUB_ID`
   - `GITHUB_SECRET`
4. Deploy será feito automaticamente.
