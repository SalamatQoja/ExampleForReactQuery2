import {  useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { EmployeesListResponse } from "../types/employe/emplpyee";
import { CreateEmployeeApi, deleteEmployeesApi, getFetchEmployeesApi } from "../service/service";


export function useEmployeeQuery(params: {
    page: number;
    search?: string;
}) {
    return useQuery<EmployeesListResponse>({
        queryKey: ["employees", params],
        queryFn: () => getFetchEmployeesApi(params),
        staleTime: 5_000
    });
    
}

export function useCreateEmployeesMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: CreateEmployeeApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["employees"],
            });
        },
    });
}

export function useDeleteEmployeesMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteEmployeesApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["employees"] });
        },
    });
}
