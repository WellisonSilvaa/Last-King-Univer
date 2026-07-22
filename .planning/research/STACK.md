# Stack Research — Last Kings Experience

## Contexto
Projeto: Sistema de agendamento gamificado estilo pixel art para barbearia
Stack solicitada: Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion

---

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

---

## O Que NÃO Usar

| Tecnologia | Motivo |
|-----------|--------|
| Phaser.js | Engine completa — pesada demais, desnecessária |
| PixiJS | Focada em Canvas/WebGL — over-engineering |
| Redux | Verboso demais para game state simples |
| XState v1 | Overhead para projeto demo |
| Canvas API | Não necessário — DOM + CSS suficiente para este visual |

---

## Notas Especiais

- **`"use client"`**: Todos os componentes com Framer Motion e interatividade devem ser client components
- **AnimatePresence**: Essencial para animações de saída das cenas (fade entre cenas)
- **React 19 - Refs como Props**: Não precisar de `forwardRef` simplifica componentes de câmera
- **Zustand**: Criar uma store central (`useGameStore`) com: `currentScene`, `selectedService`, `selectedBarber`, `selectedDate`, `isSoundOn`, `xp`

---

*Pesquisado em: 2026-07-21*
*Confiança geral: Alta*
