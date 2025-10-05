import { DriversService } from './drivers.service';
import { UpdateDriverLocationDto, UpdateDriverStatusDto } from './dto/driver.dto';
export declare class DriversController {
    private driversService;
    constructor(driversService: DriversService);
    updateLocation(req: any, locationDto: UpdateDriverLocationDto): Promise<any>;
    updateStatus(req: any, statusDto: UpdateDriverStatusDto): Promise<{
        success: boolean;
        is_available: boolean;
    }>;
    getAvailableDrivers(): Promise<any[]>;
    getAllDrivers(): Promise<any[]>;
}
