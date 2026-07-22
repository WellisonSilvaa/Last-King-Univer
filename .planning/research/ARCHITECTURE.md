# Architecture Research — Last Kings Experience

## Contexto
Sistema web com estética de jogo pixel art. SEM game engine. React/Next.js puro.

---

## Padrão de Arquitetura: Scene Manager + FSM

### Estrutura Central

```
GameController (app/page.tsx)
  ↓ observa currentScene (Zustand)
  ↓
  [STREET] → StreetScene
  [DOOR]   → DoorScene
  [INTERIOR] → InteriorScene
  [SERVICE] → ServiceScene
  [BARBER]  → BarberScene
  [CALENDAR] → CalendarScene
  [CONFIRM]  → ConfirmationScene
```

### State Machine (Zustand)

```typescript
type Scene = 
  | 'STREET'
  | 'DOOR'
  | 'INTERIOR'
  | 'SERVICE'
  | 'BARBER'
  | 'CALENDAR'
  | 'CONFIRMATION'

interface GameStore {
  // Navegação
  currentScene: Scene
  setScene: (scene: Scene) => void
  
  // Agendamento
  selectedService: Service | null
  selectedBarber: Barber | null
  selectedDate: Date | null
  selectedTime: string | null
  
  // UI
  isSoundOn: boolean
  toggleSound: () => void
  
  // Gamificação
  xp: number
  addXP: (amount: number) => void
}
```

### Separação de Responsabilidades

```
lib/animations/     → Variantes Framer Motion (puras, sem UI)
lib/audio/          → AudioManager singleton
lib/camera/         → Lógica de viewport/câmera
hooks/              → useGameStore, useSound, useScene
scenes/             → Cada cena: layout + lógica de cena
components/         → UI reutilizável (PixelButton, PixelDialog, etc.)
types/              → Interfaces TypeScript
```

---

## Padrões de Renderização Pixel Art

### CSS Obrigatório
```css
/* Aplicar em todos os assets pixel art */
.pixel-art {
  image-rendering: pixelated;
  image-rendering: -moz-crisp-edges;
  image-rendering: crisp-edges;
}
```

### Escalonamento Integer (1x, 2x, 3x)
- Design na resolução nativa (ex: 320x180)
- Escalar por múltiplos inteiros no CSS
- Evitar escalonamentos fracionários (ex: 2.5x causa shimmer)

### Fontes Pixel Art
- Usar `font-family` com pixel fonts (ex: "Press Start 2P" do Google Fonts)
- Desativar anti-aliasing: `-webkit-font-smoothing: none`

---

## Estrutura de Componentes

### Hierarquia de Composição
```
GameHUD (global, sempre visível)
  └─ GameLogo
  └─ AudioButton
  └─ SceneIndicator

AnimatePresence (wrapper de transições de cena)
  └─ [CurrentScene]
       └─ PixelDialog (modal de agendamento)
            └─ ServiceCard[] / BarberCard[] / Calendar
```

### Convenção de Arquivos
```
components/PixelButton/
  ├── index.ts          → Re-export
  ├── PixelButton.tsx   → Componente
  └── PixelButton.types.ts → Types locais
```

---

## Considerações Mobile-First

- Viewport: `100dvh` (dynamic viewport height) para evitar problemas com barra de endereços mobile
- Touch events: `onTouchStart` + `onClick` nos objetos clicáveis
- Cursor customizado: Desabilitar no mobile (não faz sentido em touch)
- Scroll: Nenhum — câmera fixa no interior

---

## Ordem de Build (Dependências)

1. **Zustand store** (sem dependências)
2. **lib/animations** (sem dependências)
3. **lib/audio** (sem dependências)
4. **types/** (sem dependências)
5. **components/PixelButton, PixelDialog** (dependem de lib/animations)
6. **components/GameHUD** (depende de store)
7. **scenes/Street** (depende de components + animations)
8. **scenes/Door** (depende de scenes/Street)
9. **scenes/Interior** (depende de scenes/Door + store)
10. **scenes/Services → Barber → Calendar → Confirmation** (dependem em cascata)
11. **app/page.tsx** (orquestra tudo)

---

*Pesquisado em: 2026-07-21*
