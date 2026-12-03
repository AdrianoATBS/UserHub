import { FaHeart } from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";
import { FaRegBookmark } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa";
import { useClick } from "../../hooks/useClick";
import type { BuscarUsuarioPorId } from "../../types/BuscarUsuarioPorId";
export default function SecaoCardPostagens({usuario} : {usuario: BuscarUsuarioPorId}) {
    
    const {like, salvo, handleClickLike, handleClickSalvo} = useClick();

    const curtido = like ? <FaHeart className="text-verde-principal text-lg cursor-pointer " /> 
    : <FaRegHeart className="text-verde-principal text-lg cursor-pointer" />;
    const salvado = salvo ? <FaBookmark className="text-verde-principal text-lg cursor-pointer" /> 
    : <FaRegBookmark className="text-verde-principal text-lg cursor-pointer" />;

    return(
        <section className="w-full flex flex-col justify-center gap-4 border border-[#BFC9C2]/40  mt-4 rounded-lg">
                <div className="p-4">

                    <div className="w-full flex gap-4">
                        <div className="w-22 h-10 bg-verde-principal rounded-lg sm:w-15 "></div>
                        <div className="w-full flex flex-col gap-1 ">
                            <h3 className="text-[#320F22] text-sm font-semibold">{usuario.postagens.nomeUsuario}</h3>
                            <p className="text-[#404944] text-xs">{usuario.postagens.horario}</p>
                        </div>
                        <div className="bg-[#FFE0EC] border border-[#BFC9C2]/40 rounded-lg p-2 w-40 ">
                            <p className="text-[#320F22] text-xs font-semibold">{usuario.postagens.cargo}</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-[#320F22] text-sm"> 
                           {usuario.postagens.descricao}
                        </p>
                        <div className="w-full h-48 border-2 border-[#BFC9C2]/40 rounded-lg mt-2">{
                        usuario.postagens.img}</div>
                    </div>

                    <div className="w-full flex justify-center gap-4 text-verde-principal text-xs 
                    font-semibold mt-4">
                        {usuario.postagens.tags.map((tag, index) => (
                            <div key={index} className="bg-[#FFF0F4] border-2 border-[#BFC9C2]/40 rounded-lg p-2">
                                <p className="text-verde-principal text-xs font-semibold">{tag}</p>
                            </div>   
                        ))}
                    </div>
                </div>

                <div className="w-full flex justify-between items-center gap-4 bg-[#FFF0F4] h-20 p-4 
                rounded-b-lg  border-t border-[#BFC9C2]/30">
                    <div className="flex gap-2  items-center flex-nowrap">
                        <button onClick={handleClickLike}>
                            {curtido}
                        </button>
                        <span className="text-verde-principal text-xs font-semibold">128 Curtidas</span>
                         <FiMessageSquare className="text-[#404944] text-lg" />
                        <span className="text-[#404944] text-xs font-semibold">24 Comentários</span>
                    </div>
                    <button onClick={handleClickSalvo}>
                        {salvado}
                    </button>
                   
                </div>
        </section>
    )
}