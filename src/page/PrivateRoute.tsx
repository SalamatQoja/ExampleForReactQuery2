import type { JSX } from "@emotion/react/jsx-runtime";
import { Navigate } from "react-router";


export default function PrivateRoute({ children }: { children: JSX.Element }) {
    const access = localStorage.getItem("access");
    return access ? children : <Navigate to="/login" replace />
}