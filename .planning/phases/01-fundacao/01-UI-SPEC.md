---
phase: 1
slug: fundacao-setup-fachada-e-entrada
status: approved
shadcn_initialized: false
preset: retro-16bit
created: 2026-07-21
---

# Phase 1 — UI Design Contract

> Contrato visual e de interação para a Fase 1: Fundação — Setup, Fachada e Entrada.

---

## Design System

| Propriedade | Valor |
|-------------|-------|
| Tool | None (Vanilla CSS + Tailwind CSS) |
| Preset | 16-Bit Retro / Pixel Art SNES Style |
| Component Library | None (Componentes customizados React 19 + Framer Motion) |
| Icon Library | Custom Pixel Art SVGs / Font Icons |
| Font | `Press Start 2P` / Pixel Art Monospace |

---

## Spacing Scale

Valores declarados (base em múltiplos de 4px / alinhados à grade de pixels):

| Token | Valor | Uso |
|-------|-------|-----|
| xs | 4px | Gaps internos de ícones e bordas |
| sm | 8px | Espaçamento compacto, paddings de botões menores |
| md | 16px | Padding padrão de caixas e cards pixel art |
| lg | 24px | Margens entre seções do HUD |
| xl | 32px | Gaps de layout principal |
| 2xl | 48px | Separação de grandes blocos na tela |
| 3xl | 64px | Espaçamento de tela cheia/margens |

---

## Typography

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Body | 12px / 14px | 400 | 1.6 |
| Label | 10px / 12px | 700 | 1.2 |
| Heading | 16px / 18px | 700 | 1.4 |
| Display | 24px / 32px | 700 | 1.2 |

*Nota: Todas as fontes utilizarão `-webkit-font-smoothing: none` para preservar contornos nítidos dos pixels.*

---

## Color

| Role | Valor (Hex/HSL) | Uso |
|------|-----------------|-----|
| Dominant (60%) | `#0D0D0D` / `#1A1A1A` | Fundo, overlay escuro, bordas pixel art |
| Secondary (30%) | `#1E1E24` / `#2D2B38` | Superfícies do HUD, caixas de texto retrô |
| Accent (10%) | `#C9A84C` (Dourado King) | Destaques de botão, bordas ativas, textos de ênfase |
| Destructive | `#C93B3B` | Ações de fechamento / estado inativo |

Accent reservado estritamente para: Botão "TOQUE PARA ENTRAR", borda ativa do HUD e realces de título.

---

## Copywriting Contract

| Elemento | Copy |
|----------|------|
| Primary CTA | TOQUE PARA ENTRAR |
| HUD Title | LAST KINGS BARBEARIA |
| HUD Audio Toggle | SOM: ON / SOM: OFF |
| HUD Screen Indicator | 1 TELA INICIAL / 2 ABRINDO A PORTA / 3 ENTRANDO |
| Door Transition Message | As portas se abrem... |
| Camera Transition Message | A câmera se aproxima... |

---

## Animações e Câmera (Framer Motion)

| Animação | Duração | Efeito / Easing |
|----------|---------|-----------------|
| `cameraZoom` | 1.2s | Scale 1.0 → 1.85 focalizado na porta principal |
| `doorOpen` | 0.8s | Slide lateral das duas metades da porta (X: -100% / +100%) |
| `fadeDark` | 0.6s | Opacidade 0 → 1 de um overlay preto `#000000` |
| `buttonPulse` | 1.5s (infinite) | Y translation (0px → -4px → 0px) com variação de brightness |

---

## Checker Sign-Off

- [x] Dimension 1 Copywriting: PASS
- [x] Dimension 2 Visuals: PASS
- [x] Dimension 3 Color: PASS
- [x] Dimension 4 Typography: PASS
- [x] Dimension 5 Spacing: PASS
- [x] Dimension 6 Registry Safety: PASS

**Approval:** Approved 2026-07-21
