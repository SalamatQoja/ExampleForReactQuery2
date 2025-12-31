import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CreateStoreApi, deleteStoreApi, getFetchStoresApi } from "../service/service";
import type { StorelistResponse } from "../types/storeSide/types";

export function useStoreQuery(page: number =1){
    return useQuery<StorelistResponse>({
        queryKey: ["stores", page],
        queryFn: () => getFetchStoresApi({page}),
    });
}

export function useCreateStoreMutation(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: CreateStoreApi,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["stores"]});
        },
    });
}

export function useDeleteMutation(){
    const queryClient = useQueryClient();
  
    return useMutation({
        mutationFn: deleteStoreApi,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["stores"]});
            
        },
    });
}

