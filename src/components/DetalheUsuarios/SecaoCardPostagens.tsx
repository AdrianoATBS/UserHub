import { FaHeart } from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";
import { FaRegBookmark } from "react-icons/fa";

export default function SecaoFiltroPublicacoes() {
    return(
        <section className="w-full flex flex-col justify-center gap-4 border border-[#BFC9C2]/40  mt-4 rounded-lg">
                <div className="p-4">

                    <div className="w-full flex gap-4">
                        <div className="w-22 h-10 bg-verde-principal rounded-lg sm:w-15 "></div>
                        <div className="w-full flex flex-col gap-1 ">
                            <h3 className="text-[#320F22] text-sm font-semibold">Beatriz Mendes</h3>
                            <p className="text-[#404944] text-xs">Há 2 horas</p>
                        </div>
                        <div className="bg-[#FFE0EC] border border-[#BFC9C2]/40 rounded-lg p-2 w-40 ">
                            <p className="text-[#320F22] text-xs font-semibold">Design System</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-[#320F22] text-sm"> 
                            Acabei de finalizar a nova suíte de
                            componentes interativos para nosso design
                            kit Candy! 🎨✨ Foco em acessibilidade com
                            altíssimo contraste, paleta alegre e
                            microinterações táteis de mola. Confiram o
                            preview da paleta e prototipagem:
                        </p>
                        <div className="w-full h-48 border-2 border-[#BFC9C2]/40 rounded-lg mt-2"></div>
                    </div>

                    <div className="w-full flex justify-center gap-4 text-verde-principal text-xs 
                    font-semibold mt-4">
                        <div className="bg-[#FFF0F4] border-2 border-[#BFC9C2]/40 rounded-lg p-2">
                            <p>#UIUX</p>
                        </div>
                        <div className="bg-[#FFF0F4] border-2 border-[#BFC9C2]/40 rounded-lg p-2">
                            <p>#CandyDesign</p>
                        </div>
                        <div className="bg-[#FFF0F4] border-2 border-[#BFC9C2]/40 rounded-lg p-2">
                            <p>#DesignTokens</p>
                        </div>
                    </div>
                </div>

                <div className="w-full flex justify-between items-center gap-4 bg-[#FFF0F4] h-20 p-4 
                rounded-b-lg  border-t border-[#BFC9C2]/30">
                    <div className="flex gap-2  items-center flex-nowrap">
                        <FaHeart className="text-verde-principal text-lg" />
                        <span className="text-verde-principal text-xs font-semibold">128 Curtidas</span>
                         <FiMessageSquare className="text-[#404944] text-lg" />
                        <span className="text-[#404944] text-xs font-semibold">24 Comentários</span>
                    </div>
                    <FaRegBookmark className="text-verde-principal text-lg" />
                </div>
        </section>
    )
}