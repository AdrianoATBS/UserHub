"use client"
import { SecaoCardPostagens, SecaoEngajamentoPerfil, SecaoFiltroPublicacoes, SecaoInformacoesUsuario, SecaoRedesSociais, SecaoTopo } from "../../components/DetalheUsuarios";
import { useUsuarioPorId } from "../../hooks/useUsuarioPorId";
import {useState} from "react";
export default function DetalheDoUsuario() {

    const [filtroPostagens, setFiltroPostagens] = useState("populares");

    const handleFiltroPostagens =(filtro: string) => {
        setFiltroPostagens(filtro);
    }

    const usuarioId = useUsuarioPorId();

    if(!usuarioId.usuario) {
        return <p>Carregando...</p>
    }

    return(
        <main className="w-full min-h-screen p-4">
            <SecaoTopo />
            {usuarioId && <SecaoInformacoesUsuario usuario={usuarioId.usuario} />}
            <SecaoFiltroPublicacoes  handleFiltroPostagens={handleFiltroPostagens} filtroPostagens={filtroPostagens} />
            {usuarioId && <SecaoCardPostagens usuario={usuarioId.usuario} filtro={filtroPostagens} />}
            {usuarioId && <SecaoEngajamentoPerfil usuario={usuarioId.usuario} />}
            {usuarioId && <SecaoRedesSociais usuario={usuarioId.usuario} />}
        </main>
    )
}