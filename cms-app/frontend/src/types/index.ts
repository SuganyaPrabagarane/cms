export interface Content {
    id: string;
    title: string;
    body: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface User {
    id: string;
    username: string;
    email: string;
    role: 'admin' | 'editor' | 'viewer';
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}