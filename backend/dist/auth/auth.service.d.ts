import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from '../database/database.service';
export declare enum UserRole {
    ADMIN = "admin",
    CUSTOMER = "customer",
    DRIVER = "driver"
}
export declare class AuthService {
    private databaseService;
    private jwtService;
    constructor(databaseService: DatabaseService, jwtService: JwtService);
    validateUser(email: string, password: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            name: any;
            role: any;
        };
    }>;
    register(userData: {
        email: string;
        password: string;
        name: string;
        role: UserRole;
        phone?: string;
    }): Promise<any>;
    getProfile(userId: string): Promise<any>;
}
