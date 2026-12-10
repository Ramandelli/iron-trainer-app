# IronTrainer — Versão Web

Versão para navegador do IronTrainer: a landing page (`pages/Site.tsx`) fica na rota `/` e dá acesso à plataforma completa — planos, biblioteca de exercícios, conquistas e gerador de treino por IA.

## Funcionalidades

- Landing page de apresentação da plataforma com acesso ao app
- Gerador de treino por IA, planos, biblioteca de exercícios e conquistas
- Sessão de treino com timer de descanso e registro de cargas e séries
- Estatísticas de aderência e alerta de treinos perdidos

## Stack

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Supabase.

## Como rodar

```sh
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
```


## Credenciais

Este pacote não inclui credenciais. Substitua em `src/lib/supabaseClient.ts`:

- `https://SEU-PROJETO.supabase.co`
- `SUA_CHAVE_SUPABASE_AQUI`

Se o gerador de treino por IA for usado aqui, crie também o `.env` com `VITE_GROQ_KEY=sua_chave_aqui`.
