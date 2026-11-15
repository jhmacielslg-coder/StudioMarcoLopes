export const WHATSAPP_BASE_URL = 'https://wa.me/5561998196191';
export const OFFICIAL_WHATSAPP_URL =
  'https://wa.me/5561998196191?text=Ol%C3%A1%20Marco%20Lopes!%20Quero%20agendar%20minha%20Aula%20Experimental.';

export function buildWhatsAppUrl(customMessage?: string): string {
  if (!customMessage || !customMessage.trim()) {
    return OFFICIAL_WHATSAPP_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(customMessage.trim())}`;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroStat {
  id: string;
  valuePrefix: string;
  valueHighlight?: string;
  isFullRed: boolean;
  label: string;
}

export interface ProgramCard {
  id: string;
  title: string;
  subtitle: string;
  category: 'hipertrofia' | 'emagrecimento' | 'consultoria' | 'longevidade';
  duration: string;
  frequency: string;
  highlights: string[];
  whatsappMessage: string;
  /** Crop coordinates on the 1696x2528 reference mockup */
  cropViewBox: string;
}

export interface DiferencialItem {
  id: string;
  iconType: 'cref' | 'group' | 'posture';
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  program: string;
  resultMetric: string;
  /** Crop coordinates on the 1696x2528 reference mockup */
  cropViewBox: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Treinos', href: '#treinos' },
  { label: 'Diferencial', href: '#diferencial' },
  { label: 'App Exclusivo', href: '#app' },
  { label: 'Sobre', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

export const HERO_STATS: HeroStat[] = [
  {
    id: 'treinos-aplicados',
    valuePrefix: '1.450+',
    isFullRed: true,
    label: 'Treinos aplicados\nem Formosa',
  },
  {
    id: 'alunos-horario',
    valuePrefix: 'Até ',
    valueHighlight: '4',
    isFullRed: false,
    label: 'Alunos por horário\n(zero filas)',
  },
  {
    id: 'correcao-postural',
    valuePrefix: '100%',
    isFullRed: true,
    label: 'Correção postural\na cada repetição',
  },
];

export const PROGRAMS: ProgramCard[] = [
  {
    id: 'forca-hipertrofia',
    title: 'Força & Hipertrofia',
    subtitle: 'Ganho de massa e força',
    category: 'hipertrofia',
    duration: '50 a 60 min / sessão',
    frequency: '3x a 5x por semana',
    highlights: [
      'Periodização individualizada de cargas e volume',
      'Biomecânica aplicada para máxima ativação muscular',
      'Acompanhamento de evolução no App do Aluno',
    ],
    whatsappMessage:
      'Olá Marco Lopes! Quero agendar minha Aula Experimental no programa de Força & Hipertrofia.',
    cropViewBox: '115 954 340 182',
  },
  {
    id: 'emagrecimento',
    title: 'Emagrecimento',
    subtitle: 'Queima de gordura e definição',
    category: 'emagrecimento',
    duration: '45 a 55 min / sessão',
    frequency: '3x a 5x por semana',
    highlights: [
      'Treinos metabólicos de alta eficiência energética',
      'Preservação de massa magra e definição corporal',
      'Monitoramento contínuo de composição corporal',
    ],
    whatsappMessage:
      'Olá Marco Lopes! Quero agendar minha Aula Experimental no programa de Emagrecimento.',
    cropViewBox: '492 954 340 182',
  },
  {
    id: 'consultoria',
    title: 'Consultoria',
    subtitle: 'Treino on-line e presencial',
    category: 'consultoria',
    duration: 'Planejamento Mensal / Trimestral',
    frequency: 'Suporte diário via App & WhatsApp',
    highlights: [
      'Planilha de treino personalizada direto no App do Aluno',
      'Análise de execução por vídeo e ajustes semanais',
      'Ideal para quem busca rotina flexível com método técnico',
    ],
    whatsappMessage:
      'Olá Marco Lopes! Quero agendar minha Aula Experimental e conhecer a Consultoria.',
    cropViewBox: '866 954 340 182',
  },
  {
    id: 'programa-60-mais',
    title: 'Programa 60+',
    subtitle: 'Referência em longevidade ativa',
    category: 'longevidade',
    duration: '45 a 50 min / sessão',
    frequency: '2x a 4x por semana',
    highlights: [
      'Fortalecimento articular, equilíbrio e autonomia funcional',
      'Supervisão 100% próxima em grupos de até 4 alunos',
      'Ambiente acolhedor, seguro e climatizado em Formosa',
    ],
    whatsappMessage:
      'Olá Marco Lopes! Quero agendar uma Aula Experimental para o Programa 60+.',
    cropViewBox: '1240 954 340 182',
  },
];

export const DIFERENCIAIS: DiferencialItem[] = [
  {
    id: 'cref',
    iconType: 'cref',
    title: 'CREF 014194/GO',
    description: 'Orientação técnica e segura',
  },
  {
    id: 'ate-4-alunos',
    iconType: 'group',
    title: 'Até 4 Alunos',
    description: 'Por horário, atendimento personalizado sem filas',
  },
  {
    id: '100-correcao',
    iconType: 'posture',
    title: '100% Correção',
    description: 'Acompanhamento postural a cada repetição',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'joao-m',
    quote: '"O melhor estúdio de Formosa, foco total no aluno!"',
    author: '- João M.',
    program: 'Força & Hipertrofia',
    resultMetric: '+6kg de massa magra com zero dores articulares',
    cropViewBox: '132 2068 150 176',
  },
  {
    id: 'maria-s',
    quote: '"Profissionais atenciosos e treino de altíssima qualidade."',
    author: '- Maria S.',
    program: 'Emagrecimento & Definição',
    resultMetric: '-9kg eliminados com acompanhamento pelo App',
    cropViewBox: '634 2068 150 176',
  },
  {
    id: 'lucas-r',
    quote: '"Resultados visíveis e sem enrolação, recomendo muito!"',
    author: '- Lucas R.',
    program: 'Consultoria & Presencial',
    resultMetric: 'Evolução contínua sem filas em horário nobre',
    cropViewBox: '1137 2068 150 176',
  },
];

export const ADDITIONAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'helena-c',
    quote: '"No Programa 60+ recuperei minha disposição, força nas pernas e confiança no dia a dia."',
    author: '- Helena C.',
    program: 'Programa 60+',
    resultMetric: 'Autonomia funcional e equilíbrio restaurados',
    cropViewBox: '1240 954 200 176',
  },
  {
    id: 'ricardo-t',
    quote: '"Ter no máximo 4 alunos por horário muda tudo. O Marco corrige cada detalhe da execução."',
    author: '- Ricardo T.',
    program: 'Força & Hipertrofia',
    resultMetric: '100% de aproveitamento em 50 minutos',
    cropViewBox: '115 954 200 176',
  },
];

export const CONTACT_INFO = {
  phoneDisplay: '(61) 99819-6191',
  phoneRaw: '5561998196191',
  hoursShort: 'Seg a Sex: 06h às 21h',
  hoursFull: 'Seg a Sex das 06:00 às 21:00',
  address: 'R. E - Parque da Colina, Formosa - GO, 73808-165',
  instagramHandle: '@marcolopes_personal_trainer',
  instagramUrl: 'https://instagram.com/marcolopes_personal_trainer',
  cref: 'CREF 014194/GO',
};

export function filterProgramsByCategory(
  programs: ProgramCard[],
  category: string
): ProgramCard[] {
  if (!category || category === 'todos') {
    return programs;
  }
  return programs.filter((item) => item.category === category);
}
