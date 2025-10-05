import { UserRole } from '../auth.service';
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class RegisterDto {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    phone?: string;
}
