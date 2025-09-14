import {type FormEvent, useEffect, useState } from 'react';
import type {Task} from '../types/task';

// Один компонент на create/edit: заполняем initialValues при редактировании
export function TaskForm({
                             initial, onSubmit, onCancel,
                         }: {
    initial?: Partial<Task>;
    onSubmit: (v: { title: string; description?: string }) => Promise<void> | void;
    onCancel?: () => void;
}) {
    const [title, setTitle] = useState(initial?.title ?? '');
    const [description, setDescription] = useState(initial?.description ?? '');
    const [saving, setSaving] = useState(false);
    const disabled = saving || !title.trim();

    useEffect(() => {
        setTitle(initial?.title ?? '');
        setDescription(initial?.description ?? '');
    }, [initial]);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setSaving(true);
        await onSubmit({ title: title.trim(), description: description.trim() || undefined });
        setSaving(false);
    }

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title *" />
            <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
            <button disabled={disabled}>{saving ? 'Saving...' : 'Save'}</button>
            {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
        </form>
    );
}
