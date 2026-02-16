import { 
  Gem, 
  Smile, 
  Sparkles, 
  Eye, 
  Calendar, 
  ClipboardCheck, 
  FileText, 
  PlayCircle,
  Feather,
  Snowflake,
  Zap,
  Droplet
} from 'lucide-react';
import { Treatment, Result, Step, Testimonial } from './types';

export const FACIAL_TREATMENTS: Treatment[] = [
  {
    id: 1,
    title: "Toxina Botulínica",
    description: "Microinjeções em pontos estratégicos para suavizar as linhas de expressão que se formam com o tempo.",
    image: "https://drive.google.com/thumbnail?id=1xRfkCLu1YxTJ6vKOxLvRtuB2Wy_6ShbI&sz=w1000",
    icon: Gem,
    category: 'facial'
  },
  {
    id: 2,
    title: "Preenchimento Labial",
    description: "Experiência exclusiva desenhada para alcançar o volume e formato que melhor se adequam à sua identidade facial.",
    image: "https://drive.google.com/thumbnail?id=1yRb-8MobNlRZIvTe8Nl8HEPr_eFLuBrk&sz=w1000",
    icon: Smile,
    category: 'facial'
  },
  {
    id: 3,
    title: "Rinomodelação",
    description: "Através de preenchedores, esculpimos pequenos detalhes para obter um perfil mais equilibrado sem cirurgia.",
    image: "https://drive.google.com/thumbnail?id=1UigsYX567zmYojKDbXgIaZXGgmD5rBkO&sz=w1000",
    icon: Sparkles,
    category: 'facial'
  },
  {
    id: 4,
    title: "Preenchimento de Olheiras",
    description: "O preenchimento com ácido hialurônico é como acender uma luz no olhar: devolve volume e reflete o brilho natural.",
    image: "https://drive.google.com/thumbnail?id=1SDgoqvDDd-32X1W0ttOCXKjeEjQz_WCG&sz=w1000",
    icon: Eye,
    category: 'facial'
  }
];

export const BODY_TREATMENTS: Treatment[] = [
  {
    id: 5,
    title: "Drenagem Linfática",
    description: "Reduz o inchaço, melhora a circulação e traz leveza imediata, com cuidado exclusivo que transforma corpo e mente.",
    image: "https://drive.google.com/thumbnail?id=1gk3ARIFIEn5uumwxBUpjrw9W4yvtAoDj&sz=w1000",
    category: 'corporal',
    icon: Feather
  },
  {
    id: 6,
    title: "Criofrequência Corporal",
    description: "Tecnologia avançada que reduz a flacidez, suaviza a celulite e redefine o contorno corporal com conforto e segurança.",
    image: "https://drive.google.com/thumbnail?id=1igDW_6bRstu4Webe45R4V4Xx2zEzhgqu&sz=w1000",
    category: 'corporal',
    icon: Snowflake
  },
  {
    id: 7,
    title: "Radiofrequência",
    description: "Firmeza imediata, suavização da celulite e contorno definido usando tecnologia avançada que estimula o colágeno.",
    image: "https://drive.google.com/thumbnail?id=1LfbnR4omQnUI-NGAjcHwq8K9dhxbJukD&sz=w1000",
    category: 'corporal',
    icon: Zap
  },
  {
    id: 8,
    title: "Mescla Emagrecedora",
    description: "Quando falamos em mesclas emagrecedoras, referimo-nos a pequenas injeções de ativos que dão um \"empurrão extra\" na queima de gordura.",
    image: "https://drive.google.com/thumbnail?id=1oHI9ANqEJyCqZJBNiO2eP8FQjIqsVqnK&sz=w1000",
    category: 'corporal',
    icon: Droplet
  }
];

export const RESULTS: Result[] = [
  {
    id: 1,
    title: "Harmonização Facial",
    category: "FACE",
    description: "Reestruturação sutil da linha da mandíbula e projeção do queixo, criando um perfil mais definido e equilibrado, mantendo as expressões naturais.",
    recovery: "Imediata",
    imageBefore: "https://drive.google.com/thumbnail?id=1iSaWLJx9JewSJ5nZz05XOMwsYJyNsEWT&sz=w1000",
    imageAfter: "https://drive.google.com/thumbnail?id=1IeOM03di-IkTBLFkJ3WbVUS0vJXGMELn&sz=w1000"
  },
  {
    id: 2,
    title: "Volume e Contorno Labial",
    category: "LÁBIOS",
    description: "Aumento do volume labial e definição do arco do cupido com ácido hialurônico, resultando em lábios hidratados e preenchidos.",
    recovery: "2-3 Dias",
    imageBefore: "https://drive.google.com/thumbnail?id=1BU_leNhN5Tb07fFoLCXKm3UuxxtsSRtr&sz=w1000",
    imageAfter: "https://drive.google.com/thumbnail?id=14SbsAiM84NBHD7m3J0xEX0hkv2fRFxuJ&sz=w1000"
  },
  {
    id: 3,
    title: "Rejuvenescimento Facial",
    category: "PELE",
    description: "Redução de manchas escuras e linhas finas, promovendo a produção de colágeno para uma textura de pele mais suave e brilhante.",
    recovery: "5-7 Dias",
    imageBefore: "https://drive.google.com/thumbnail?id=10B0HcKbr5YDbGM68Lp-Uorkseupwyx6e&sz=w1000",
    imageAfter: "https://drive.google.com/thumbnail?id=18be5h3FrUnXQwDqpObpju10wIZudtoaI&sz=w1000"
  }
];

export const STEPS: Step[] = [
  {
    id: 1,
    title: "1 - Agendamento Flexível",
    description: "Através do nosso WhatsApp ou telefone você será muito bem atendido pela nossa recepcionista para marcar sua primeira consulta! Temos horários noturnos adaptados para você.",
    icon: Calendar
  },
  {
    id: 2,
    title: "2 - Avaliação 100% Personalizada",
    description: "Na consulta de aproximadamente 1h, conversaremos sobre suas queixas e expectativas, em um ambiente de muito acolhimento e conhecimento.",
    icon: ClipboardCheck
  },
  {
    id: 3,
    title: "3 - Plano de Tratamento Exclusivo",
    description: "Ao final da consulta, você receberá um plano de tratamento com o cronograma completo apontando passo a passo o que é indicado para o seu caso.",
    icon: FileText
  },
  {
    id: 4,
    title: "4 - Início do Tratamento",
    description: "Tudo pronto para o seu tratamento? Basta agendar o melhor dia para começar sua nova fase!",
    icon: PlayCircle
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "Fiquei extremamente satisfeita com o resultado. A equipe é super atenciosa e o ambiente é maravilhoso. Me senti acolhida desde a recepção até o procedimento. Super recomendo!",
    author: "Ana Clara Silva",
    procedure: "Paciente de Harmonização Facial"
  }
];

export const PHILOSOPHY_IMAGES = [
  "https://drive.google.com/thumbnail?id=1YGSfUKfKFNRKhJ-KnRdZi4HzcQ2G_Eod&sz=w1080",
  "https://drive.google.com/thumbnail?id=1nuMi0lVttjwG0VeIyGjAxIXtCU2pBgf1&sz=w1080",
  "https://drive.google.com/thumbnail?id=1k81KZXlFSyNEi2KUsWnMxXQWK4lSgg-N&sz=w1080"
];