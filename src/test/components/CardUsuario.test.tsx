import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { CardUsuario } from "../../components/BuscarUsuario";
describe("CardUsuario", () => {
    it("Verificando se o card do usuário está renderizando corretamente", () => {
        const usuarioFalsos = [{
            id: 1,
            nome: "John Doe",
            username: "johndoe",
            email: "john.doe@example.com",
            cargo: "Desenvolvedor",
            especialidade: "Frontend",
            projetos: 5,
            img: "https://example.com/john-doe.jpg"
        }];
        render(
            <MemoryRouter>
                <CardUsuario usuarios={usuarioFalsos} />
            </MemoryRouter>
        );

        expect(screen.getByText("John Doe")).toBeInTheDocument();
        expect(screen.getByText(/john\.doe@example\.com/i)).toBeInTheDocument();
        expect(screen.getByText("Frontend")).toBeInTheDocument();
        expect(screen.getByText("• 5 Projetos")).toBeInTheDocument();

       
    })
});