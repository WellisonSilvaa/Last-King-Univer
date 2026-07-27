# Roadmap: Last Kings Experience

## Overview

Do setup inicial até a gamificação completa: a fachada da barbearia se torna um RPG de agendamento. Seis fases levam o projeto de um projeto Next.js vazio até um sistema completo com XP, conquistas e painel administrativo.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

- [ ] **Phase 1: Fundação — Setup, Fachada e Entrada** - Setup do projeto + cena inicial + animação de entrada completa
- [ ] **Phase 2: Interior — Cenário Placeholder e Câmera** - Interior pixel art placeholder + câmera fixa + transição
- [ ] **Phase 3: Interação — Objetos Clicáveis** - Cadeira funcional + objetos com hover + touch mobile
- [ ] **Phase 4: Agendamento — Fluxo Completo** - Serviço → Barbeiro → Calendário → Confirmação + XP + sons
- [ ] **Phase 5: Backend — Supabase e Painel Admin** - Persistência + painel administrativo básico
- [ ] **Phase 6: Gamificação — XP, Conquistas e Perfil** - XP persistido + conquistas + avatar + ranking

## Phase Details

### Phase 1: Fundação — Setup, Fachada e Entrada
**Goal**: Criar a base do projeto com a cena inicial (fachada da barbearia) e a animação completa de entrada, incluindo HUD, botão de som e sistema de cenas.
**UI hint**: yes
**Depends on**: Nothing (first phase)
**Requirements**: [SETUP-01, SETUP-02, SETUP-03, SETUP-04, SETUP-05, SCENE-01, SCENE-02, SCENE-03, SCENE-04, UI-01, UI-02, UI-03, UI-04, UI-05, UI-09, UI-10, ANIM-01, ANIM-02, ANIM-03, ANIM-04, AUDIO-01, AUDIO-02, RESP-01, RESP-02, RESP-03, RESP-04]
**Success Criteria** (what must be TRUE):
  1. Usuário abre o app e vê a fachada da Last Kings em pixel art
  2. Botão "Toque para entrar" está visível com animação de pulse
  3. Ao clicar: câmera faz zoom, porta abre com animação, fade escuro ocorre — tudo fluido
  4. GameHUD está visível com logo, botão de som ON/OFF e indicador de tela "1 TELA INICIAL"
  5. App é usável em mobile (iPhone 12, Samsung S21) sem scroll nem overflow
  6. Código está organizado na estrutura de pastas definida
**Plans**: 4 plans

Plans:
- [ ] 01-01: Setup Next.js 15 + dependências + estrutura de pastas + CSS global pixel art
- [ ] 01-02: Zustand store + lib/animations + lib/audio (fundação sem UI)
- [ ] 01-03: GameHUD + GameController + PixelButton + PixelDialog components
- [ ] 01-04: StreetScene + DoorScene com animações (cameraZoom, doorOpen, fade)

### Phase 2: Interior — Cenário Placeholder e Câmera
**Goal**: Criar o interior da barbearia com placeholder pixel art gerado por IA, câmera fixa e transição suave a partir da cena de entrada.
**UI hint**: yes
**Depends on**: Phase 1
**Requirements**: [SCENE-05]
**Success Criteria** (what must be TRUE):
  1. Após a animação de entrada, o interior da barbearia aparece (placeholder convincente)
  2. A câmera permanece fixa — sem scroll nem pan
  3. O visual do interior transmite estética pixel art retrô
  4. A transição entre StreetScene e InteriorScene é fluida (sem flash branco)
  5. O interior é visível e agradável tanto em mobile quanto em desktop
**Plans**: 3 plans

Plans:
- [ ] 02-01: Gerar placeholder pixel art do interior (imagem via IA)
- [ ] 02-02: Implementar InteriorScene com layout dos objetos (cadeira, balcão, TV, sofá)
- [ ] 02-03: Conectar DoorScene → InteriorScene via Zustand + testar transição

### Phase 3: Interação — Objetos Clicáveis
**Goal**: Adicionar interatividade aos objetos do cenário interno, com destaque para a cadeira que inicia o fluxo de agendamento.
**UI hint**: yes
**Depends on**: Phase 2
**Requirements**: [INTER-01, INTER-02, INTER-03, INTER-04, ANIM-05, UI-10]
**Success Criteria** (what must be TRUE):
  1. Usuário clica/toca na cadeira e o fluxo de agendamento é iniciado
  2. Outros objetos (balcão, TV, sofá) têm feedback visual de hover mas não abrem fluxo
  3. Efeito de hover nos objetos é claramente pixel art (sem estilo moderno)
  4. Funciona com touch em mobile (não apenas mouse)
  5. Cursor customizado aparece no desktop sobre os objetos
