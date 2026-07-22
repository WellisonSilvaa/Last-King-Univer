# Roadmap — Last Kings Experience

**Milestone 1:** Demo Completa — Fachada → Agendamento
**6 fases** | **38 requisitos mapeados** | Cobertura v1 100% ✓

---

## Phase 1 — Fundação: Setup, Fachada e Entrada

**Goal:** Criar a base do projeto com a cena inicial (fachada da barbearia) e a animação completa de entrada, incluindo HUD, botão de som e sistema de cenas.

**UI hint**: yes

**Requirements:**
- SETUP-01, SETUP-02, SETUP-03, SETUP-04, SETUP-05
- SCENE-01, SCENE-02, SCENE-03, SCENE-04
- UI-01, UI-02, UI-03, UI-04, UI-05, UI-09, UI-10
- ANIM-01, ANIM-02, ANIM-03, ANIM-04
- AUDIO-01, AUDIO-02
- RESP-01, RESP-02, RESP-03, RESP-04

**Success Criteria:**
1. Usuário abre o app e vê a fachada da Last Kings em pixel art
2. Botão "Toque para entrar" está visível com animação de pulse
3. Ao clicar: câmera faz zoom, porta abre com animação, fade escuro ocorre — tudo fluido
4. GameHUD está visível com logo, botão de som ON/OFF e indicador de tela "1 TELA INICIAL"
5. App é usável em mobile (iPhone 12, Samsung S21) sem scroll nem overflow
6. Código está organizado na estrutura de pastas definida

**Plans:**
1. Setup do projeto (Next.js 15 + deps + estrutura de pastas + CSS global)
2. Zustand store + lib/animations + lib/audio
3. GameHUD + GameController + PixelButton + PixelDialog
4. StreetScene + DoorScene com animações completas (cameraZoom, doorOpen, fade)

---

## Phase 2 — Interior: Cenário Placeholder e Câmera

**Goal:** Criar o interior da barbearia com placeholder pixel art gerado por IA, câmera fixa e transição suave a partir da cena de entrada.

**UI hint**: yes

**Requirements:**
- SCENE-05
- UI-09 (refinamento)
- RESP-01 (refinamento mobile)

**Success Criteria:**
1. Após a animação de entrada, o interior da barbearia aparece (placeholder convincente)
2. A câmera permanece fixa — sem scroll nem pan
3. O visual do interior transmite estética pixel art retrô
4. A transição entre StreetScene e InteriorScene é fluida (sem flash branco)
5. O interior é visível e agradável tanto em mobile quanto em desktop

**Plans:**
1. Gerar placeholder pixel art do interior (imagem via IA)
2. Implementar InteriorScene com layout dos objetos (cadeira, balcão, TV, sofá)
3. Conectar DoorScene → InteriorScene via Zustand

---

## Phase 3 — Interação: Objetos Clicáveis no Interior

**Goal:** Adicionar interatividade aos objetos do cenário interno, com destaque para a cadeira que inicia o fluxo de agendamento.

**UI hint**: yes

**Requirements:**
- INTER-01, INTER-02, INTER-03, INTER-04
- ANIM-05
- UI-10 (cursor)

**Success Criteria:**
1. Usuário clica/toca na cadeira e o fluxo de agendamento é iniciado
2. Outros objetos (balcão, TV, sofá) têm feedback visual de hover mas não abrem fluxo
3. Efeito de hover nos objetos é claramente pixel art (sem estilo moderno)
4. Funciona com touch em mobile (não apenas mouse)
5. Cursor customizado aparece no desktop sobre os objetos

**Plans:**
1. Criar sistema de objetos interativos (InteractiveObject component)
2. Implementar Chair component com hover e click para iniciar fluxo
3. Adicionar highlight pixel art nos outros objetos (sem funcionalidade)

---

## Phase 4 — Agendamento: Fluxo Completo de Serviço a Confirmação

**Goal:** Implementar o fluxo completo de agendamento em 4 etapas (serviço → barbeiro → calendário → confirmação) com visual pixel art consistente e sistema de XP visual.

**UI hint**: yes

**Requirements:**
- SCENE-06, SCENE-07, SCENE-08, SCENE-09
- UI-06, UI-07, UI-08
- ANIM-06
- AUDIO-03, AUDIO-04, AUDIO-05
- GAME-01, GAME-02

**Success Criteria:**
1. Modal de serviços abre com animação pixel art ao clicar na cadeira
2. Usuário consegue selecionar um serviço e avançar
3. Cards de barbeiros aparecem com nome, especialidade, estrelas e botão selecionar
4. Calendário retrô permite selecionar data e horário disponíveis
5. Tela de confirmação exibe detalhes + "+50 XP" com animação de celebração
6. Sons funcionam em cada etapa (click, confirmação)
7. Fluxo completo funciona em mobile sem problemas

**Plans:**
1. ServiceScene + ServiceCard component
2. BarberScene + BarberCard component
3. CalendarScene + Calendar component customizado
4. ConfirmationScene + efeito de partículas + sons

---

## Phase 5 — Backend: Supabase e Painel Administrativo

**Goal:** Integrar Supabase para persistir agendamentos e criar painel administrativo básico para barbeiros visualizarem e gerenciarem agenda.

**Requirements:**
- DB-01 (schema Supabase)
- API-01 (CRUD agendamentos)
- ADMIN-01 (painel administrativo básico)
- AUTH-01 (autenticação barbeiros/admin)

**Success Criteria:**
1. Agendamento feito no app é salvo no Supabase
2. Barbeiro consegue ver agendamentos do dia no painel admin
3. Admin consegue adicionar/remover barbeiros e serviços
4. Autenticação do painel admin funcional (email/senha)
5. App continua funcionando se Supabase estiver lento (graceful degradation)

**Plans:**
1. Schema Supabase + Row Level Security
2. API layer (services, barbeiros, agendamentos)
3. Integrar fluxo de agendamento com Supabase
4. Painel admin básico (rota `/admin`)
5. Autenticação admin com Supabase Auth

---

## Phase 6 — Gamificação: XP, Conquistas e Perfil

**Goal:** Implementar sistema de gamificação completo com XP persistido, conquistas desbloqueáveis, avatar e histórico — transformando o app numa experiência de progressão real.

**Requirements:**
- GAME-01 (XP persistido no Supabase)
- GAME-02 (sistema de conquistas)
- GAME-03 (avatar)
- GAME-04 (perfil do usuário)
- GAME-05 (ranking)
- GAME-06 (histórico)
- GAME-07 (notificações)

**Success Criteria:**
1. XP ganho persiste entre sessões (Supabase)
2. Conquistas são desbloqueadas e notificadas (ex: "Primeira visita", "5 cortes")
3. Usuário tem um perfil com avatar customizável
4. Ranking mostra top clientes com XP
5. Histórico de agendamentos é acessível no perfil
6. Notificações de lembrete de agendamento funcionam

**Plans:**
1. Schema de gamificação no Supabase (xp, conquistas, avatares)
2. Sistema de conquistas + triggers no Supabase
3. Tela de perfil + avatar
4. Ranking e histórico
5. Sistema de notificações (web push ou email)

---

## Backlog (999.x)

*(Ideias para versões futuras — sem data definida)*

- 999.1: Integração com WhatsApp para lembretes
- 999.2: Modo noturno especial (barbearia à noite)
- 999.3: Sistema de fila virtual em tempo real
- 999.4: Personagens especiais em datas comemorativas
- 999.5: Loja de itens cosméticos com XP
