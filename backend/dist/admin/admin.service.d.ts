import { DatabaseService } from '../database/database.service';
export declare class AdminService {
    private databaseService;
    constructor(databaseService: DatabaseService);
    getDashboardStats(): Promise<{
        totalDeliveries: number;
        totalDrivers: number;
        availableDrivers: number;
        pendingDeliveries: number;
        inProgressDeliveries: number;
    }>;
    getAllUsers(): Promise<any[]>;
}
