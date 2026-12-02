import { useEffect, useState } from "react";
import type { Usuario } from "../types/Usuario";
import { userService } from "../services/userService";
export function useUsuarios() {

    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    
    useEffect(() => {
        async function fetchUsuarios() {
            try {
                const dados = await userService();
                setUsuarios(dados);
            } catch (error) {
                console.error(error);
            }
        }
        fetchUsuarios();
    }, []);
   
    return { usuarios, setUsuarios };
}