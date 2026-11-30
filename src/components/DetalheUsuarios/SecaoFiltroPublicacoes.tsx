export default function SecaoFiltroPublicacoes() {
    return(
        <section className="w-full flex items-center gap-4 border border-[#BFC9C2]/40 p-4 mt-4 rounded-lg">
                <div className="w-4 h-4 bg-verde-principal rounded-full"></div>
                <h3 className="text-[#320F22] font-semibold text-sm ">Feed de Publicações Recentes</h3>
                <div className="flex gap-4">
                    <div className="bg-verde-leve border-2 border-[#91D4B8] p-2 rounded-lg">
                        <p className="text-center text-[#002116] font-semibold text-xs">Mais Populares</p>
                    </div>
                    <div className="bg-[#FFF0F4] border-2 border-[#BFC9C2]/30 p-2 rounded-lg">
                        <p className="text-center text-[#404944] font-semibold text-xs">Mais Recentes</p>
                    </div>
                </div>
        </section>
    )
}