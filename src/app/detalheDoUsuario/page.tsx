"use client"
import SecaoInformacoesUsuario from "../../components/DetalheUsuarios/SecaoInformacoesUsuario";
import SecaoTopo from "../../components/DetalheUsuarios/SecaoTopo";
import SecaoFiltroPublicacoes from "../../components/DetalheUsuarios/SecaoFiltroPublicacoes";
import SecaoCardPostagens from "../../components/DetalheUsuarios/SecaoCardPostagens";
import SecaoEngajamentoPerfil from "../../components/DetalheUsuarios/SecaoEngajamentoPerfil";
import SecaoRedesSociais from "../../components/DetalheUsuarios/SecaoRedesSociais";
import { useState, useEffect } from "react";
import type { BuscarUsuarioPorId } from "../../types/BuscarUsuarioPorId";
import { buscarUsuarioPorId } from "../../services/buscarUsuarioPorId";
import { useParams } from "react-router-dom";
export default function DetalheDoUsuario() {
    const [usuario, setUsuario] = useState<BuscarUsuarioPorId | null >(null);
    const { id } = useParams();
    useEffect(() => {
        if (!id) return;    
        async function fetchUsuario(userId: string) {
            try {
                const dados = await buscarUsuarioPorId(userId);
                setUsuario(dados);
            } catch (error) {
                console.error(error);
            }
        }
        fetchUsuario(id);
    },[id]);
    
    return(
        <main className="w-full min-h-screen p-4">
            <SecaoTopo />
            {usuario && <SecaoInformacoesUsuario usuario={usuario} />}
            <SecaoFiltroPublicacoes />
            {usuario && <SecaoCardPostagens usuario={usuario} />}
            {usuario && <SecaoEngajamentoPerfil usuario={usuario} />}
            {usuario && <SecaoRedesSociais usuario={usuario} />}
        </main>
    )
}