import { useMemo, useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import type {Task} from '../types/task';
import { TaskFilters } from '../components/TaskFilters';
import { TaskForm } from '../components/TaskForm';
import { TaskTable } from '../components/TaskTable';

const TasksPage = ({ auth }: { auth: { logout: () => void } })=> {
    const {
        data, loading, error,
        query, setQuery,
        status, setStatus,
        sortByDateDesc, setSortByDateDesc,
        createTask, updateTask, deleteTask,
    } = useTasks();

    // Контролируемый режим редактирования: если выбранная задача есть — форма редактирует, если нет — создаёт
    const [editing, setEditing] = useState<Task | null>(null);

    const titleForPage = useMemo(() => 'Tasks', []);

    const handleCreate = async (values: { title: string; description?: string })=> {
        await createTask(values);
    }

    const handleEdit = async (values: { title: string; description?: string }) => {
        if (!editing) return;
        await updateTask(editing.id, values);
        setEditing(null);
    }

    const handleToggle = async (id: string)=> {
        const t = data.find(x => x.id === id);
        if (!t) return;
        await updateTask(id, { status: t.status === 'done' ? 'pending' : 'done' });
    }

    return (
        <div style={{ maxWidth: 900, margin: '40px auto', padding: '0 12px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h1>{titleForPage}</h1>
                <button onClick={auth.logout}>Log out</button>
            </header>

            {/* Фильтры/поиск/сортировка */}
            <TaskFilters
                query={query} setQuery={setQuery}
                status={status} setStatus={setStatus}
                sortByDateDesc={sortByDateDesc} setSortByDateDesc={setSortByDateDesc}
            />

            {/* Форма: если editing задан — работаем в режиме редактирования */}
            <div style={{ marginBottom: 12 }}>
                <TaskForm
                    initial={editing ?? undefined}
                    onSubmit={editing ? handleEdit : handleCreate}
                    onCancel={() => setEditing(null)}
                />
            </div>

            {/* Состояния загрузки/ошибок */}
            {loading && <div>Loading...</div>}
            {error && <div style={{ color: 'red' }}>{error}</div>}

            {/* Таблица задач */}
            <TaskTable
                items={data}
                onToggle={handleToggle}
                onEdit={(t) => setEditing(t)}
                onDelete={(id) => deleteTask(id)}
            />
        </div>
    );
}

export {TasksPage}
