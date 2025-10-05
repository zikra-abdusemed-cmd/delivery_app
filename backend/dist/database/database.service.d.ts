import { ConfigService } from '@nestjs/config';
import { SupabaseClient } from '@supabase/supabase-js';
export declare class DatabaseService {
    private configService;
    private supabase;
    constructor(configService: ConfigService);
    getClient(): SupabaseClient;
    createUser(userData: any): Promise<any>;
    getUserByEmail(email: string): Promise<any>;
    getUserById(id: string): Promise<any>;
    createDriver(driverData: any): Promise<any>;
    getAvailableDrivers(): Promise<any[]>;
    updateDriverLocation(driverId: string, latitude: number, longitude: number): Promise<any>;
    createDelivery(deliveryData: any): Promise<any>;
    getDeliveriesByUser(userId: string): Promise<any[]>;
    getDeliveryById(id: string): Promise<any>;
    updateDeliveryStatus(id: string, status: string, driverId?: string): Promise<any>;
    getDeliveriesByDriver(driverId: string): Promise<any[]>;
    getAllDeliveries(): Promise<any[]>;
    getAllDrivers(): Promise<any[]>;
}
