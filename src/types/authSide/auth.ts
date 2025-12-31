export interface LoginPayload {
    phone_number: string;
    password: string;
}

export interface LoginResponse {
    user: GetCurrentProfile | null;
    refresh: string;
    access: string;
}

export interface RefreshRequest {
    refresh: string;
}

export interface RefreshResponse {
    user: GetCurrentProfile | null;
    access: string;
    refresh?: string;
}

export interface GetCurrentProfile {
    id: number;
    phone_number: string;
    full_name: string | null;
    role: string;
    store: {
        id: number | null;
        name: string;
        address: string;
    };
}
