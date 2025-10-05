"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeliveriesService = void 0;
const common_1 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
const delivery_dto_1 = require("./dto/delivery.dto");
let DeliveriesService = class DeliveriesService {
    constructor(databaseService) {
        this.databaseService = databaseService;
    }
    async createDelivery(userId, createDeliveryDto) {
        const deliveryData = {
            ...createDeliveryDto,
            user_id: userId,
            status: delivery_dto_1.DeliveryStatus.PENDING,
        };
        return this.databaseService.createDelivery(deliveryData);
    }
    async getDeliveriesByUser(userId) {
        return this.databaseService.getDeliveriesByUser(userId);
    }
    async getDeliveryById(id) {
        const delivery = await this.databaseService.getDeliveryById(id);
        if (!delivery) {
            throw new common_1.NotFoundException('Delivery not found');
        }
        return delivery;
    }
    async updateDeliveryStatus(id, status, driverId) {
        const delivery = await this.getDeliveryById(id);
        return this.databaseService.updateDeliveryStatus(id, status, driverId);
    }
    async getDeliveriesByDriver(driverId) {
        return this.databaseService.getDeliveriesByDriver(driverId);
    }
    async getAllDeliveries() {
        return this.databaseService.getAllDeliveries();
    }
    async findNearestDriver(pickupLat, pickupLng) {
        const availableDrivers = await this.databaseService.getAvailableDrivers();
        if (availableDrivers.length === 0) {
            return null;
        }
        let nearestDriver = availableDrivers[0];
        let minDistance = this.calculateDistance(pickupLat, pickupLng, nearestDriver.current_latitude, nearestDriver.current_longitude);
        for (const driver of availableDrivers) {
            const distance = this.calculateDistance(pickupLat, pickupLng, driver.current_latitude, driver.current_longitude);
            if (distance < minDistance) {
                minDistance = distance;
                nearestDriver = driver;
            }
        }
        return nearestDriver;
    }
    calculateDistance(lat1, lng1, lat2, lng2) {
        const R = 6371;
        const dLat = this.toRadians(lat2 - lat1);
        const dLng = this.toRadians(lng2 - lng1);
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
                Math.sin(dLng / 2) * Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
    toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }
};
exports.DeliveriesService = DeliveriesService;
exports.DeliveriesService = DeliveriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], DeliveriesService);
//# sourceMappingURL=deliveries.service.js.map