import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type {Task} from '../types/task';
import { TasksAPI } from '../api/tasks';

export function TaskDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const [task, setTask] = useState<Task | null>(null);
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState<string>();

    useEffect(() => {
        if (!id) return;
        let mounted = true;
        setLoading(true);
        setErr(undefined);

        TasksAPI.get(id)
            .then(t => {
                if (mounted) setTask(t ?? null);
            })
            .catch(e => setErr(e?.message ?? 'Failed to load'))
            .finally(() => setLoading(false));

        return () => {
            mounted = false;
        };
    }, [id]);

    if (loading) return <div style={{ padding: 16 }}>Loading...</div>;
    if (err) return <div style={{ color: 'red', padding: 16 }}>{err}</div>;
    if (!task) return <div style={{ padding: 16 }}>Not found</div>;

    return (
        <div style={{ maxWidth: 700, margin: '40px auto', padding: '0 12px' }}>
            <Link to="/tasks">← Back</Link>
            <h1 style={{ marginTop: 12 }}>{task.title}</h1>
            <p>Status: <b>{task.status}</b></p>
            {task.description && <p>Description: {task.description}</p>}
            <small>Created: {new Date(task.createdAt).toLocaleString()}</small>
        </div>
    );
}
