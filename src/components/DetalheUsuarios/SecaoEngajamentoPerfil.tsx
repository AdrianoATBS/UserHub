import { MdPieChartOutline } from "react-icons/md";
import type { BuscarUsuarioPorId } from "../../types/BuscarUsuarioPorId";
export default function SecaoEngajamentoPerfil({ usuario }: { usuario: BuscarUsuarioPorId }) {
    
    const engajamentoCores = usuario.engajamento.interacoesPositivas + 
    usuario.engajamento.compartilhamentos;

    const interacoes = usuario.engajamento.interacoesPositivas;
    const compartilhamentos = usuario.engajamento.compartilhamentos;
    const retencao = usuario.engajamento.retencaoAtiva;

    const limiteInteracoes = interacoes;
    const limiteCompartilhamentos = interacoes + compartilhamentos;
    const limiteRetencao = interacoes + compartilhamentos + retencao;
    
    return(
        <section className="w-full flex flex-col  gap-4 border border-[#BFC9C2]/40 
         mt-4 rounded-lg p-4">
            <div className="flex gap-2">
                <MdPieChartOutline className="text-verde-principal text-2xl" />
                <h2 className="text-[#320F22] font-semibold">Engajamento do Perfil</h2>
            </div>

            <div className="flex gap-4 items-center">
                <div className="flex gap-2 relative">
                    <div style={{
                        background: `conic-gradient(
                           var(--color-verde-principal) 0% ${limiteInteracoes}%,
                            #606200 ${limiteInteracoes}% ${limiteCompartilhamentos}%,
                            #707974 ${limiteCompartilhamentos}% ${limiteRetencao}%,
                            #BFC9C2 ${limiteRetencao}% 100%
                        )`
                    }} 
                    className="w-25 h-25 rounded-full"></div>
                    
                    <div className="w-20 h-20 bg-fundo-card rounded-full absolute
                     top-2.5 left-2.5">
                        <p className="text-verde-principal absolute top-1/2 left-1/2 
                        transform -translate-x-1/2 -translate-y-1/2">{engajamentoCores.toFixed(0)}</p>
                     </div>
                </div>

                <div className="flex flex-col gap-2 text-[#404944] text-xs">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-verde-principal rounded-full"></div>
                        <p>Interações Positivas {usuario.engajamento.interacoesPositivas}%</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#606200] rounded-full"></div>
                        <p >Compartilhamentos {usuario.engajamento.compartilhamentos}%</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#707974] rounded-full"></div>
                        <p>Retenção Ativa {usuario.engajamento.retencaoAtiva}%</p>
                    </div>
                </div>

            </div>
                <div className="flex flex-col gap-2 ">
                    <div className="flex justify-between items-center gap-2 ">
                        <p className="text-xs text-[#404944] ">Taxa de Resposta</p>
                        <p className="text-xs text-[#320F22] ">98% (menos de 15m)</p>
                    </div>
                    <div className="w-full h-2 bg-linear-to-r from-verde-principal  from-98%
                     to-[#BFC9C2] to-0% rounded-full"></div>
                </div>
        </section>
    )
}