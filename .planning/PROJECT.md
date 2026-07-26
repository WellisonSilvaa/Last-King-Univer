# Last Kings Experience

## What This Is

Um sistema de agendamento de barbearia com experiência gamificada no estilo pixel art 16 bits. O usuário não preenche formulários — ele **explora a barbearia como em um jogo RPG**, interagindo com objetos do cenário para realizar o agendamento. A experiência é inspirada em Chrono Trigger, Stardew Valley, Pokémon HG/SS, Eastward, Coffee Talk e jogos SNES.

**Não é um jogo.** É um sistema web com aparência de jogo. Toda navegação é React/Next.js.

---

## Core Value

> Transformar o agendamento numa experiência memorável que o cliente queira repetir — não por obrigação, mas por prazer.

---

## Context

- **Tipo:** Projeto greenfield — demo funcional
- **Cliente alvo:** Barbearia Last Kings
- **Usuários:** ~90% mobile (prioridade máxima)
- **Fase atual:** Demo/MVP com assets placeholder
- **Assets disponíveis:** Uma imagem da fachada da barbearia (pixel art)
- **Assets futuros:** Sprites internos e arte do interior serão criados posteriormente

---

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 15 (App Router) |
| UI | React 19 + TypeScript |
| Estilo | Tailwind CSS |
| Animações | Framer Motion |
| Backend (futuro) | Supabase |
| Deploy | Vercel (inferido) |

> **Nota:** O usuário mencionou "Next.js 16" no briefing, mas a versão estável atual é Next.js 15. Usar Next.js 15 com React 19.

---

## Personas

### Usuário Primário: "Cliente da Barbearia"
- 18–35 anos, mobile-first
- Acostumado com jogos mobile ou não-gamer curioso
- Quer agendar rápido mas aprecia a experiência diferenciada
- Reage positivamente à nostalgia e elementos de jogo

### Usuário Secundário: "Barbeiro/Admin"
- Precisa de painel administrativo (Fase 5)
- Não precisa de experiência gamificada

---

## Fluxo de Usuário

```
Tela Inicial (fachada da barbearia)
  → Botão "Toque para entrar"
    → Animação: zoom da câmera + porta abrindo + fade escuro
      → Cena interna (placeholder pixel art)
        → Usuário clica em objetos (cadeira, balcão, TV, sofá)
          → [Cadeira] → Modal: Escolha do Serviço
            → [Serviço selecionado] → Tela de Barbeiros
              → [Barbeiro selecionado] → Calendário customizado
                → [Data/hora escolhida] → Confirmação
                  → "+50 XP" + botão "Voltar para barbearia"
```

---

## Cenas (Scenes)

| Cena | Arquivo | Status |
|------|---------|--------|
| StreetScene | scenes/Street | MVP |
| DoorScene | scenes/Door | MVP |
| InteriorScene | scenes/Interior | MVP (placeholder) |
| ServiceScene | scenes/Services | MVP |
| BarberScene | scenes/Barber | MVP |
| CalendarScene | scenes/Calendar | MVP |
| ConfirmationScene | scenes/Confirmation | MVP |

---

## Componentes Principais

```
components/
├── PixelButton/     — Botão com estilo pixel art
├── PixelDialog/     — Modal/diálogo pixel art
├── Door/            — Porta com animação de abertura
├── Chair/           — Cadeira clicável no interior
├── Camera/          — Sistema de câmera/viewport
├── GameHUD/         — Logo + som ON/OFF + indicador de tela
├── Calendar/        — Calendário customizado retrô
├── BarberCard/      — Card de barbeiro pixel art
├── ServiceCard/     — Card de serviço pixel art
└── Loading/         — Tela de carregamento pixel art
```

---

## Animações (Framer Motion)

| Função | Descrição |
|--------|-----------|
| `cameraZoom()` | Zoom suave aproximando da fachada |
| `fade()` | Fade in/out entre cenas |
| `doorOpen()` | Animação da porta se abrindo |
| `dialogOpen()` | Modal pixel art abrindo |

---

## Efeitos de Som

- Som de clique (interações gerais)
- Som da porta (ao entrar)
- Som de confirmação (agendamento finalizado)
- Toggle ON/OFF no HUD

---

## Estilo Visual

