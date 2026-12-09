"use client"
import { Titulo, Filtro, CardUsuario } from "../../components/BuscarUsuario";
import { useUsuarios}  from "../../hooks/useUsuarios";
import { useState } from "react";

export default function BuscaDeUsuarios() {

    const  usuarios = useUsuarios();
    
    const [dadosDigitados, setDadosDigitados] = useState("");

    const usuariosFiltrados =  usuarios.usuarios.filter((usuario) => {
         return usuario.nome.toLowerCase().includes(dadosDigitados.toLowerCase())
    });

    const handleDadosDigitados = (dados: string) => {
        setDadosDigitados(dados);
    }

    return(
        <main className="w-full min-h-screen  ">
            <section className="bg-linear-to-r from-[#F5F0E6] to-verde-leve/50  ">
                <Titulo />
                <Filtro handleDadosDigitados={handleDadosDigitados} usuarios={usuariosFiltrados} />
            </section>

            <section className="bg-[#F5F0E6]">
                <CardUsuario usuarios={usuariosFiltrados}/>
            </section>

        </main>
    )
}