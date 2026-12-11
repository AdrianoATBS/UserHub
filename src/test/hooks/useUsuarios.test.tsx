import {describe, it, expect} from "vitest";
import { useUsuarios } from "../../hooks/useUsuarios";
import { renderHook, waitFor } from "@testing-library/react";

describe("useUsuarios", () => {
    it("Deve buscar e retornar os usuarios da API", async () => {
        const { result } = renderHook(() => useUsuarios());
        await waitFor(() => {
            expect(result.current.usuarios).toHaveLength(21);
        })
    })
})