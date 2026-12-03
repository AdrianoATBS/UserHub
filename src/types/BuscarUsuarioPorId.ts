export type BuscarUsuarioPorId = {
    id: string;
    nome: string;
    email: string;
    localizacao: string;
    empresa: string;
    descricao: string;
    identificacao: string[];
    posts: number;
    seguidores: number;
    projetos: number;
    engajamento: {
        interacoesPositivas: number;
        compartilhamentos: number;
        retencaoAtiva: number;
    }
    links: {
        linkedin: string;
        github: string;
        instagram: string;
    };
    postagens: {
        id: number;
        nomeUsuario: string;
        horario: string;
        cargo: string;
        popularidade: number;
        descricao: string;
        img?: string;
        tags: string[];
    }[];
    img?: string;
}