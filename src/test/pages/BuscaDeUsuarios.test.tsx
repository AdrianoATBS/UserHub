import { describe, it, expect} from "vitest"
import { render, screen } from "@testing-library/react"
import BuscaDeUsuarios from "../../app/buscaDeUsuarios/page"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
describe("BuscaDeUsuarios", () => {
    it("Verificando se a está conseguindo buscar os usuarios", async () => {
        const usuario = userEvent.setup();
        render(
            <MemoryRouter>
                <BuscaDeUsuarios />
            </MemoryRouter>
        );
        const campoNome = screen.getByLabelText(/buscar usuário/i);
        
        await usuario.type(campoNome, "John Doe");
        
        await screen.findByText("John Doe");

        expect(screen.getByText("John Doe")).toBeInTheDocument();
        expect(screen.queryByText("Jane Smith")).not.toBeInTheDocument();
       
    })
})