import axios, { AxiosError } from "axios";
import type { RefreshResponse } from "../types/authSide/auth";

export const BASE_URL = import.meta.env.VITE_APP_BASE_URL || "https://xaliq-danaligi.uz:8000";

export const api = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": "application/json" },
});

function getAccess() {
    return localStorage.getItem("accessToken")
}

function getRefresh() {
    return localStorage.getItem("refreshToken")
}

export function saveTokens(access?: string, refresh?: string) {
    if (access) localStorage.setItem("accessToken", access);
    if (refresh) localStorage.setItem("refreshToken", refresh);
}

export function ClearTokens() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
}

async function refreshTokenRequest(refresh: string): Promise<RefreshResponse> {
    const payload: RefreshResponse = {
        refresh,
        user: null,
        access: ""
    };
    console.log("payload", payload);
    const res = await axios.post<RefreshResponse>(`${BASE_URL}/game-api/token/refresh/`, payload);
    return res.data;
    console.log("res", res);
}

let refreshPromise: Promise<RefreshResponse> | null = null;

api.interceptors.request.use((config) => {
    const access = getAccess();
    if (access) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${access}`;
    }
    return config;
})

api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest: any = error.config;

        if (error.response?.status != 401) return Promise.reject(error);
        const refresh = getRefresh();
        if (!refresh) {
            ClearTokens();
            return Promise.reject(error);
        }

        if(!refreshPromise) {
            refreshPromise = refreshTokenRequest(refresh)
            .then((data) => {
                saveTokens(data.access, data.refresh);
                return data;
            })
            .finally(() => {
                refreshPromise = null;
            });
        }

        try{
            const data = await refreshPromise;
            originalRequest.headers.Authorization = `Bearer ${data.access}`;
            return api(originalRequest);
        }catch(error) {
            ClearTokens();
            return Promise.reject(error);
        }
    }
)