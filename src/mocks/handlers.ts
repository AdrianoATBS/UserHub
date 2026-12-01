import {buscarUsuarioPorIdHandlers} from "./handlers/buscarUsuarioPorIdHandlers";
import { userHandlers } from "./handlers/userHandlers";
export const handlers = [
    ...userHandlers,
    ...buscarUsuarioPorIdHandlers
]