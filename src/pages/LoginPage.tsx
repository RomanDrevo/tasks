import {type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function LoginPage({ auth }: { auth: { login: (e: string, p: string) => Promise<any> } }) {
    const [email, setEmail] = useState('test@example.com');
    const [password, setPassword] = useState('password');
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState<string>();
    const nav = useNavigate();

    async function onSubmit(e: FormEvent) {
        e.preventDefault();
        setLoading(true);
        setErr(undefined);
        try {
            await auth.login(email, password);
            nav('/tasks');
        } catch (e: any) {
            setErr(e?.message ?? 'Login failed');
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: '80px auto' }}>
            <h1>Login</h1>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
            <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" />
            <button disabled={loading}>{loading ? '...' : 'Sign in'}</button>
            {err && <div style={{ color: 'red' }}>{err}</div>}
        </form>
    );
}
