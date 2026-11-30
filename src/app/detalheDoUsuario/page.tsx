import SecaoInformacoesUsuario from "../../components/DetalheUsuarios/SecaoInformacoesUsuario";
import SecaoTopo from "../../components/DetalheUsuarios/SecaoTopo";
import SecaoFiltroPublicacoes from "../../components/DetalheUsuarios/SecaoFiltroPublicacoes";
export default function DetalheDoUsuario() {
    return(
        <main className="w-full min-h-screen p-4">
            <SecaoTopo />
            <SecaoInformacoesUsuario />
            <SecaoFiltroPublicacoes />
        </main>
    )
}