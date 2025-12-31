export interface CreateclientPayload {
    phone_number: string;
    full_name?: string | null;
    amount?: number;
    store?: number | null;
}

export interface GlobalSummary {
    purchases_count: number;
    total_spent: number;
}

export interface ClientResponse {
    id: number;
    full_name: string;
    phone_number: string;
    global_summary?: GlobalSummary,
    stores?: [
        {
            id: number;
            name: string;
            current_bonuses: number;
            purchase_count: number;
            total_spent: number;
        }
    ];
}

export interface PaginatedClientResult<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export interface ClearBonusesPayload {
    store_id: number;
}

export interface ClearBonusesResponse {
    success?: boolean;
    store?: string;
    bonuses_reset?: boolean;
}

export type ClientsListResponse = PaginatedClientResult<ClientResponse>