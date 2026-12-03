import { FaHeart } from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";
import { FaRegBookmark } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa";
import { useClick } from "../../hooks/useClick";
import type { BuscarUsuarioPorId } from "../../types/BuscarUsuarioPorId";

export default function SecaoCardPostagens({usuario, filtro} :
     {usuario: BuscarUsuarioPorId, filtro: string}) {
    
    const {like, salvo, handleClickLike, handleClickSalvo} = useClick();
    
    const obterPostagensFiltradas = (filtro: string) => {
        
        if(filtro === "populares") {
            const filtroPopulares = 
            [...usuario.postagens].sort((a, b) => b.popularidade - a.popularidade);
            console.log("Antes", usuario.postagens.map(postagem => postagem.popularidade));
            console.log("Depois", filtroPopulares.map(postagem => postagem.popularidade));
            return filtroPopulares;
        
        } else if(filtro === "recentes") {
            const filtrarRecentess = 
            [...usuario.postagens].sort((a, b) => new Date(b.horario).getTime() - new Date(a.horario).getTime());
            return filtrarRecentess;
        }
        
    }
        const curtido = like ? <FaHeart className="text-verde-principal text-lg cursor-pointer " /> 
        : <FaRegHeart className="text-verde-principal text-lg cursor-pointer" />;
        const salvado = salvo ? <FaBookmark className="text-verde-principal text-lg cursor-pointer" /> 
        : <FaRegBookmark className="text-verde-principal text-lg cursor-pointer" />;


    return(
        <section className="w-full flex flex-col justify-center gap-4 border border-[#BFC9C2]/40  mt-4 rounded-lg">
                {obterPostagensFiltradas(filtro)?.map((postagem) => (
                <div key={postagem.id}>

                    <div className="w-full flex gap-4 mt-10 p-4">
                        <div className="w-22 h-10 bg-verde-principal rounded-lg sm:w-15 "></div>
                        
                        <div className="w-full flex flex-col gap-1 ">
                            <h3 className="text-[#320F22] text-sm font-semibold">{postagem.nomeUsuario}</h3>
                            <p className="text-[#404944] text-xs">{postagem.horario}</p>
                        </div>
                        <div className="bg-[#FFE0EC] border border-[#BFC9C2]/40 rounded-lg p-2 w-40 ">
                            <p className="text-[#320F22] text-xs font-semibold">{postagem.cargo}</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-[#320F22] text-sm"> 
                        {postagem.descricao}
                        </p>
                        <div className="w-full h-48 border-2 border-[#BFC9C2]/40 rounded-lg mt-2">{
                            postagem.img}</div>
                    </div>

                    <div className="w-full flex justify-center gap-4 text-verde-principal text-xs 
                    font-semibold mt-4">
                        {postagem.tags.map((tag, index) => (
                            <div key={index} className="bg-[#FFF0F4] border-2 border-[#BFC9C2]/40 rounded-lg p-2">
                                <p className="text-verde-principal text-xs font-semibold">{tag}</p>
                            </div>   
                        ))}
                    </div>

                <div className="w-full flex justify-between items-center gap-4 bg-[#FFF0F4] h-20 p-4 
                rounded-b-lg  border-t border-[#BFC9C2]/30 mt-5"> 
                    <div className="flex gap-2  items-center flex-nowrap">
                        <button onClick={handleClickLike}>
                            {curtido} 
                        </button>
                        <span className="text-verde-principal text-xs font-semibold">{postagem.popularidade}</span>
                        <FiMessageSquare className="text-[#404944] text-lg" />
                        <span className="text-[#404944] text-xs font-semibold">24 Comentários</span>
                    </div>
                    <button onClick={handleClickSalvo}>
                        {salvado}
                    </button>
                </div>
                </div>
                ))}

        </section>
    )
}