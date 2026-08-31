import { Service, Barber } from '@/types';

export const MOCK_SERVICES: Service[] = [
  {
    id: 'corte-masculino',
    name: 'Corte Masculino',
    duration: '45 min',
    price: 50,
    description: 'Corte moderno ou clássico com tesoura e máquina, alinhamento e acabamento perfeito.',
    icon: '✂️',
    xpReward: 50,
  },
  {
    id: 'corte-barba',
    name: 'Corte + Barba',
    duration: '60 min',
    price: 85,
    description: 'Combo completo de estilo: corte de cabelo + barba desenhada com toalha quente.',
    icon: '👑',
    xpReward: 80,
  },
  {
    id: 'barba-completa',
    name: 'Barba Completa',
    duration: '30 min',
    price: 40,
    description: 'Modelagem de barba com navalha, vapor de ozônio, toalha quente e balm hidratante.',
    icon: '🪒',
    xpReward: 40,
  },
  {
    id: 'pigmentacao',
    name: 'Pigmentação',
    duration: '30 min',
    price: 35,
    description: 'Disfarce de falhas no cabelo ou barba com técnica de pigmentação de alta definição.',
    icon: '🎨',
    xpReward: 35,
  },
  {
    id: 'sobrancelha',
    name: 'Sobrancelha Navalhada',
    duration: '15 min',
    price: 20,
    description: 'Design e alinhamento de sobrancelhas masculinas na navalha.',
    icon: '✨',
    xpReward: 20,
  },
];

export const MOCK_BARBERS: Barber[] = [
  {
    id: 'samuel',
    name: 'Samuel',
    specialty: 'Especialista em Degradê e Barba Clássica',
    rating: 5,
    avatar: '👑',
    bio: 'Fundador da Last Kings. Mais de 10 anos dominando a arte da navalha com precisão cirúrgica.',
  },
  // {
  //   id: 'vini-cabelo',
  //   name: 'Vini "Navalha de Ouro"',
  //   specialty: 'Mestre em Freestyles e Pigmentação',
  //   rating: 5,
  //   avatar: '⚔️',
  //   bio: 'Referência em cortes urbanos e desenhos personalizados em pixel art.',
  // },
  // {
  //   id: 'leo-fade',
  //   name: 'Léo Fade Master',
  //   specialty: 'Especialista em Skin Fade e Tesoura',
  //   rating: 5,
  //   avatar: '💈',
  //   bio: 'Perfeccionista no alinhamento. Garante o degradê mais limpo da região.',
  // },
];

export const AVAILABLE_TIMES = [
  '09:00',
  '10:00',
  '11:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
];

export const DEFAULT_AVATARS = [
  { id: 'warrior', name: 'Guerreiro', icon: '🗡️', unlockedLevel: 1 },
  { id: 'mage', name: 'Mago da Navalha', icon: '🧙‍♂️', unlockedLevel: 1 },
  { id: 'king', name: 'Rei Imperial', icon: '👑', unlockedLevel: 2 },
  { id: 'barber', name: 'Barbeiro Pixel', icon: '💈', unlockedLevel: 3 },
  { id: 'ninja', name: 'Mestre Sombra', icon: '🥷', unlockedLevel: 4 },
];

export const INITIAL_ACHIEVEMENTS = [
  {
    id: 'first_booking',
    title: 'Primeira Visita ao Reino',
    description: 'Realizou o seu primeiro agendamento na Last Kings.',
    icon: '🏰',
    isUnlocked: false,
  },
  {
    id: 'reach_100_xp',
    title: 'Freguês de Respeito',
    description: 'Acumulou 100 XP na barbearia.',
    icon: '⚡',
    isUnlocked: false,
  },
  {
    id: 'imperial_combo',
    title: 'Tratamento Real',
    description: 'Agendou o Combo Corte + Barba.',
    icon: '👑',
    isUnlocked: false,
  },
  {
    id: 'reach_level_3',
    title: 'Lorde da Navalha',
    description: 'Alcançou o Nível 3 de fidelidade.',
    icon: '🪒',
    isUnlocked: false,
  },
];

