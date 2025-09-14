import { Navigate } from 'react-router-dom';
import type {JSX} from "react";

// Простой guard: если нет токена — уводим на /login.
// За 3 часа этого достаточно.
export function PrivateRoute({ authed, children }: { authed: boolean; children: JSX.Element }) {
    return authed ? children : <Navigate to="/login" replace />;
}
