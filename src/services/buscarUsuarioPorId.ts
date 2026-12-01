export async function buscarUsuarioPorId(id: string) {
    const response = await fetch(`/users/${id}`);
    if(!response.ok){
        throw new Error('Falha ao buscar o usuário');
    }
    const dados = await response.json();
    return dados;
}