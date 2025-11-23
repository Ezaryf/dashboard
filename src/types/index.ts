export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'editor' | 'viewer';
    avatar?: string;
    status?: 'active' | 'inactive';
}

export interface Project {
    id: string;
    name: string;
    description: string;
    status: 'todo' | 'in-progress' | 'review' | 'done';
    dueDate: string;
    assignees: User[];
    progress: number;
}

export interface Metric {
    label: string;
    value: string | number;
    change: number;
    trend: 'up' | 'down' | 'neutral';
}
