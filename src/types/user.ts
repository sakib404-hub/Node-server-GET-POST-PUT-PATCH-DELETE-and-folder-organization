type UserRole = 'admin' | 'user' | 'moderator'

export interface User {
    id : number;
    name : string;
    email : string;
    age : number;
    isActive : boolean;
    role : UserRole
}