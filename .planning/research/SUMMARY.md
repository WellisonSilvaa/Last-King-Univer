# Research Summary — Last Kings Experience

## Visão Geral
Síntese da pesquisa técnica para o sistema de agendamento gamificado Last Kings Experience.

---

## Stack Recomendado

| Camada | Decisão | Confiança |
|--------|---------|-----------|
| Framework | Next.js 15 (App Router) | ✅ Alta |
| UI | React 19 + TypeScript | ✅ Alta |
| Estilo | Tailwind CSS 3/4 | ✅ Alta |
| Animações | Framer Motion 11 | ✅ Alta |
| Estado | **Zustand** (recomendado para game state) | ✅ Alta |
| Pixel Art | CSS `image-rendering: pixelated` | ✅ Alta |

---

## Padrões Confirmados

### Scene Manager Pattern
O padrão correto para este projeto é um **GameController** central que observa a cena atual (Zustand) e renderiza a cena apropriada, com `AnimatePresence` envolvendo as transições.

### Zustand para Estado Global
Zustand é o padrão de mercado para game state em React — leve, sem re-renders desnecessários. Criar uma `useGameStore` central com: currentScene, selectedService, selectedBarber, selectedDate, isSoundOn, xp.

### DOM + CSS (não Canvas)
Para este projeto, Canvas API é desnecessário. DOM + CSS + Framer Motion é suficiente e mais fácil de manter.

---

## Features v1 Confirmadas (Table Stakes)

### Experiência de Entrada
- ✅ Fachada pixel art com botão "Toque para entrar"
- ✅ Animação: zoom + porta abrindo + fade escuro
- ✅ Transição para interior placeholder

### Interior
- ✅ Câmera fixa (sem scroll)
- ✅ Objetos clicáveis com highlight (cadeira funcional)
- ✅ NPC/barbeiro com diálogo pixel art

### Fluxo de Agendamento
- ✅ Modal de serviços (pixel art)
- ✅ Cards de barbeiros (pixel art, sem fotos)
- ✅ Calendário customizado retrô
- ✅ Confirmação com +50 XP

### UI/UX
- ✅ GameHUD (logo + som + indicador)
- ✅ Cursor customizado (desktop only)
- ✅ Sons de feedback (click, porta, confirmação)
- ✅ Mobile-first (100dvh, touch events)

---

## Armadilhas Críticas a Evitar

| # | Armadilha | Prevenção |
|---|-----------|-----------|
| 1 | Pixel art borrada | `image-rendering: pixelated` global |
| 2 | Shimmer em animações | Apenas `transform` e `opacity` |
| 3 | Erro de hidratação Next.js | `"use client"` em componentes interativos |
| 4 | Exit animations não executam | `AnimatePresence` no GameController |
| 5 | Mobile com conteúdo cortado | `100dvh` (dynamic viewport) |
| 6 | Áudio bloqueado | AudioManager ativa após primeiro gesto |
| 7 | Estado perdido entre cenas | Zustand (não useState local) para fluxo |

---

## Ordem de Build Recomendada

```
1. Setup Next.js + deps + Zustand store
2. lib/animations + lib/audio (sem UI)
3. PixelButton + PixelDialog components
4. GameHUD + GameController
5. StreetScene + DoorScene (animações)
6. InteriorScene (placeholder)
7. ServiceScene → BarberScene → CalendarScene → ConfirmationScene
```

---

## Estimativa de Complexidade por Fase

| Fase | Complexidade | Risco Principal |
|------|-------------|-----------------|
| 1 — Setup + Fachada | Baixa | Configuração Tailwind + pixel art CSS |
| 2 — Interior + Câmera | Média | Placeholder convincente sem assets reais |
| 3 — Interação com objetos | Média | UX mobile para objetos clicáveis |
| 4 — Fluxo de agendamento | Média-Alta | Calendário customizado retrô |
| 5 — Supabase + Admin | Alta | Schema design + auth |
| 6 — Gamificação | Alta | Consistência do sistema de XP |

---

*Síntese criada em: 2026-07-21*
*Baseada em: STACK.md, FEATURES.md, ARCHITECTURE.md, PITFALLS.md*
