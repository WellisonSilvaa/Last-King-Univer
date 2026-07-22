# Pitfalls Research — Last Kings Experience

## Contexto
Armadilhas comuns em projetos pixel art web com React/Next.js.

---

## ⚠️ Armadilhas Críticas

### 1. Pixel Art Borrada (CRÍTICO)
**Sintoma:** Imagens pixel art ficam suaves/borradas ao escalar  
**Causa:** Browser usa anti-aliasing por padrão  
**Prevenção:**
```css
.pixel-art {
  image-rendering: pixelated;
  image-rendering: -moz-crisp-edges;
  image-rendering: crisp-edges;
}
```
**Quando aplicar:** Globalmente para todos os assets pixel art via Tailwind plugin ou classe CSS global  
**Fase:** Fase 1 — configurar antes de qualquer asset

---

### 2. Posicionamento Sub-Pixel (ALTO)
**Sintoma:** Shimmer/flickering em animações Framer Motion  
**Causa:** Coordenadas decimais (ex: `x: 10.5`) fazem o browser interpolar  
**Prevenção:**
- Usar `Math.round()` em qualquer cálculo de posição
- Em Framer Motion, preferir `transform` e `opacity` em vez de `top/left`
- Evitar `width/height` animados — usar `scale` em vez disso
**Fase:** Fase 1-2 — padrão desde o início

---

### 3. Esquecimento do `"use client"` (ALTO)
**Sintoma:** Erro de hidratação ou animação não funciona no Next.js  
**Causa:** Framer Motion e hooks de estado requerem client components  
**Prevenção:** Adicionar `"use client"` em TODOS os componentes que usam:
- `framer-motion`
- `useState`, `useEffect`, `useRef`
- `useGameStore` (Zustand)
- Event handlers (`onClick`, `onHover`)
**Fase:** Todas as fases — verificar em cada componente criado

---

### 4. Escalonamento Fracionário (MÉDIO)
**Sintoma:** Alguns pixels aparecem maiores que outros ("shimmer")  
**Causa:** Escalonamento por fator não-inteiro (ex: 2.5x)  
**Prevenção:**
- Escalar apenas por múltiplos inteiros (1x, 2x, 3x, 4x)
- Definir resolução base dos assets que scale bem em mobile
- Assets na resolução correta (ex: 320x180 para full-screen mobile)
**Fase:** Fase 1 — definir resolução base antes de criar assets

---

### 5. `AnimatePresence` Faltando (MÉDIO)
**Sintoma:** Cenas desaparecem sem animação de saída; fade-out não executa  
**Causa:** Framer Motion só executa `exit` animations dentro de `AnimatePresence`  
**Prevenção:**
```tsx
<AnimatePresence mode="wait">
  {currentScene === 'STREET' && <StreetScene key="street" />}
  {currentScene === 'INTERIOR' && <InteriorScene key="interior" />}
</AnimatePresence>
```
**Fase:** Fase 1 — configurar no GameController desde o início

---

### 6. Mobile 100vh vs 100dvh (MÉDIO)
**Sintoma:** Parte da tela fica oculta pela barra de endereços do browser mobile  
**Causa:** `100vh` não considera a barra de endereços em iOS/Android  
**Prevenção:**
```css
.game-container {
  height: 100dvh; /* dynamic viewport height */
}
```
**Fase:** Fase 1 — CSS global

---

### 7. Fonts Pixel Art com Anti-Aliasing (BAIXO)
**Sintoma:** Fonte pixel art aparece suavizada e perde o estilo retrô  
**Prevenção:**
```css
.pixel-font {
  -webkit-font-smoothing: none;
  -moz-osx-font-smoothing: unset;
  font-smooth: never;
}
```
**Fase:** Fase 1 — CSS global da fonte

---

### 8. Audio Autoplay Bloqueado (MÉDIO)
**Sintoma:** Som não toca na primeira interação (política de browsers)  
**Causa:** Browsers bloqueiam autoplay de áudio sem interação do usuário  
**Prevenção:**
- Iniciar o AudioManager apenas após o primeiro clique do usuário
- Mostrar botão de som como "OFF" inicialmente
- Criar AudioManager como singleton que ativa após gesture
**Fase:** Fase 1 (toggle de som) + Fase 4 (sons completos)

---

### 9. Performance com Muitas Animações (MÉDIO)
**Sintoma:** Lag em mobile durante transições de cena  
**Causa:** Animações usando propriedades que causam reflow (width, height, top, left)  
**Prevenção:**
- Apenas `transform` e `opacity` em animações
- `will-change: transform` em elementos animados pesados
- Testar em dispositivo real (não apenas emulador do Chrome)
**Fase:** Fase 2-4 — monitorar durante desenvolvimento

---

### 10. Estado de Agendamento Perdido Entre Cenas (BAIXO)
**Sintoma:** Usuário volta para cena anterior e perde seleção  
**Causa:** Estado local em vez de Zustand  
**Prevenção:** Toda seleção do fluxo de agendamento no Zustand store, não em useState local  
**Fase:** Fase 4 — padrão do store desde o início

---

## Checklist por Fase

### Fase 1
- [ ] `image-rendering: pixelated` global
- [ ] `100dvh` no container principal
- [ ] `-webkit-font-smoothing: none` nas pixel fonts
- [ ] `"use client"` em todos os componentes interativos
- [ ] `AnimatePresence` no GameController

### Fase 2
- [ ] Posicionamento integer-only nos objetos do interior
- [ ] Testar em iOS (Safari) e Android (Chrome)

### Fase 4
- [ ] AudioManager com lazy init (aguardar primeiro gesto)
- [ ] Estado no Zustand (não useState local)
- [ ] Testar fluxo completo em mobile real

---

*Pesquisado em: 2026-07-21*
