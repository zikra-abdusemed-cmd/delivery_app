import { DeliveriesService } from './deliveries.service';
import { CreateDeliveryDto, UpdateDeliveryStatusDto } from './dto/delivery.dto';
export declare class DeliveriesController {
    private deliveriesService;
    constructor(deliveriesService: DeliveriesService);
    createDelivery(req: any, createDeliveryDto: CreateDeliveryDto): Promise<any>;
    getMyDeliveries(req: any): Promise<any[]>;
    getDeliveryById(id: string): Promise<any>;
    updateDeliveryStatus(id: string, updateStatusDto: UpdateDeliveryStatusDto): Promise<any>;
    getDriverDeliveries(req: any): Promise<any[]>;
    getAllDeliveries(): Promise<any[]>;
    assignNearestDriver(id: string): Promise<any>;
}
