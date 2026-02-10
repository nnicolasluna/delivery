export declare class User {
    id: string;
    email: string;
    password?: string;
    isActive: boolean;
    createdAt: Date;
    constructor(id: string, email: string, isActive: boolean, createdAt: Date, password?: string);
}
