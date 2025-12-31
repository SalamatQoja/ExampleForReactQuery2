import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "../service/service";
import type { LoginPayload, LoginResponse } from "../types/authSide/auth";

export function useLoginMutation() {
    return useMutation<LoginResponse, Error, LoginPayload>({
        mutationFn: (body) => loginRequest(body),
    });
}
