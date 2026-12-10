# IronTrainer — Aplicativo Mobile

Versão mobile do IronTrainer (Android/iOS), empacotada com **Capacitor** a partir do mesmo código React/TypeScript da plataforma.

## Funcionalidades

- Gerador de treino por IA, planos, biblioteca de exercícios e conquistas
- Sessão de treino com timer de descanso e registro de cargas e séries
- Assinatura premium com JWT validado offline
- Export/import de dados do aparelho

## Stack

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Supabase, Capacitor.

## Como rodar

```sh
npm install
npm run dev          # interface no navegador
npx cap sync         # sincroniza com o projeto nativo
npx cap open android # abre no Android Studio
```

> As variáveis de ambiente ficam no `.env` (use `.env.example` como modelo).


## Credenciais

Este pacote não inclui credenciais. Antes de buildar:

1. **Supabase**: substitua `https://SEU-PROJETO.supabase.co` e `SUA_CHAVE_SUPABASE_AQUI` em `src/lib/supabaseClient.ts`
2. **Groq (IA)**: crie o `.env` com a sua chave:

   ```env
   VITE_GROQ_KEY=sua_chave_groq_aqui
   ```

3. **Premium**: mantenha `SEU_PREMIUM_JWT_SECRET` em `src/services/PremiumService.ts` igual ao configurado no backend
