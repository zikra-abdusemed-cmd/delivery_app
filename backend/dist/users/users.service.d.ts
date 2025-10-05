import { DatabaseService } from '../database/database.service';
export declare class UsersService {
    private databaseService;
    constructor(databaseService: DatabaseService);
    getProfile(userId: string): Promise<any>;
    updateProfile(userId: string, updateData: any): Promise<any>;
}
