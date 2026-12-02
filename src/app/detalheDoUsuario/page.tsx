"use client"
import { SecaoCardPostagens, SecaoEngajamentoPerfil, SecaoFiltroPublicacoes, SecaoInformacoesUsuario, SecaoRedesSociais, SecaoTopo } from "../../components/DetalheUsuarios";
import { useUsuarioPorId } from "../../hooks/useUsuarioPorId";
export default function DetalheDoUsuario() {

    const usuarioId = useUsuarioPorId();
    if(!usuarioId.usuario) {
        return <p>Carregando...</p>
    }
    return(
        <main className="w-full min-h-screen p-4">
            <SecaoTopo />
            {usuarioId && <SecaoInformacoesUsuario usuario={usuarioId.usuario} />}
            <SecaoFiltroPublicacoes />
            {usuarioId && <SecaoCardPostagens usuario={usuarioId.usuario} />}
            {usuarioId && <SecaoEngajamentoPerfil usuario={usuarioId.usuario} />}
            {usuarioId && <SecaoRedesSociais usuario={usuarioId.usuario} />}
        </main>
    )
}