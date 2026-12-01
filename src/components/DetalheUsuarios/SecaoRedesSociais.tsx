import { IoMdShare } from "react-icons/io";
import type { BuscarUsuarioPorId } from "../../types/BuscarUsuarioPorId";
export default function SecaoRedesSociais({ usuario }: { usuario: BuscarUsuarioPorId }) {
    return(
        <section className="w-full flex flex-col gap-4 border border-[#BFC9C2]/40 mt-4 rounded-lg p-4">
                <div className="flex gap-2 items-center ">
                    <IoMdShare className="text-verde-principal text-2xl" />
                    <h2 className="text-[#320F22] font-semibold">Redes Sociais</h2>
                </div>
               
                <div className="flex items-center gap-4 bg-[#FFF0F4] border border-[#BFC9C2]/30 rounded-lg p-4">
                    <div className="bg-verde-principal/10 py-2 px-3 rounded-lg
                     text-verde-principal font-bold text-sm">IN</div>
                    <div className="flex flex-col gap-1">
                        <h4 className="text-[#320F22] text-sm font-semibold">LinkedIn</h4>
                        <p className="text-[#404944] text-xs">{usuario.links.linkedin}</p>
                    </div>
                </div>
               
                <div className="flex items-center gap-4 bg-[#FFF0F4] border border-[#BFC9C2]/30 rounded-lg p-4">
                    <div className="bg-verde-principal/10 py-2 px-3 rounded-lg
                     text-verde-principal font-bold text-sm">Gh</div>
                    <div className="flex flex-col gap-1">
                        <h4 className="text-[#320F22] text-sm font-semibold">GitHub</h4>
                        <p className="text-[#404944] text-xs">{usuario.links.github}</p>
                    </div>
                </div>
                
                <div className="flex items-center gap-4 bg-[#FFF0F4] border border-[#BFC9C2]/30 rounded-lg p-4">
                    <div className="bg-verde-principal/10 py-2 px-3 rounded-lg
                     text-verde-principal font-bold text-sm">Inst</div>
                    <div className="flex flex-col gap-1">
                        <h4 className="text-[#320F22] text-sm font-semibold">Instagram</h4>
                        <p className="text-[#404944] text-xs">{usuario.links.instagram}</p>
                    </div>
                </div>
        </section>
    )
}