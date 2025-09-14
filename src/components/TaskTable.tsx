import type {Task} from '../types/task';
import { Link } from 'react-router-dom';

export function TaskTable({
                              items, onToggle, onEdit, onDelete,
                          }: {
    items: Task[];
    onToggle: (id: string) => void;
    onEdit: (t: Task) => void;
    onDelete: (id: string) => void;
}) {
    if (!items.length) return <div>No tasks</div>;

    return (
        <table width="100%" cellPadding={6}>
            <thead>
            <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Created</th>
                <th />
            </tr>
            </thead>
            <tbody>
            {items.map(t => (
                <tr key={t.id}>
                    <td>  <Link to={`/tasks/${t.id}`}>{t.title}</Link></td>
                    <td>{t.status}</td>
                    <td>{new Date(t.createdAt).toLocaleString()}</td>
                    <td style={{ display: 'flex', gap: 8 }}>
                        {/* Тоггл статуса — быстрое действие без формы */}
                        <button onClick={() => onToggle(t.id)}>
                            {t.status === 'done' ? 'Mark Pending' : 'Mark Done'}
                        </button>
                        {/* Открыть форму редактирования с текущими данными */}
                        <button onClick={() => onEdit(t)}>Edit</button>
                        {/* Удаление с подтверждением снаружи (через ConfirmButton) */}
                        <button onClick={() => onDelete(t.id)}>Delete</button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}