- **Paleta:** Tons escuros com dourado (#C9A84C), preto (#0D0D0D), creme (#F5E6D0)
- **Fontes:** Pixel font para elementos de jogo, fonte serifada para conteúdo
- **Resolução pixel art:** Escalonamento 2x/3x para preservar estética retro
- **Sem elementos modernos:** Sem gradientes suaves, sombras modernas, bordas arredondadas excessivas

---

## Arquitetura de Pastas

```
last-kings-experience/
├── app/
│   ├── page.tsx           — Entrada principal
│   ├── layout.tsx         — Layout raiz
│   └── globals.css        — Estilos globais
├── assets/
│   ├── facade/            — Imagem da fachada
│   ├── interior/          — Arte interna (placeholder)
│   ├── sprites/           — Sprites de personagens
│   ├── ui/                — Elementos de UI pixel art
│   ├── icons/             — Ícones pixel art
│   └── audio/             — Arquivos de som
├── components/            — Componentes reutilizáveis
├── scenes/                — Cada etapa como cena independente
├── hooks/                 — Custom hooks React
├── lib/
│   ├── animations/        — Variantes Framer Motion
│   ├── audio/             — Sistema de áudio
│   ├── camera/            — Lógica de câmera
│   └── utils/             — Utilitários gerais
├── types/                 — TypeScript types/interfaces
├── public/                — Assets estáticos
└── styles/                — Módulos CSS adicionais
```

---

## Serviços Disponíveis (Demo)

- Corte Masculino
- Corte + Barba
- Barba
- Pigmentação
- Sobrancelha

---

## Barbeiros (Demo — sem fotos, usar cards pixel art)

- Nome + Especialidade + Estrelas (★★★★★) + Botão Selecionar

---

## HUD (Game UI)

- **Sem navbar tradicional**
- Logo "Last Kings" no canto superior esquerdo
- Botão Som ON/OFF no canto superior direito
- Indicador de tela atual (numerado, ex: "1 TELA INICIAL")

---

## Requirements

### Validated

**Fase 1 — Estrutura + Fachada + HUD + Animação da Porta:**
- [x] SETUP-01: Projeto Next.js 15 + React 19 + TypeScript + Tailwind CSS + Framer Motion inicializado
- [x] SETUP-02: Estrutura de pastas conforme arquitetura definida
- [x] SCENE-01: Cena de rua (StreetScene) com imagem da fachada da barbearia
- [x] HUD-01: GameHUD com logo, botão de som e indicador de tela
- [x] UI-01: Componente PixelButton funcional
- [x] ANIM-01: Botão "Toque para entrar" com hover pixel art
- [x] ANIM-02: Animação de entrada (cameraZoom → doorOpen → fade)
- [x] AUDIO-01: Sistema de áudio com toggle ON/OFF
*(Validated in Phase 01: fundacao)*

### Active

**Fase 2 — Cena Interna + Câmera:**
- [ ] SCENE-02: InteriorScene com placeholder pixel art (câmera fixa)
- [ ] CAM-01: Sistema de câmera com viewport fixo
- [ ] ASSET-01: Arte placeholder do interior gerada por IA
- [ ] SCENE-03: DoorScene com transição entre exterior e interior

**Fase 3 — Interação com Objetos:**
- [ ] INTER-01: Sistema de objetos clicáveis (cadeira, balcão, TV, sofá)
- [ ] INTER-02: Cadeira com funcionalidade de abrir fluxo de agendamento
- [ ] INTER-03: Outros objetos com feedback visual mas sem funcionalidade (v1)
- [ ] UI-02: Cursor customizado estilo jogo
- [ ] UI-03: Efeito hover pixel art nos objetos

**Fase 4 — Fluxo de Agendamento:**
- [ ] SERV-01: ServiceScene com modal pixel art de escolha de serviço
- [ ] BARB-01: BarberScene com cards pixel art de barbeiros
- [ ] CAL-01: CalendarScene com calendário customizado retrô
- [ ] CONF-01: ConfirmationScene com mensagem de confirmação e XP
- [ ] UI-04: PixelDialog component reutilizável
- [ ] UI-05: BarberCard component com estrelas e botão selecionar
- [ ] UI-06: ServiceCard component
- [ ] AUDIO-02: Sons de clique, porta e confirmação

**Fase 5 — Integração Supabase + Painel Admin:**
- [ ] DB-01: Schema Supabase (agendamentos, barbeiros, serviços, usuários)
- [ ] API-01: CRUD de agendamentos via Supabase
- [ ] ADMIN-01: Painel administrativo básico
- [ ] AUTH-01: Autenticação (barbeiros/admin)

**Fase 6 — Gamificação:**
- [ ] GAME-01: Sistema de XP real (persistido no Supabase)
- [ ] GAME-02: Sistema de conquistas
- [ ] GAME-03: Avatar de usuário
- [ ] GAME-04: Perfil do usuário
- [ ] GAME-05: Ranking
- [ ] GAME-06: Histórico de agendamentos
- [ ] GAME-07: Sistema de notificações

### Out of Scope (v1)

- Produtos/loja — complexidade desnecessária para demo
- Dashboard analítico — relevante apenas pós-Supabase
- Integração com pagamentos — fora do escopo atual
- App nativo (React Native) — web-first por enquanto

---

## Key Decisions

| Decisão | Racional | Resultado |
|---------|----------|-----------|
| Next.js 15 (não 16) | Versão 16 não existe ainda | — Usar 15 com React 19 |
| Sem library de jogos | Phaser/PixiJS são pesados demais | — Pure CSS + Framer Motion |
| Câmera fixa interior | Simplicidade para v1 | — Sem scroll/pan |
| Placeholders para interior | Arte interna não existe ainda | — IA gera placeholder |
| Mobile-first | 90% dos usuários são mobile | — Breakpoints mobile > desktop |
| Tailwind CSS | Stack solicitada pelo cliente | — Utility-first para consistência |

---

## Evolution

Este documento evolui a cada transição de fase e milestone.

**Após cada fase** (via `/gsd-transition`):
1. Requisitos invalidados? → Mover para Out of Scope com motivo
2. Requisitos validados? → Mover para Validated com referência da fase
3. Novos requisitos emergiram? → Adicionar em Active
4. Decisões a registrar? → Adicionar em Key Decisions
5. "What This Is" ainda preciso? → Atualizar se divergiu

**Após cada milestone** (via `/gsd-complete-milestone`):
1. Revisão completa de todas as seções
2. Verificação do Core Value — ainda é a prioridade certa?
3. Auditoria do Out of Scope — razões ainda válidas?
4. Atualizar Context com estado atual

---

*Last updated: 2026-07-26 após conclusão da Fase 01*
