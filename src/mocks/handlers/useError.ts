import { http, HttpResponse } from "msw";

export const useError = [
    http.get('/users', () => {
        return new HttpResponse(null, { status: 500 })
    })
]