import { DatabaseService } from '../database/database.service';
import { CreateDeliveryDto, DeliveryStatus } from './dto/delivery.dto';
export declare class DeliveriesService {
    private databaseService;
    constructor(databaseService: DatabaseService);
    createDelivery(userId: string, createDeliveryDto: CreateDeliveryDto): Promise<any>;
    getDeliveriesByUser(userId: string): Promise<any[]>;
    getDeliveryById(id: string): Promise<any>;
    updateDeliveryStatus(id: string, status: DeliveryStatus, driverId?: string): Promise<any>;
    getDeliveriesByDriver(driverId: string): Promise<any[]>;
    getAllDeliveries(): Promise<any[]>;
    findNearestDriver(pickupLat: number, pickupLng: number): Promise<any>;
    private calculateDistance;
    private toRadians;
}
