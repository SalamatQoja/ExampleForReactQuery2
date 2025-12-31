export interface StorePayload {
    name: string;
    address: string;
}

export interface StoreResponse {
    id: number;
    name: string;
    address: string;
    created_at: string; // ISO
    can_purchase: boolean;
}

export interface PaginatedStoreResult<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export type StorelistResponse = PaginatedStoreResult<StoreResponse>;