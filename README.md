# IronTrainer — Plataforma de Treino

Plataforma completa de treino com planos, biblioteca de exercícios, conquistas e **gerador de treino por IA** — React/TypeScript com backend no Supabase.

Este repositório é dividido em **dois pacotes independentes**:

| Pasta | Projeto | Descrição |
| --- | --- | --- |
| [`IRON-TRAINER-APP/`](IRON-TRAINER-APP/) | Aplicativo mobile | Versão Android/iOS empacotada com Capacitor |
| [`IRON-TRAINER-SITE/`](IRON-TRAINER-SITE/) | Versão web | Landing page e plataforma completa para navegador |

Cada pasta tem o seu próprio `README.md` com instalação, stack e a seção de **credenciais** — o repositório não inclui nenhuma chave: quem clonar gera as suas (Supabase, Groq/IA e segredo JWT).

## Funcionalidades

- **Gerador de treino por IA** apoiado em regras de periodização e volume por grupo muscular
- **Assinatura premium com JWT validado offline**: token HS256, janela de refresh e grace period
- **Sessão de treino** com timer de descanso, registro de cargas e séries e detecção de platô
- **Biblioteca de exercícios, conquistas e estatísticas** de aderência, com alerta de treinos perdidos
- **Export/import de dados** do aparelho

## Stack

| Camada | Tecnologias |
| --- | --- |
| Front-end | React, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Mobile | Capacitor (Android e iOS) — só em `IRON-TRAINER-APP/` |
| Backend | Supabase (banco, autenticação e Realtime) |
| Segurança | JWT assinado com HS256 (biblioteca `jose`) |
| IA | Gerador de treino (chave Groq em `.env`) |
