import type {Task} from '../types/task';
import {apiFetch} from "./client.ts";
import {mockApi} from "./mock";

export const TasksAPI = {
    list: () => mockApi.getTasks(),
    create: (data: { title: string; description?: string; status: Task['status'] }) =>
        mockApi.createTask(data),
    update: (id: string, patch: Partial<Omit<Task, 'id'>>) => mockApi.updateTask(id, patch),
    remove: (id: string) => mockApi.deleteTask(id),
    get: (id: string) => mockApi.getTask(id),
};
// export const TasksAPI = {
//     list: () => apiFetch<Task[]>('/tasks'),
//     get: (id: string) => apiFetch<Task>(`/tasks/${id}`),
//     create: (data: { title: string; description?: string }) =>
//         apiFetch<Task>('/tasks', {
//             method: 'POST',
//             body: JSON.stringify({ ...data, status: 'pending' }),
//         }),
//     update: (id: string, patch: Partial<Task>) =>
//         apiFetch<Task>(`/tasks/${id}`, {
//             method: 'PUT',
//             body: JSON.stringify(patch),
//         }),
//     remove: (id: string) => apiFetch<void>(`/tasks/${id}`, { method: 'DELETE' }),
// };