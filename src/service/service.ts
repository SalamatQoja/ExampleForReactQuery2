import type { StorelistResponse, StorePayload, StoreResponse } from "../types/storeSide/types";
import { api, saveTokens, ClearTokens } from "../api/api";
import type { LoginPayload, LoginResponse, RefreshResponse, GetCurrentProfile } from "../types/authSide/auth";
import type { CreateEmployeePayload, EmployeeResponse, EmployeesListResponse, EmployeeRole, StoreInfo } from "../types/employe/emplpyee";
import type { ClientResponse, ClientsListResponse, CreateclientPayload,ClearBonusesPayload, ClearBonusesResponse  } from "../types/clients/types";


export const loginRequest = async (payload: LoginPayload): Promise<LoginResponse> => {
    const res = await api.post<LoginResponse>("/game-api/token/", payload);
    console.log("loginrequest", res);
    return res.data;
};

// export const refreshTokenRequest = async (
//     refresh: string
// ): Promise<RefreshResponse> => {
//     const res = await api.post("/game-api/token/refresh/", { refresh });
//     return res.data;
// };

export async function refreshTokenApi(): Promise<GetCurrentProfile> {
    const refresh = localStorage.getItem("refreshToken");
    if (!refresh) throw new Error("No refresh token");

    const { data } = await api.post<RefreshResponse>(
        "/game-api/token/refresh/",
        { refresh }
    );

    if (data.access) {
        localStorage.setItem("accessToken", data.access);
    }

    if (!data.user) {
        throw new Error("User not returned");
    }

    return data.user;
}

export function doLogin(data: LoginResponse) {
    saveTokens(data.access, data.refresh);
    console.log("dologin", data);
}

export function doLogout() {
    ClearTokens();
}

export const CreateStoreApi = async (payload: StorePayload): Promise<StoreResponse> => {
    const res = await api.post<StoreResponse>("/game-api/stores/", payload);
    console.log("storeapi", res);
    return res.data;
};

export const getFetchStoresApi = async (params: Record<string, any> = {}): Promise<StorelistResponse> => {
    const res = await api.get<StorelistResponse>("/game-api/stores/", { params });
    return res.data;
};

export const deleteStoreApi = async (id: number): Promise<void> => {
    await api.delete(`/game-api/stores/${id}`);
}

export const CreateEmployeeApi = async (payload: CreateEmployeePayload): Promise<EmployeeResponse> => {
    const res = await api.post<EmployeeResponse>("/game-api/employees/", payload);
    return res.data;
};

export interface EmployeesQueryParams {
    page?: number;
    role?: EmployeeRole;
    store?: number;
    search?: string;
}

export const getFetchEmployeesApi = async (params: EmployeesQueryParams = {}): Promise<EmployeesListResponse> => {
    const res = await api.get<EmployeesListResponse>("/game-api/employees/", { params });
    return res.data;
};

export const deleteEmployeesApi = async (id: number): Promise<void> => {
    await api.delete(`/game-api/employees/${id}/`);
}

export async function getStoresApi(
    search?: string,
    page_size = 20
): Promise<StoreInfo[]> {
    const params: Record<string, string | number> = { page_size };
    if (search) params.search = search;

    const { data } = await api.get("/game-api/stores/", { params });

    // API может вернуть либо массив, либо объект с `results`
    if (Array.isArray(data)) return data as StoreInfo[];
    if (data && Array.isArray(data.results)) return data.results as StoreInfo[];
    return [];
}

export const createClientsApi = async(payload: CreateclientPayload): Promise<ClientResponse> => {
    const res = await api.post<ClientResponse>("/game-api/clients/", payload);
    return res.data;
}

export const getFetchClientsApi = async ( params: Record<string, any> = {}): Promise<ClientsListResponse> => {
    const res = await api.get<ClientsListResponse>("/game-api/clients/", { params });
    return res.data;
};

export const deleteClientsApi = async (id: number): Promise<void> => {
    await api.delete(`/game-api/clients/${id}`);
}

export async function clearClientsBonusesApi(payload: ClearBonusesPayload): Promise<ClearBonusesResponse> {
    const { data } = await api.post<ClearBonusesResponse>("/game-api/clients/clear-bonuses/", payload);
    return data;
}

