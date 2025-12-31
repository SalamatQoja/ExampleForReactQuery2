import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ClientsListResponse } from "../types/clients/types";
import { createClientsApi, deleteClientsApi, getFetchClientsApi } from "../service/service";


export function useClientsQuery(params: {
    page: number;
    search?: string
}) {
    return useQuery<ClientsListResponse>({
        queryKey: ["clients", params],
        queryFn: () => getFetchClientsApi(params),
        staleTime: 5000
    });
}

export function useCreateClientsMutation(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createClientsApi,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["clients"]});
        },
    });
}

export function useDeleteClientsMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteClientsApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["clients"] });
        },
    });
}
