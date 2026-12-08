import type { BuscarUsuarioPorId } from "../types/BuscarUsuarioPorId";
export function calculoEngajamento({usuario}: {usuario: BuscarUsuarioPorId}) {
    const numeroDoMeioGrafico= usuario.engajamento.interacoesPositivas + 
    usuario.engajamento.compartilhamentos;

    const interacoes = usuario.engajamento.interacoesPositivas;
    const compartilhamentos = usuario.engajamento.compartilhamentos;
    const retencao = usuario.engajamento.retencaoAtiva;

    const limiteInteracoes = interacoes;
    const limiteCompartilhamentos = interacoes + compartilhamentos;
    const limiteRetencao = interacoes + compartilhamentos + retencao;
    
    return {
        numeroDoMeioGrafico,
        limiteInteracoes,
        limiteCompartilhamentos,
        limiteRetencao
    }
}