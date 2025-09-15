// ⚠️ Мок-данные: быстро эмулируем сервер и сетевые задержки.
// В реале просто заменишь на реальные эндпоинты.

// ⚠️ Мок-данные: быстро эмулируем сервер и сетевые задержки.
// В реале просто заменишь на реальные эндпоинты.
import type {Task} from '../types/task';

let tasks: Task[] = [
    { id: '1', title: 'Firstr', description: 'demo', status: 'pending', createdAt: new Date().toISOString() },
    { id: '2', title: 'Second', status: 'done', createdAt: new Date(Date.now() - 864e5).toISOString() },
];

export const mockApi = {
    login: async (email: string, _password: string) => {
        await new Promise(r => setTimeout(r, 400)); // имитация сети
        return { token: 'mock-token', user: { id: 'u1', email } };
    },
    getTasks: async (): Promise<Task[]> => {
        await new Promise(r => setTimeout(r, 300));
        return [...tasks];
    },
    createTask: async (input: Omit<Task, 'id' | 'createdAt'>): Promise<Task> => {
        await new Promise(r => setTimeout(r, 300));
        const t: Task = { id: String(Date.now()), createdAt: new Date().toISOString(), ...input };
        tasks = [t, ...tasks];
        return t;
    },
    updateTask: async (id: string, patch: Partial<Omit<Task, 'id'>>): Promise<Task> => {
        await new Promise(r => setTimeout(r, 300));
        tasks = tasks.map(t => (t.id === id ? { ...t, ...patch } : t));
        return tasks.find(t => t.id === id)!;
    },
    deleteTask: async (id: string): Promise<void> => {
        await new Promise(r => setTimeout(r, 300));
        tasks = tasks.filter(t => t.id !== id);
    },
    getTask: async (id: string): Promise<Task | undefined> => {
        await new Promise(r => setTimeout(r, 200));
        return tasks.find(t => t.id === id);
    },
};
