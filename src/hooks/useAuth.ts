import { useCallback, useMemo, useState } from 'react';
import { getToken, login as doLogin, logout as doLogout } from '../api/auth';

export function useAuth() {
    // 1) Простой state токена — хватает для теста за 3ч
    const [token, setToken] = useState<string | null>(() => getToken());

    const login = useCallback(async (email: string, password: string) => {
        const res = await doLogin(email, password);
        setToken(res.token);
        return res;
    }, []);

    const logout = useCallback(() => {
        doLogout();
        setToken(null);
    }, []);

    // 2) Мемоизируем, чтобы не вызывать лишние ре-рендеры
    return useMemo(() => ({ token, isAuthed: Boolean(token), login, logout }), [token, login, logout]);
}
