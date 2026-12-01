import { HttpResponse, http } from "msw";
import type { BuscarUsuarioPorId } from "../../types/BuscarUsuarioPorId";

const usuarios: BuscarUsuarioPorId[] = [
  {
    id: "1",
    nome: "John Doe",
    email: "john.doe@example.com",
    localizacao: "São Paulo, Brasil",
    empresa: "TechNova Solutions",
    descricao:
      "Desenvolvedor Frontend apaixonado por criar aplicações web rápidas, acessíveis e com código limpo usando React e TypeScript.",
    identificacao: ["Desenvolvedor", "Frontend", "React & Next.js", "TypeScript"],
    posts: 142,
    seguidores: 1200,
    projetos: 5,
    engajamento: {
      interacoesPositivas: 94,
      compartilhamentos: 78,
      retencaoAtiva: 88,
    },
    links: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      instagram: "https://instagram.com",
    },
    postagens: {
      id: 101,
      nomeUsuario: "John Doe",
      horario: "Há 2 horas",
      cargo: "Desenvolvedor Frontend",
      descricao:
        "Acabei de finalizar a migração de um projeto inteiro para Tailwind CSS v4 e a performance ficou incrível!",
      img: "/img/post-frontend.jpg",
      tags: ["React", "TailwindCSS", "Frontend"],
    },
    img: "/img/John.Doe.jpg",
  },
  {
    id: "2",
    nome: "Jane Smith",
    email: "jane.smith@example.com",
    localizacao: "Rio de Janeiro, Brasil",
    empresa: "CandyTech Studio",
    descricao:
      "Designer UI/UX focada em interfaces memoráveis, sistemas de design escaláveis e microinterações cheias de empatia.",
    identificacao: ["Designer", "UI/UX", "Design Systems", "Figma Master"],
    posts: 98,
    seguidores: 3450,
    projetos: 3,
    engajamento: {
      interacoesPositivas: 98,
      compartilhamentos: 91,
      retencaoAtiva: 95,
    },
    links: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      instagram: "https://instagram.com",
    },
    postagens: {
      id: 102,
      nomeUsuario: "Jane Smith",
      horario: "Há 5 horas",
      cargo: "Designer UI/UX",
      descricao:
        "Novo guia de componentes acessível publicado no Figma! Confira as boas práticas de contraste e tipografia.",
      img: "/img/post-design.jpg",
      tags: ["UI/UX", "Figma", "DesignSystem"],
    },
    img: "/img/Jane.Smith.jpg",
  },
  {
    id: "3",
    nome: "Michael Johnson",
    email: "michael.johnson@example.com",
    localizacao: "Belo Horizonte, Brasil",
    empresa: "AgileCorp",
    descricao:
      "Gerente de Projetos com experiência em metodologias ágeis, alinhamento de times multidisciplinares e entrega contínua de valor.",
    identificacao: ["Gerente de Projetos", "Gestão de Projetos", "Scrum", "Kanban"],
    posts: 64,
    seguidores: 890,
    projetos: 7,
    engajamento: {
      interacoesPositivas: 89,
      compartilhamentos: 72,
      retencaoAtiva: 84,
    },
    links: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      instagram: "https://instagram.com",
    },
    postagens: {
      id: 103,
      nomeUsuario: "Michael Johnson",
      horario: "Ontem",
      cargo: "Gerente de Projetos",
      descricao:
        "Comunicação clara e dailies objetivas economizam horas de retrabalho ao longo da sprint.",
      tags: ["Agilidade", "Scrum", "Liderança"],
    },
    img: "/img/Michael.Johnson.jpg",
  },
  {
    id: "4",
    nome: "Emily Davis",
    email: "emily.davis@example.com",
    localizacao: "Curitiba, Brasil",
    empresa: "DataPulse Analytics",
    descricao:
      "Analista de Dados transformando grandes volumes de métricas em decisões estratégicas claras e visuais.",
    identificacao: ["Analista de Dados", "Análise de Dados", "SQL", "Python"],
    posts: 51,
    seguidores: 740,
    projetos: 2,
    engajamento: {
      interacoesPositivas: 92,
      compartilhamentos: 85,
      retencaoAtiva: 90,
    },
    links: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      instagram: "https://instagram.com",
    },
    postagens: {
      id: 104,
      nomeUsuario: "Emily Davis",
      horario: "Há 2 dias",
      cargo: "Analista de Dados",
      descricao:
        "Montamos um dashboard preditivo que reduziu o churn mensal em 18% no último trimestre.",
      img: "/img/post-dados.jpg",
      tags: ["Dados", "Python", "Analytics"],
    },
    img: "/img/Emily.Davis.jpg",
  },
  {
    id: "5",
    nome: "Roberta Silva",
    email: "roberta.silva@example.com",
    localizacao: "Florianópolis, Brasil",
    empresa: "Impulso Digital",
    descricao:
      "Coordenadora de Marketing especialista em posicionamento de marca, crescimento orgânico e campanhas de alta conversão.",
    identificacao: ["Coordenadora de Marketing", "Marketing Digital", "Growth", "Branding"],
    posts: 215,
    seguidores: 5300,
    projetos: 4,
    engajamento: {
      interacoesPositivas: 96,
      compartilhamentos: 93,
      retencaoAtiva: 91,
    },
    links: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      instagram: "https://instagram.com",
    },
    postagens: {
      id: 105,
      nomeUsuario: "Roberta Silva",
      horario: "Há 3 dias",
      cargo: "Coordenadora de Marketing",
      descricao:
        "Conteúdo autêntico gera muito mais retenção do que anúncios genéricos. Testamos e comprovamos!",
      tags: ["Marketing", "Growth", "Branding"],
    },
    img: "/img/Roberta.Silva.jpg",
  },
  {
    id: "6",
    nome: "Carlos Oliveira",
    email: "carlos.oliveira@example.com",
    localizacao: "Porto Alegre, Brasil",
    empresa: "Impulso Digital",
    descricao:
      "Analista de Marketing focado em performance, SEO técnico e otimização de funis de aquisição.",
    identificacao: ["Analista de Marketing", "Marketing Digital", "SEO", "Tráfego Pago"],
    posts: 77,
    seguidores: 1120,
    projetos: 6,
    engajamento: {
      interacoesPositivas: 87,
      compartilhamentos: 79,
      retencaoAtiva: 83,
    },
    links: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      instagram: "https://instagram.com",
    },
    postagens: {
      id: 106,
      nomeUsuario: "Carlos Oliveira",
      horario: "Há 4 dias",
      cargo: "Analista de Marketing",
      descricao:
        "Pequenos ajustes no SEO técnico dobraram nosso tráfego orgânico em apenas 60 dias.",
      tags: ["SEO", "MarketingDigital", "Performance"],
    },
    img: "/img/Carlos.Oliveira.jpg",
  },
];

export const buscarUsuarioPorIdHandlers = [
  http.get("/users/:id", ({ params }) => {
    const usuario = usuarios.find((u) => u.id === String(params.id));

    if (!usuario) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json(usuario);
  }),
];
