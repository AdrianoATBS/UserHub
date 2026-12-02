"use client"
import { Titulo, Filtro, CardUsuario } from "../../components/BuscarUsuario";
import { useUsuarios}  from "../../hooks/useUsuarios";

export default function BuscaDeUsuarios() {

    const  usuarios = useUsuarios();
    
    return(
        <main className="w-full min-h-screen  ">
            <section className="bg-linear-to-r from-[#F5F0E6] to-verde-leve/50  ">
                <Titulo />
                <Filtro />
            </section>

            <section className="bg-[#F5F0E6]">
                <CardUsuario usuarios={usuarios.usuarios}/>
            </section>

        </main>
    )
}