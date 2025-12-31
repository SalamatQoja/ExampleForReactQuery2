export type EmployeeRole = "superadmin" | "store_admin" | "seller";

export interface CreateEmployeePayload {
    phone_number: string;
    full_name?: string | null;
    role: EmployeeRole;
    store?: number | null; // id магазина (если superadmin задаёт) или null
    password?: string;
}

export interface StoreInfo {
    id: number;
    name: string;
    address: string;
    created_at?: string;
    can_purchaes?: boolean;
}

export interface EmployeeResponse {
    id: number;
    phone_number: string;
    full_name: string | null;
    role: EmployeeRole;
    store?: StoreInfo | null;
}

export interface PaginatedResult<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export type EmployeesListResponse = PaginatedResult<EmployeeResponse>;