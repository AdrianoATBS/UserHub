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
      interacoesPositivas: 35,
      compartilhamentos: 45,
      retencaoAtiva: 20,
    },
    links: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      instagram: "https://instagram.com",
    },
    postagens: [
    {
      id: 101,
      nomeUsuario: "John Doe",
      horario: "2026-11-28",
      cargo: "Desenvolvedor Frontend",
      popularidade: 150,
      descricao:
        "Acabei de finalizar a migração de um projeto inteiro para Tailwind CSS v4 e a performance ficou incrível!",
      img: "/img/post-frontend.jpg",
      tags: ["React", "TailwindCSS", "Frontend"],
    },
    {
      id: 102,
      nomeUsuario: "John Doe",
      horario: "2026-11-29",
      cargo: "Desenvolvedor Frontend",
      popularidade: 120,
      descricao:
        "Implementei uma nova funcionalidade em React que melhorou significativamente a experiência do usuário.",
      img: "/img/post-react.jpg",
      tags: ["React", "JavaScript", "Frontend"],
    }
  ],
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
      interacoesPositivas: 20,
      compartilhamentos: 30,
      retencaoAtiva: 50,
    },
    links: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      instagram: "https://instagram.com",
    },
    postagens:[ {
      id: 102,
      nomeUsuario: "Jane Smith",
      horario: "2026-11-28",
      cargo: "Designer UI/UX",
      popularidade: 120,
      descricao:
        "Novo guia de componentes acessível publicado no Figma! Confira as boas práticas de contraste e tipografia.",
      img: "/img/post-design.jpg",
      tags: ["UI/UX", "Figma", "DesignSystem"],
    },
  ],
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
    postagens: [
      {
        id: 103,
        nomeUsuario: "Michael Johnson",
        horario: "2026-11-28",
        cargo: "Gerente de Projetos",
        popularidade: 100,
        descricao:
          "Comunicação clara e dailies objetivas economizam horas de retrabalho ao longo da sprint.",
        img: "/img/post-projetos.jpg",
        tags: ["Agilidade", "Scrum", "Liderança"],
      }
    ],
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
    postagens: [
      {
        id: 104,
        nomeUsuario: "Emily Davis",
        horario: "2026-11-27",
        cargo: "Analista de Dados",
        popularidade: 120,
        descricao:
          "Montamos um dashboard preditivo que reduziu o churn mensal em 18% no último trimestre.",
        img: "/img/post-dados.jpg",
        tags: ["Dados", "Python", "Analytics"],
      }
    ],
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
    postagens: [
      {
        id: 105,
        nomeUsuario: "Roberta Silva",
        horario: "2026-11-27",
        cargo: "Coordenadora de Marketing",
        popularidade: 150,
        descricao:
          "Conteúdo autêntico gera muito mais retenção do que anúncios genéricos. Testamos e comprovamos!",
        tags: ["Marketing", "Growth", "Branding"],
      }
    ],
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
    postagens: [
      {
        id: 106,
        nomeUsuario: "Carlos Oliveira",
        horario: "2026-11-22",
        cargo: "Analista de Marketing",
        popularidade: 120,
        descricao:
          "Pequenos ajustes no SEO técnico dobraram nosso tráfego orgânico em apenas 60 dias.",
        tags: ["SEO", "MarketingDigital", "Performance"],
      }
    ],
    img: "/img/Carlos.Oliveira.jpg",
  },{
  id: "7",
  nome: "Lucas Ferreira",
  email: "lucas.ferreira@example.com",
  localizacao: "São Paulo, Brasil",
  empresa: "DevSolutions",
  descricao: "Desenvolvedor Backend especializado na construção de APIs escaláveis, arquitetura de software e desenvolvimento de aplicações com Node.js.",
  identificacao: ["Desenvolvedor Backend", "Node.js", "APIs REST", "MongoDB"],
  posts: 86,
  seguidores: 1450,
  projetos: 8,
  engajamento: {
    interacoesPositivas: 91,
    compartilhamentos: 84,
    retencaoAtiva: 87,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 107,
      nomeUsuario: "Lucas Ferreira",
      horario: "2026-11-28",
      cargo: "Desenvolvedor Backend",
      popularidade: 91,
      descricao: "Uma API bem estruturada começa com boas decisões arquiteturais e contratos bem definidos.",
      img: "/img/post-backend.jpg",
      tags: ["Node.js", "Backend", "APIs"],
    }
  ],
  img: "/img/Lucas.Ferreira.jpg",
},
{
  id: "8",
  nome: "Mariana Costa",
  email: "mariana.costa@example.com",
  localizacao: "Recife, Brasil",
  empresa: "PixelCraft",
  descricao: "Desenvolvedora Frontend apaixonada por interfaces modernas, acessibilidade e experiências digitais intuitivas.",
  identificacao: ["Desenvolvedora Frontend", "React", "TypeScript", "CSS"],
  posts: 112,
  seguidores: 2180,
  projetos: 4,
  engajamento: {
    interacoesPositivas: 95,
    compartilhamentos: 89,
    retencaoAtiva: 93,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 108,
      nomeUsuario: "Mariana Costa",
      horario: "2026-11-28",
      cargo: "Desenvolvedora Frontend",
      popularidade: 95,
      descricao: "Explorando novas possibilidades com React e TypeScript para construir interfaces cada vez melhores.",
      img: "/img/post-react.jpg",
      tags: ["React", "TypeScript", "Frontend"],
    }
  ],
  img: "/img/Mariana.Costa.jpg",
},
{
  id: "9",
  nome: "Pedro Santos",
  email: "pedro.santos@example.com",
  localizacao: "Brasília, Brasil",
  empresa: "CodeBridge",
  descricao: "Engenheiro de Software com foco em desenvolvimento de sistemas robustos, arquitetura limpa e soluções utilizando .NET.",
  identificacao: ["Engenheiro de Software", "C#", ".NET", "Clean Architecture"],
  posts: 178,
  seguidores: 3200,
  projetos: 9,
  engajamento: {
    interacoesPositivas: 97,
    compartilhamentos: 92,
    retencaoAtiva: 96,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 109,
      nomeUsuario: "Pedro Santos",
      horario: "2026-11-29",
      cargo: "Engenheiro de Software",
      popularidade: 97,
      descricao: "Clean Architecture não é sobre criar mais camadas, mas sobre organizar responsabilidades e proteger as regras de negócio.",
      img: "/img/post-dotnet.jpg",
      tags: ["CSharp", "DotNet", "Arquitetura"],
    }
  ],
  img: "/img/Pedro.Santos.jpg",
},
{
  id: "10",
  nome: "Ana Martins",
  email: "ana.martins@example.com",
  localizacao: "Rio de Janeiro, Brasil",
  empresa: "ProductWay",
  descricao: "Product Owner dedicada à definição de estratégias, priorização de funcionalidades e alinhamento entre equipes de desenvolvimento.",
  identificacao: ["Product Owner", "Gestão de Produtos", "Scrum", "Agilidade"],
  posts: 93,
  seguidores: 1870,
  projetos: 5,
  engajamento: {
    interacoesPositivas: 90,
    compartilhamentos: 86,
    retencaoAtiva: 89,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 110,
      nomeUsuario: "Ana Martins",
      horario: "2026-10-30",
      cargo: "Product Owner",
      popularidade: 90,
      descricao: "Priorizar não significa fazer menos, mas garantir que estamos construindo aquilo que realmente gera valor.",
      img: "/img/post-product.jpg",
      tags: ["ProductManagement", "Scrum", "Gestão"],
    }
  ],
  img: "/img/Ana.Martins.jpg",
},
{
  id: "11",
  nome: "Gabriel Almeida",
  email: "gabriel.almeida@example.com",
  localizacao: "Salvador, Brasil",
  empresa: "FullStack Labs",
  descricao: "Desenvolvedor Full Stack interessado em criar aplicações completas, integrando interfaces modernas e serviços de backend.",
  identificacao: ["Full Stack", "React", "Node.js", "PostgreSQL"],
  posts: 134,
  seguidores: 2760,
  projetos: 6,
  engajamento: {
    interacoesPositivas: 93,
    compartilhamentos: 88,
    retencaoAtiva: 91,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 111,
      nomeUsuario: "Gabriel Almeida",
      horario: "2026-11-28",
      cargo: "Desenvolvedor Full Stack",
      popularidade: 92,
      descricao: "Integrar frontend e backend exige contratos bem definidos e uma comunicação consistente entre as camadas.",
      img: "/img/post-fullstack.jpg",
      tags: ["FullStack", "React", "NodeJS"],
    }
  ],
  img: "/img/Gabriel.Almeida.jpg",
},
{
  id: "12",
  nome: "Beatriz Rodrigues",
  email: "beatriz.rodrigues@example.com",
  localizacao: "Curitiba, Brasil",
  empresa: "CreativeFlow",
  descricao: "UX Designer dedicada à pesquisa com usuários, acessibilidade e criação de experiências digitais simples e eficientes.",
  identificacao: ["UX Designer", "Pesquisa UX", "Figma", "Acessibilidade"],
  posts: 72,
  seguidores: 1640,
  projetos: 3,
  engajamento: {
    interacoesPositivas: 96,
    compartilhamentos: 90,
    retencaoAtiva: 94,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 112,
      nomeUsuario: "Beatriz Rodrigues",
      horario: "2026-11-27",
      cargo: "UX Designer",
      popularidade: 96,
      descricao: "Acessibilidade não deve ser uma etapa final do design, mas parte de todo o processo de criação.",
      img: "/img/post-ux.jpg",
      tags: ["UX", "Acessibilidade", "Design"],
    }
  ],
  img: "/img/Beatriz.Rodrigues.jpg",
},
{
  id: "13",
  nome: "Rafael Gomes",
  email: "rafael.gomes@example.com",
  localizacao: "Fortaleza, Brasil",
  empresa: "Architecture Tech",
  descricao: "Analista de Sistemas interessado em arquitetura de software, integração de serviços e melhoria contínua de sistemas.",
  identificacao: ["Analista de Sistemas", "Arquitetura", "Microsserviços", "SQL"],
  posts: 105,
  seguidores: 1980,
  projetos: 7,
  engajamento: {
    interacoesPositivas: 92,
    compartilhamentos: 87,
    retencaoAtiva: 90,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 113,
      nomeUsuario: "Rafael Gomes",
      horario: "2026-11-27",
      cargo: "Analista de Sistemas",
      popularidade: 92,
      descricao: "Sistemas bem projetados precisam considerar manutenção, escalabilidade e clareza desde o início.",
      img: "/img/post-architecture.jpg",
      tags: ["Arquitetura", "Sistemas", "SQL"],
    }
  ],
  img: "/img/Rafael.Gomes.jpg",
},
{
  id: "14",
  nome: "Camila Pereira",
  email: "camila.pereira@example.com",
  localizacao: "Campinas, Brasil",
  empresa: "PeopleFirst",
  descricao: "Analista de Recursos Humanos focada em desenvolvimento profissional, recrutamento e cultura organizacional.",
  identificacao: ["Analista de RH", "Recrutamento", "Gestão de Pessoas", "People Analytics"],
  posts: 58,
  seguidores: 970,
  projetos: 2,
  engajamento: {
    interacoesPositivas: 88,
    compartilhamentos: 81,
    retencaoAtiva: 85,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 114,
      nomeUsuario: "Camila Pereira",
      horario: "2026-11-27",
      cargo: "Analista de RH",
      popularidade: 88,
      descricao: "Investir no desenvolvimento das pessoas é investir diretamente no crescimento das organizações.",
      img: "/img/post-rh.jpg",
      tags: ["RH", "Carreira", "Desenvolvimento"],
    }
  ],
  img: "/img/Camila.Pereira.jpg",
},
{
  id: "15",
  nome: "Felipe Carvalho",
  email: "felipe.carvalho@example.com",
  localizacao: "São Paulo, Brasil",
  empresa: "MobileWorks",
  descricao: "Desenvolvedor Mobile especializado em aplicações multiplataforma e experiências digitais para dispositivos móveis.",
  identificacao: ["Desenvolvedor Mobile", "React Native", "JavaScript", "Mobile"],
  posts: 121,
  seguidores: 2340,
  projetos: 5,
  engajamento: {
    interacoesPositivas: 94,
    compartilhamentos: 89,
    retencaoAtiva: 92,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 115,
      nomeUsuario: "Felipe Carvalho",
      horario: "2026-11-28",
      cargo: "Desenvolvedor Mobile",
      popularidade: 94,
      descricao: "Desenvolver para dispositivos móveis exige atenção especial à performance e à experiência do usuário.",
      img: "/img/post-mobile.jpg",
      tags: ["ReactNative", "Mobile", "JavaScript"],
    }
  ],
  img: "/img/Felipe.Carvalho.jpg",
},
{
  id: "16",
  nome: "Juliana Ribeiro",
  email: "juliana.ribeiro@example.com",
  localizacao: "Porto Alegre, Brasil",
  empresa: "QualityCode",
  descricao: "Analista de QA especializada em qualidade de software, testes automatizados e prevenção de falhas.",
  identificacao: ["Analista de QA", "Testes Automatizados", "Vitest", "Playwright"],
  posts: 89,
  seguidores: 1560,
  projetos: 8,
  engajamento: {
    interacoesPositivas: 95,
    compartilhamentos: 91,
    retencaoAtiva: 93,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 116,
      nomeUsuario: "Juliana Ribeiro",
      horario: "2026-11-28",
      cargo: "Analista de QA",
      popularidade: 95,
      descricao: "Testes automatizados ajudam a identificar problemas cedo e dão mais segurança durante a evolução do sistema.",
      img: "/img/post-testing.jpg",
      tags: ["QA", "Vitest", "Testes"],
    }
  ],
  img: "/img/Juliana.Ribeiro.jpg",
},
{
  id: "17",
  nome: "Bruno Lima",
  email: "bruno.lima@example.com",
  localizacao: "Belo Horizonte, Brasil",
  empresa: "CloudStack",
  descricao: "Engenheiro DevOps com experiência em infraestrutura, automação de pipelines e implantação de aplicações em nuvem.",
  identificacao: ["DevOps Engineer", "Docker", "CI/CD", "Cloud"],
  posts: 143,
  seguidores: 2890,
  projetos: 6,
  engajamento: {
    interacoesPositivas: 93,
    compartilhamentos: 90,
    retencaoAtiva: 94,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 117,
      nomeUsuario: "Bruno Lima",
      horario: "2026-11-28",
      cargo: "DevOps Engineer",
      popularidade: 93,
      descricao: "Automatizar processos de integração e entrega reduz tarefas repetitivas e aumenta a confiabilidade das implantações.",
      img: "/img/post-devops.jpg",
      tags: ["DevOps", "Docker", "CICD"],
    }
  ],
  img: "/img/Bruno.Lima.jpg",
},
{
  id: "18",
  nome: "Larissa Mendes",
  email: "larissa.mendes@example.com",
  localizacao: "Recife, Brasil",
  empresa: "DataMind",
  descricao: "Cientista de Dados interessada em inteligência artificial, aprendizado de máquina e análise de grandes volumes de dados.",
  identificacao: ["Cientista de Dados", "Python", "Machine Learning", "IA"],
  posts: 67,
  seguidores: 1920,
  projetos: 4,
  engajamento: {
    interacoesPositivas: 91,
    compartilhamentos: 86,
    retencaoAtiva: 89,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 118,
      nomeUsuario: "Larissa Mendes",
      horario: "2026-11-29",
      cargo: "Cientista de Dados",
      popularidade: 91,
      descricao: "Modelos de aprendizado de máquina precisam de dados de qualidade e validação cuidadosa para gerar resultados confiáveis.",
      img: "/img/post-datascience.jpg",
      tags: ["Python", "MachineLearning", "IA"],
    }
  ],
  img: "/img/Larissa.Mendes.jpg",
},
{
  id: "19",
  nome: "Thiago Nascimento",
  email: "thiago.nascimento@example.com",
  localizacao: "São Paulo, Brasil",
  empresa: "Enterprise Systems",
  descricao: "Desenvolvedor Backend especializado em aplicações Java, integração de sistemas e construção de serviços corporativos.",
  identificacao: ["Desenvolvedor Backend", "Java", "Spring Boot", "APIs REST"],
  posts: 156,
  seguidores: 2670,
  projetos: 10,
  engajamento: {
    interacoesPositivas: 96,
    compartilhamentos: 92,
    retencaoAtiva: 95,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 119,
      nomeUsuario: "Thiago Nascimento",
      horario: "2026-11-27",
      cargo: "Desenvolvedor Backend",
      popularidade: 96,
      descricao: "Boas práticas de desenvolvimento tornam os serviços mais previsíveis, testáveis e fáceis de manter.",
      img: "/img/post-java.jpg",
      tags: ["Java", "SpringBoot", "Backend"],
    }
  ],
  img: "/img/Thiago.Nascimento.jpg",
},
{
  id: "20",
  nome: "Isabela Rocha",
  email: "isabela.rocha@example.com",
  localizacao: "Florianópolis, Brasil",
  empresa: "AgileWay",
  descricao: "Gerente de Produto com foco em estratégia, descoberta de oportunidades e construção de produtos orientados às necessidades dos usuários.",
  identificacao: ["Gerente de Produto", "Product Management", "Agilidade", "Estratégia"],
  posts: 102,
  seguidores: 2140,
  projetos: 3,
  engajamento: {
    interacoesPositivas: 94,
    compartilhamentos: 88,
    retencaoAtiva: 91,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 120,
      nomeUsuario: "Isabela Rocha",
      horario: "2026-11-27",
      cargo: "Gerente de Produto",
      popularidade: 94,
      descricao: "Um bom produto nasce da combinação entre entendimento dos usuários, estratégia e execução consistente.",
      img: "/img/post-product-management.jpg",
      tags: ["Produto", "Estratégia", "Agilidade"],
    }
  ],
  img: "/img/Isabela.Rocha.jpg",
  },
  {
  id: "21",
  nome: "Vinicius Almeida",
  email: "vinicius.almeida@example.com",
  localizacao: "Rio de Janeiro, Brasil",
  empresa: "TechSolutions",
  descricao: "Desenvolvedor Full Stack com experiência em tecnologias modernas e abordagens de desenvolvimento ágil.",
  identificacao: ["Desenvolvedor Full Stack", "JavaScript", "React", "Node.js"],
  posts: 85,
  seguidores: 1560,
  projetos: 7,
  engajamento: {
    interacoesPositivas: 92,
    compartilhamentos: 85,
    retencaoAtiva: 88,
  },
  links: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
  postagens: [
    {
      id: 121,
      nomeUsuario: "Vinicius Almeida",
      horario: "2026-11-28",
      cargo: "Desenvolvedor Full Stack",
      popularidade: 92,
      descricao: "A programação moderna permite criar aplicações mais eficientes e com melhor experiência do usuário.",
      img: "/img/post-fullstack.jpg",
      tags: ["JavaScript", "React", "Node.js"],
    }
  ],
  img: "/img/Vinicius.Almeida.jpg",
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
