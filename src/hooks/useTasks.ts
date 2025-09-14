import { useEffect, useMemo, useState } from 'react';
import type {Task, TaskStatus} from '../types/task';
import { TasksAPI } from '../api/tasks';

// Кастомный хук: централизуем загрузку, фильтрацию, поиск и CRUD
export function useTasks() {
    const [data, setData] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>();
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState<TaskStatus | 'all'>('all');
    const [sortByDateDesc, setSortByDateDesc] = useState(true);

    useEffect(() => {
        let mounted = true;
        setLoading(true);
        setError(undefined);
        TasksAPI.list()
            .then(items => {
                if (mounted) setData(items);
            })
            .catch(e => {
                console.log("--->>>error: ", e)
                setError(e?.message ?? 'Failed to load')
            })
            .finally(() => setLoading(false));
        return () => {
            mounted = false;
        };
    }, []);



    const filtered = useMemo(() => {
        // 1) Поиск по title (кейс-инсенситив)
        const q = query.trim().toLowerCase();
        let res = data.filter(t => (q ? t.title.toLowerCase().includes(q) : true));
        // 2) Фильтр по статусу
        if (status !== 'all') res = res.filter(t => t.status === status);
        // 3) Сортировка по дате
        res.sort((a, b) =>
            sortByDateDesc
                ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        );
        return res;
    }, [data, query, status, sortByDateDesc]);

    async function createTask(input: { title: string; description?: string }) {
        const task = await TasksAPI.create({ ...input, status: 'pending' });
        setData(prev => [task, ...prev]); // оптимистично добавляем вверх
    }

    async function updateTask(id: string, patch: Partial<Omit<Task, 'id'>>) {
        const updated = await TasksAPI.update(id, patch);
        setData(prev => prev.map(t => (t.id === id ? updated : t)));
    }

    async function deleteTask(id: string) {
        await TasksAPI.remove(id);
        setData(prev => prev.filter(t => t.id !== id));
    }

    return {
        data: filtered,
        raw: data,
        loading,
        error,
        query,
        setQuery,
        status,
        setStatus,
        sortByDateDesc,
        setSortByDateDesc,
        createTask,
        updateTask,
        deleteTask,
    };
}
