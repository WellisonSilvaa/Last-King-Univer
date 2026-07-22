# Requirements — Last Kings Experience

## v1 Requirements

### SETUP — Infraestrutura e Configuração

- [ ] **SETUP-01**: Projeto Next.js 15 (App Router) + React 19 + TypeScript criado e funcionando
- [ ] **SETUP-02**: Tailwind CSS + Framer Motion + Zustand instalados e configurados
- [ ] **SETUP-03**: Estrutura de pastas conforme arquitetura definida (app/, components/, scenes/, hooks/, lib/, types/, assets/)
- [ ] **SETUP-04**: CSS global com `image-rendering: pixelated`, `100dvh`, pixel font (Press Start 2P) e desativação de anti-aliasing
- [ ] **SETUP-05**: Zustand store central (`useGameStore`) com: currentScene, selectedService, selectedBarber, selectedDate, selectedTime, isSoundOn, xp

### SCENE — Gestão de Cenas

- [ ] **SCENE-01**: GameController em app/page.tsx que renderiza a cena correta baseado no Zustand state
- [ ] **SCENE-02**: AnimatePresence configurado no GameController para transições de entrada/saída das cenas
- [ ] **SCENE-03**: StreetScene — exibe imagem da fachada da barbearia com botão "Toque para entrar"
- [ ] **SCENE-04**: DoorScene — animação de câmera zoom + porta abrindo + fade escuro ao entrar
- [ ] **SCENE-05**: InteriorScene — cenário interno placeholder com objetos clicáveis (câmera fixa)
- [ ] **SCENE-06**: ServiceScene — modal pixel art com lista de serviços para escolha
- [ ] **SCENE-07**: BarberScene — cards pixel art dos barbeiros disponíveis para seleção
- [ ] **SCENE-08**: CalendarScene — calendário customizado retrô para escolha de data e horário
- [ ] **SCENE-09**: ConfirmationScene — tela de confirmação do agendamento com +50 XP e botão de retorno

### UI — Componentes de Interface

- [ ] **UI-01**: `PixelButton` — botão reutilizável com estilo pixel art, hover e click animados
- [ ] **UI-02**: `PixelDialog` — modal/diálogo pixel art reutilizável com animação de abertura
- [ ] **UI-03**: `GameHUD` — HUD global com Logo Last Kings, botão de som ON/OFF e indicador de cena atual
- [ ] **UI-04**: `GameLogo` — logo "Last Kings / Barbearia" estilizado pixel art
- [ ] **UI-05**: `AudioButton` — botão de som com toggle, ícone pixel art ON/OFF
- [ ] **UI-06**: `ServiceCard` — card de serviço com nome, duração e preço
- [ ] **UI-07**: `BarberCard` — card de barbeiro com nome, especialidade, estrelas e botão selecionar
- [ ] **UI-08**: `Calendar` — componente de calendário customizado com visual retrô completo
- [ ] **UI-09**: `LoadingScreen` — tela de carregamento pixel art
- [ ] **UI-10**: Cursor customizado estilo jogo (desktop only, via CSS)

### ANIM — Animações

- [ ] **ANIM-01**: `cameraZoom()` — animação de zoom suave na fachada ao clicar "Toque para entrar"
- [ ] **ANIM-02**: `doorOpen()` — animação da porta se abrindo (slide das metades)
- [ ] **ANIM-03**: `fade()` — fade in/out reutilizável entre cenas
- [ ] **ANIM-04**: `dialogOpen()` — animação de abertura do modal pixel art
- [ ] **ANIM-05**: Efeitos de hover nos objetos do interior (highlight pixel art)
- [ ] **ANIM-06**: Efeito de partículas na confirmação do agendamento (+50 XP)

### INTER — Interatividade

- [ ] **INTER-01**: Cadeira clicável no interior → inicia fluxo de agendamento
- [ ] **INTER-02**: Objetos não-funcionais (balcão, TV, sofá) com feedback visual mas sem fluxo
- [ ] **INTER-03**: Touch events nos objetos do interior (mobile-first)
- [ ] **INTER-04**: Navegação entre cenas via Zustand (sem next/router entre cenas do jogo)

### AUDIO — Sistema de Som

- [ ] **AUDIO-01**: Toggle de som ON/OFF no GameHUD
- [ ] **AUDIO-02**: AudioManager singleton que ativa após primeiro gesto do usuário (política do browser)
- [ ] **AUDIO-03**: Som de clique (interações gerais)
- [ ] **AUDIO-04**: Som de porta (ao entrar na barbearia)
- [ ] **AUDIO-05**: Som de confirmação (agendamento finalizado com +50 XP)

### RESP — Responsividade

- [ ] **RESP-01**: Layout funcional em mobile (320px–428px) — prioridade máxima
- [ ] **RESP-02**: Layout funcional em tablet (768px–1024px)
- [ ] **RESP-03**: Layout funcional em desktop (1024px+)
- [ ] **RESP-04**: Container com `100dvh` para evitar problemas de viewport mobile

### GAME — Gamificação Básica

- [ ] **GAME-01**: Sistema de XP visual — mostrar "+50 XP" na tela de confirmação
- [ ] **GAME-02**: Indicador de XP/Nível no GameHUD (apenas visual, sem persistência no v1)

---

## v2 Requirements (Deferred)

### Gamificação Avançada
- Sistema de conquistas (badges) com critérios e notificação
- Avatar de usuário customizável
- Ranking de clientes por XP
- Streaks de agendamentos consecutivos

### Backend/Auth
- Integração com Supabase (schema, API, auth)
- Histórico de agendamentos do usuário
- Cancelamento e reagendamento
- Notificações/lembretes

### Painel Administrativo
- Dashboard para barbeiros
- Gestão de horários e disponibilidade
- Relatórios de agendamentos

### Produtos e Extras
- Catálogo de produtos da barbearia
- Sistema de vouchers/descontos com XP

---

## Out of Scope

| Item | Motivo |
|------|--------|
| Pagamento online | Fora do escopo da demo |
| App nativo (React Native) | Web-first por enquanto |
| Login/auth no v1 | Barreira de entrada para demo |
| Compartilhamento social | Complexidade sem retorno imediato |
| Reviews/avaliações | v2 ou posterior |
| Supabase no v1 | Fase 5 |

---

## Traceability

| REQ-ID | Fase |
|--------|------|
| SETUP-01 a SETUP-05 | Fase 1 |
| SCENE-01 a SCENE-02 | Fase 1 |
| SCENE-03 a SCENE-04 | Fase 1 |
| UI-01 a UI-03 | Fase 1 |
| UI-04 a UI-05 | Fase 1 |
| ANIM-01 a ANIM-04 | Fase 1 |
| AUDIO-01 a AUDIO-02 | Fase 1 |
| RESP-01 a RESP-04 | Fase 1 (base) |
| UI-09, UI-10 | Fase 1 |
| SCENE-05 | Fase 2 |
| INTER-01 a INTER-04 | Fase 3 |
| ANIM-05 | Fase 3 |
| SCENE-06 a SCENE-09 | Fase 4 |
| UI-06 a UI-08 | Fase 4 |
| ANIM-06 | Fase 4 |
| AUDIO-03 a AUDIO-05 | Fase 4 |
| GAME-01 a GAME-02 | Fase 4 |
