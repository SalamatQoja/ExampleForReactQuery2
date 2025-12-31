import type{ EmployeeRole } from "../types/employe/emplpyee";

export  const ROLE_CREATE_MAP: Record<EmployeeRole, EmployeeRole[]> = {
    superadmin: ["store_admin", "seller"],
    store_admin: ["seller"],
    seller: [],
};

