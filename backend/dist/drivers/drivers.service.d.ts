import { DatabaseService } from '../database/database.service';
export declare class DriversService {
    private databaseService;
    constructor(databaseService: DatabaseService);
    updateLocation(driverId: string, latitude: number, longitude: number): Promise<any>;
    updateAvailability(driverId: string, isAvailable: boolean): Promise<{
        success: boolean;
        is_available: boolean;
    }>;
    getAvailableDrivers(): Promise<any[]>;
    getAllDrivers(): Promise<any[]>;
}
