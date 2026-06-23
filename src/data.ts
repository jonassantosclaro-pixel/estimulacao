import { Eye, Sparkles, Award, BookOpen } from 'lucide-react';

export const SERVICES = [
  {
    id: "fv",
    title: "Avaliação Funcional da Visão",
    desc: "Análise aprofundada de como o paciente utiliza seu potencial visual para realizar tarefas cotidianas, essencial para traçar rotas de estimulação personalizadas.",
    icon: Eye
  },
  {
    id: "ev",
    title: "Estimulação Visual (Baixa Visão e DVC)",
    desc: "Exercícios lúdicos e especializados focados no desenvolvimento e otimização das funções visuais de bebês, crianças ou adultos com Baixa Visão ou Deficiência Visual Cortical.",
    icon: Sparkles
  },
  {
    id: "rvp",
    title: "Reeducação Visuopostural (RVP)",
    desc: "Tratamento integrativo que atua no equilíbrio postural através da readequação da percepção visual, amenizando dores, tensões e descoordenações.",
    icon: Award
  },
  {
    id: "nv",
    title: "Neurovisão para TEA e TDAH",
    desc: "Intervenção direcionada à modulação visual e controle do foco e processamento sensorial para indivíduos neurodivergentes, otimizando o conforto e a atenção.",
    icon: BookOpen
  }
];

export const TARGETS = [
  {
    title: "Bebês e Crianças",
    desc: "Estimulação precoce essencial para o neurodesenvolvimento de pequenos com atrasos visuais ou fatores de risco neurológico.",
    details: "Abordagem baseada no brincar terapêutico, DIR Floortime e Denver para criar um ambiente de afeto e conexão."
  },
  {
    title: "Neurodivergentes (TEA/TDAH)",
    desc: "Tratamento focado na organização sensorial, diminuição da fadiga visual e melhora da atenção sustentada.",
    details: "Utilização de práticas adaptadas de ABA para consolidação de comportamentos focais e facilitação da aprendizagem."
  },
  {
    title: "Adultos e Idosos",
    desc: "Reabilitação visual pós-lesões neurológicas, AVC ou progressão de baixa visão por envelhecimento natural.",
    details: "Treinamento de recursos ópticos e não ópticos para manutenção da autonomia e independência em casa."
  }
];

export const FORMATIONS = [
  "Especialista em Baixa Visão e DVC (Deficiência Visual Cortical)",
  "Formada em Neurovisão e RVP (Reeducação Visuopostural)",
  "Formação em ABA (Análise Aplicada do Comportamento)",
  "VBMAAP - Ensino da Fala",
  "Capacitação Método Dedinhos Sings e ABC",
  "Introdutório DIR Floortime / Modelo Denver"
];

export const FAQS = [
  {
    q: "O que é Estimulação Visual Modulada?",
    a: "É uma abordagem terapêutica personalizada que treina o cérebro para processar, interpretar e utilizar melhor os estímulos visuais recebidos. Indicado para otimizar a qualidade de vida e a autonomia de quem tem dificuldades visuais orgânicas ou de processamento cortical."
  },
  {
    q: "A partir de qual idade pode ser iniciada?",
    a: "Pode e deve ser iniciada desde os primeiros meses de vida (bebês). Quanto mais cedo for feita a intervenção precoce aproveitando a plasticidade cerebral, melhores e mais duradouros serão os resultados de desenvolvimento visuo-cognitivo."
  },
  {
    q: "O que é a DVC (Deficiência Visual Cortical)?",
    a: "É uma alteração visual decorrente de comprometimento nas vias visuais posteriores ou nos centros de processamento do cérebro, e não necessariamente nos olhos em si. A estimulação visual é a principal intervenção recomendada para estes casos."
  },
  {
    q: "Como a Neurovisão ajuda no TEA e TDAH?",
    a: "Muitos indivíduos com TEA ou TDAH apresentam hipersensibilidade visual, dificuldades de rastreamento ou fuga de contato visual. Os exercícios de neurovisão ajudam a modular essas sensações, organizando o campo visual e gerando maior estabilidade emocional e foco."
  }
];

export const BLOG_ARTICLES = [
  {
    id: 1,
    title: "O que é Estimulação Visual e como ela transforma o desenvolvimento infantil?",
    excerpt: "Descubra como treinar as funções visuais em bebês e crianças ajuda a construir novas conexões neuronais cruciais.",
    content: "A estimulação visual precoce atua diretamente sobre a plasticidade cerebral dos pequenos. Quando um bebê apresenta baixa visão ou Deficiência Visual Cortical (DVC), os estímulos corretos ensinam o cérebro a decodificar luzes, formas e cores. Esse processo não apenas desenvolve a visão, mas também impulsiona a coordenação motora, o equilíbrio e o aprendizado pedagógico global."
  },
  {
    id: 2,
    title: "Como identificar dificuldades visuais ocultas em crianças com TEA e TDAH",
    excerpt: "Fuga de contato visual, aproximar demais os objetos ou desvios rápidos de foco podem ser sinais sensoriais ocultos.",
    content: "Muitas vezes, comportamentos rotulados como puramente comportamentais no Transtorno do Espectro Autista ou TDAH têm forte fundo de processamento visual. Sensibilidade excessiva à iluminação, dificuldade em manter contato ocular ou fadiga rápida em leitura indicam a necessidade de uma avaliação da neurovisão. Ajustar e reeducar essas funções traz conforto imediato e reduz crises de sobrecarga."
  },
  {
    id: 3,
    title: "Neurovisão e Reeducação Visuopostural (RVP): O elo entre os olhos e o equilíbrio",
    excerpt: "Você sabia que a forma como você enxerga dita diretamente a postura do seu corpo e dores cervicais?",
    content: "Os olhos funcionam como um prumo para o nosso equilíbrio corporal. A Reeducação Visuopostural (RVP) analisa as conexões entre o sistema visual e a musculatura esquelética. Desvios sutis na convergência ocular forçam o corpo a adotar posturas compensatórias nocivas, levando a dores de cabeça constantes, desequilíbrio e cansaço físico geral."
  }
];
