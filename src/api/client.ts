// src/api/client.ts
import { getToken } from './auth';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Универсальная обёртка над fetch
export async function apiFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = getToken();

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string>),
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });



    if (!res.ok) {
        // Тут можно кидать кастомную ошибку с текстом
        const msg = await res.text();
        throw new Error(`--->>>API error ${res.status}: ${msg}`);
    }

    // Тип T позволяет строго типизировать ответ
    return await res.json() as Promise<T>;
}
