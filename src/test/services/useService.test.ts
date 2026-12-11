import { describe,it, expect  } from "vitest";
import { server } from "../../test/server";
import { useError } from "../../mocks/handlers/useError";
import { userService } from "../../services/userService";
describe("userService", () => {
    it("Verifica se o serviço lança um erro quando API retornar um erro", async () =>{
        server.use(...useError)

        await expect(userService()).rejects.toThrow("Falha ao buscar os usuários")
    }) 
})