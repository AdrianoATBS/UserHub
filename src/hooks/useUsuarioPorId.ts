import { useEffect, useState } from "react";
import type { BuscarUsuarioPorId } from "../types/BuscarUsuarioPorId";
import { buscarUsuarioPorId } from "../services/buscarUsuarioPorId";
import { useParams } from "react-router-dom";
export function useUsuarioPorId() {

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

    return { usuario, setUsuario };
}