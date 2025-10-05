import { AdminService } from './admin.service';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
    getDashboardStats(): Promise<{
        totalDeliveries: number;
        totalDrivers: number;
        availableDrivers: number;
        pendingDeliveries: number;
        inProgressDeliveries: number;
    }>;
    getAllUsers(): Promise<any[]>;
}
