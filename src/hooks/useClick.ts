import { useState } from "react";

export function useClick(){
    const [like, setLike] = useState(false);
    const [salvo, setSalvo] = useState(false);
    const handleClickLike = () => {
        setLike(prevLike => !prevLike);
        
    }
    const handleClickSalvo = () => {
        setSalvo(prevSalvo => !prevSalvo);
    }
  
    return {like, salvo, handleClickLike, handleClickSalvo}
}