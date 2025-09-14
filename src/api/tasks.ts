import { mockApi } from './mock';
import type {Task} from '../types/task';

export const TasksAPI = {
    list: () => mockApi.getTasks(),
    create: (data: { title: string; description?: string; status: Task['status'] }) =>
        mockApi.createTask(data),
    update: (id: string, patch: Partial<Omit<Task, 'id'>>) => mockApi.updateTask(id, patch),
    remove: (id: string) => mockApi.deleteTask(id),
    get: (id: string) => mockApi.getTask(id),
};
