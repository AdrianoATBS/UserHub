import {describe, it, expect} from "vitest";
import { useUsuarioPorId } from "../../hooks/useUsuarioPorId";
import { renderHook, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
describe("useUsuarioPorId", ( ) => {
    it("Deve retornar os dados do usuario com o id especificado", async() => {
        const { result} = renderHook(() => useUsuarioPorId(), {
            wrapper:({children}) => (
                <MemoryRouter initialEntries={["/usuarios/1"]}>
                    <Routes>
                        <Route path="/usuarios/:id" element={children} />
                    </Routes>
                </MemoryRouter>
            )
        });
        await waitFor(() => {
            expect(result.current.usuario).not.toBeNull();
            expect(result.current.usuario?.id).toBe("1");
        })
    })
})