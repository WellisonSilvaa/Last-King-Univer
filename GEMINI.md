<!-- GSD:project-start source:PROJECT.md -->
## Project

**Last Kings Experience**

Um sistema de agendamento de barbearia com experiência gamificada no estilo pixel art 16 bits. O usuário não preenche formulários — ele **explora a barbearia como em um jogo RPG**, interagindo com objetos do cenário para realizar o agendamento. A experiência é inspirada em Chrono Trigger, Stardew Valley, Pokémon HG/SS, Eastward, Coffee Talk e jogos SNES.

**Não é um jogo.** É um sistema web com aparência de jogo. Toda navegação é React/Next.js.

---

**Core Value:** > Transformar o agendamento numa experiência memorável que o cliente queira repetir — não por obrigação, mas por prazer.

---
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Contexto
## Stack Recomendado 2025
### Core
| Tecnologia | Versão | Confiança | Justificativa |
|-----------|--------|-----------|---------------|
| Next.js | 15.x (App Router) | Alta | Hybrid rendering excelente para mobile-first; SSR para initial load rápido |
| React | 19.x | Alta | Actions API, useOptimistic para feedback imediato em interações de jogo |
| TypeScript | 5.x | Alta | Padrão da stack, indispensável para escalabilidade |
| Tailwind CSS | 3.x / 4.x | Alta | Utility-first, integra bem com Framer Motion |
| Framer Motion | 11.x | Alta | Padrão de mercado para React animations; suporte a AnimatePresence para saídas de cena |
### Gerenciamento de Estado
| Tecnologia | Confiança | Justificativa |
|-----------|-----------|---------------|
| Zustand | Alta | **Recomendado para game UI** — leve, sem re-renders desnecessários, ideal para estado de cena |
| React Context | Média | Adequado para dados simples (som ON/OFF, cena atual) |
| XState | Baixa (v1) | Excelente para FSM complexas, mas overhead desnecessário para demo |
### Renderização Pixel Art
| Tecnologia | Uso |
|-----------|-----|
| CSS `image-rendering: pixelated` | **Obrigatório** em todos os assets pixel art |
| `next/image` | Usar para otimização e prevenir CLS |
| DOM/CSS | Suficiente para este projeto (sem Canvas necessário) |
## O Que NÃO Usar
| Tecnologia | Motivo |
|-----------|--------|
| Phaser.js | Engine completa — pesada demais, desnecessária |
| PixiJS | Focada em Canvas/WebGL — over-engineering |
| Redux | Verboso demais para game state simples |
| XState v1 | Overhead para projeto demo |
| Canvas API | Não necessário — DOM + CSS suficiente para este visual |
## Notas Especiais
- **`"use client"`**: Todos os componentes com Framer Motion e interatividade devem ser client components
- **AnimatePresence**: Essencial para animações de saída das cenas (fade entre cenas)
- **React 19 - Refs como Props**: Não precisar de `forwardRef` simplifica componentes de câmera
- **Zustand**: Criar uma store central (`useGameStore`) com: `currentScene`, `selectedService`, `selectedBarber`, `selectedDate`, `isSoundOn`, `xp`
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
