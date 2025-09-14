import { mockApi } from './mock';
import type {AuthResponse} from '../types/auth';

const TOKEN_KEY = 'token';

export async function login(email: string, password: string): Promise<AuthResponse> {
    // В реальном мире делаем POST /login
    const res = await mockApi.login(email, password);
    localStorage.setItem(TOKEN_KEY, res.token);
    return res;
}

export function logout() {
    localStorage.removeItem(TOKEN_KEY);
}

export function getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
}