**Plans**: 3 plans

Plans:
- [ ] 03-01: Criar sistema de objetos interativos (InteractiveObject component)
- [ ] 03-02: Implementar Chair component com hover e click para iniciar fluxo
- [ ] 03-03: Adicionar highlight pixel art nos outros objetos + cursor customizado desktop

### Phase 4: Agendamento — Fluxo Completo
**Goal**: Implementar o fluxo completo de agendamento em 4 etapas (serviço → barbeiro → calendário → confirmação) com visual pixel art consistente e sistema de XP visual.
**UI hint**: yes
**Depends on**: Phase 3
**Requirements**: [SCENE-06, SCENE-07, SCENE-08, SCENE-09, UI-06, UI-07, UI-08, ANIM-06, AUDIO-03, AUDIO-04, AUDIO-05, GAME-01, GAME-02]
**Success Criteria** (what must be TRUE):
  1. Modal de serviços abre com animação pixel art ao clicar na cadeira
  2. Usuário consegue selecionar um serviço e avançar
  3. Cards de barbeiros aparecem com nome, especialidade, estrelas e botão selecionar
  4. Calendário retrô permite selecionar data e horário disponíveis
  5. Tela de confirmação exibe detalhes + "+50 XP" com animação de celebração
  6. Sons funcionam em cada etapa (click, confirmação)
  7. Fluxo completo funciona em mobile sem problemas
**Plans**: 4 plans

Plans:
- [ ] 04-01: ServiceScene + ServiceCard component
- [ ] 04-02: BarberScene + BarberCard component
- [ ] 04-03: CalendarScene + Calendar component customizado retrô
- [ ] 04-04: ConfirmationScene + efeito de partículas + sons completos

### Phase 5: Backend — Supabase e Painel Admin
**Goal**: Integrar Supabase para persistir agendamentos e criar painel administrativo básico para barbeiros visualizarem e gerenciarem agenda.
**Depends on**: Phase 4
**Requirements**: [DB-01, API-01, ADMIN-01, AUTH-01]
**Success Criteria** (what must be TRUE):
  1. Agendamento feito no app é salvo no Supabase
  2. Barbeiro consegue ver agendamentos do dia no painel admin
  3. Admin consegue adicionar/remover barbeiros e serviços
  4. Autenticação do painel admin funcional (email/senha)
  5. App continua funcionando se Supabase estiver lento (graceful degradation)
**Plans**: 5 plans

Plans:
- [ ] 05-01: Schema Supabase + Row Level Security
- [ ] 05-02: API layer (services, barbeiros, agendamentos)
- [ ] 05-03: Integrar fluxo de agendamento com Supabase
- [ ] 05-04: Painel admin básico (rota /admin)
- [ ] 05-05: Autenticação admin com Supabase Auth

### Phase 6: Gamificação — XP, Conquistas e Perfil
**Goal**: Implementar sistema de gamificação completo com XP persistido, conquistas desbloqueáveis, avatar e histórico.
**Depends on**: Phase 5
**Requirements**: [GAME-01, GAME-02, GAME-03, GAME-04, GAME-05, GAME-06, GAME-07]
**Success Criteria** (what must be TRUE):
  1. XP ganho persiste entre sessões (Supabase)
  2. Conquistas são desbloqueadas e notificadas (ex: "Primeira visita", "5 cortes")
  3. Usuário tem um perfil com avatar customizável
  4. Ranking mostra top clientes com XP
  5. Histórico de agendamentos é acessível no perfil
  6. Notificações de lembrete de agendamento funcionam
**Plans**: 5 plans

Plans:
- [ ] 06-01: Schema de gamificação no Supabase (xp, conquistas, avatares)
- [ ] 06-02: Sistema de conquistas + triggers no Supabase
- [ ] 06-03: Tela de perfil + avatar
- [ ] 06-04: Ranking e histórico
- [ ] 06-05: Sistema de notificações (web push ou email)

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Fundação | 0/4 | Not started | - |
| 2. Interior | 0/3 | Not started | - |
| 3. Interação | 0/3 | Not started | - |
| 4. Agendamento | 0/4 | Not started | - |
| 5. Backend | 0/5 | Not started | - |
| 6. Gamificação | 0/5 | Not started | - |
