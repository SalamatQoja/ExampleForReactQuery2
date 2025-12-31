export interface ClientInfo {
    id: number;
    full_name: string | null;
    phone_number: string;
}

export interface StoreInfo {
    id: number;
    name?: string;
    address?: string;
    creared_at?: string;
    can_purchase?: boolean;
}


export interface CreatePurchasesPayload {
    client: number;
    store?: number | null;
    amount: number | string;
}


export interface UpdatePayload {
    name?: string;
    address?: string;
}



export interface PurchasesResponse {
    id: number;
    client: ClientInfo[];
    amount: string;
    created_at: string;
    bonus_awarded: number;
    is_active: boolean;
    created_by: ClientInfo;
    store: StoreInfo[];
}

export interface PaginatedResults<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export type PurchasesListResponse = PaginatedResults<PurchasesResponse>;