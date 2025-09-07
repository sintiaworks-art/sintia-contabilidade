# Contab App com CRUD e Deploy Vercel

Este pacote inclui:
- CRUD de **Clientes** e **Plano de Contas**
- Dashboard inicial (Receitas/Despesas)
- API simples em memória (para prototipar)
- Configuração `.vercel/project.json` para deploy rápido

## Como rodar localmente
```bash
npm install
npx prisma db push
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Deploy na Vercel
1. Crie um repositório no GitHub e envie este código.
2. Acesse [https://vercel.com/import](https://vercel.com/import) e conecte ao repo.
3. Configure variáveis no painel da Vercel:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `GITHUB_ID`
   - `GITHUB_SECRET`
4. Deploy sai automático ao dar push no GitHub.

Depois do deploy, seu app ficará disponível em `https://SEUAPP.vercel.app`.
