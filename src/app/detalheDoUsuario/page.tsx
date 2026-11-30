import SecaoInformacoesUsuario from "../../components/DetalheUsuarios/SecaoInformacoesUsuario";
import SecaoTopo from "../../components/DetalheUsuarios/SecaoTopo";
import SecaoFiltroPublicacoes from "../../components/DetalheUsuarios/SecaoFiltroPublicacoes";
import SecaoCardPostagens from "../../components/DetalheUsuarios/SecaoCardPostagens";
import SecaoEngajamentoPerfil from "../../components/DetalheUsuarios/SecaoEngajamentoPerfil";

export default function DetalheDoUsuario() {
    return(
        <main className="w-full min-h-screen p-4">
            <SecaoTopo />
            <SecaoInformacoesUsuario />
            <SecaoFiltroPublicacoes />
            <SecaoCardPostagens />
            <SecaoEngajamentoPerfil />
        </main>
    )
}