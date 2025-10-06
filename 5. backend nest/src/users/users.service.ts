import { Injectable } from '@nestjs/common';

export interface User {
    id: number;
    name: string;
    email: string;
}

@Injectable()
export class UsersService {

    private users: User[] = [
        { id: 1, name: 'Ana', email: 'ana@email.com' },
        { id: 2, name: 'Pedro', email: 'pedro@email.com' },
    ];

    findAll(): User[] {
        return this.users;
    }
}
