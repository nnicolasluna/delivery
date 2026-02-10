
export class User {
    id: string;
    email: string;
    password?: string;
    isActive: boolean;
    createdAt: Date;

    constructor(
        id: string,
        email: string,
        isActive: boolean,
        createdAt: Date,
        password?: string,
    ) {
        this.id = id;
        this.email = email;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.password = password;
    }
}
