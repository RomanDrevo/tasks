export type TaskStatus = 'pending' | 'done';

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    createdAt: string; // ISO
}

export interface LoginRequestBody {
    email?: string;
    password?: string;
}

export interface LoginResponse {
    token: string;
    user: { id: string; email: string };
}
