interface SecaoFiltroPublicacoesProps {
    handleFiltroPostagens: (filtro: string) => void;
    filtroPostagens: string;
}
export default function SecaoFiltroPublicacoes({ handleFiltroPostagens, filtroPostagens }: SecaoFiltroPublicacoesProps) {
    
    return(
        <section className="w-full flex items-center gap-4 border border-[#BFC9C2]/40 p-4 mt-4 rounded-lg">
                <div className="w-4 h-4 bg-verde-principal rounded-full"></div>
                <h3 className="text-[#320F22] font-semibold text-sm ">Feed de Publicações Recentes</h3>
                <div className="flex gap-4 justify-end items-center w-full">
                    
                    <div className={`cursor-pointer p-2 rounded-lg border-2 
                     ${filtroPostagens === "populares" ? "bg-verde-leve  border-[#91D4B8] " :
                         "bg-[#FFF0F4]  border-[#BFC9C2]/30  "}`}>
                            <button onClick={() => handleFiltroPostagens("populares")} 
                            className={` cursor-pointer${filtroPostagens === "populares" ? " text-[#002116]" : "text-[#404944]"}`}>
                                Mais Populares
                        </button>
                       
                    </div>
                    <div className={`cursor-pointer p-2 rounded-lg border-2 
                    ${filtroPostagens === "recentes" ? "bg-verde-leve border-[#91D4B8]" 
                    :"bg-[#FFF0F4] border-[#BFC9C2]/30 "}`}>
                        <button onClick={() => handleFiltroPostagens("recentes")} 
                        className={`cursor-pointer ${filtroPostagens === "recentes" ? " text-[#002116]" : "text-[#404944]"}`}>
                                Mais Recentes
                        </button>
                    </div>
                    
                </div>
        </section>
    )
}