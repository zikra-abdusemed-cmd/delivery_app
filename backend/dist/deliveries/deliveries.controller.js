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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeliveriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const auth_service_1 = require("../auth/auth.service");
const deliveries_service_1 = require("./deliveries.service");
const delivery_dto_1 = require("./dto/delivery.dto");
let DeliveriesController = class DeliveriesController {
    constructor(deliveriesService) {
        this.deliveriesService = deliveriesService;
    }
    async createDelivery(req, createDeliveryDto) {
        return this.deliveriesService.createDelivery(req.user.userId, createDeliveryDto);
    }
    async getMyDeliveries(req) {
        return this.deliveriesService.getDeliveriesByUser(req.user.userId);
    }
    async getDeliveryById(id) {
        return this.deliveriesService.getDeliveryById(id);
    }
    async updateDeliveryStatus(id, updateStatusDto) {
        return this.deliveriesService.updateDeliveryStatus(id, updateStatusDto.status, updateStatusDto.driver_id);
    }
    async getDriverDeliveries(req) {
        return this.deliveriesService.getDeliveriesByDriver(req.user.userId);
    }
    async getAllDeliveries() {
        return this.deliveriesService.getAllDeliveries();
    }
    async assignNearestDriver(id) {
        const delivery = await this.deliveriesService.getDeliveryById(id);
        if (delivery.status !== delivery_dto_1.DeliveryStatus.PENDING) {
            throw new common_1.NotFoundException('Delivery is not pending');
        }
        const nearestDriver = await this.deliveriesService.findNearestDriver(delivery.pickup_latitude, delivery.pickup_longitude);
        if (!nearestDriver) {
            throw new common_1.NotFoundException('No available drivers found');
        }
        return this.deliveriesService.updateDeliveryStatus(id, delivery_dto_1.DeliveryStatus.ASSIGNED, nearestDriver.id);
    }
};
exports.DeliveriesController = DeliveriesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new delivery order' }),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, delivery_dto_1.CreateDeliveryDto]),
    __metadata("design:returntype", Promise)
], DeliveriesController.prototype, "createDelivery", null);
__decorate([
    (0, common_1.Get)('my-deliveries'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current user deliveries' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DeliveriesController.prototype, "getMyDeliveries", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Delivery ID' }),
    (0, swagger_1.ApiOperation)({ summary: 'Get delivery by ID' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DeliveriesController.prototype, "getDeliveryById", null);
__decorate([
    (0, common_1.Put)(':id/status'),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Delivery ID' }),
    (0, swagger_1.ApiOperation)({ summary: 'Update delivery status' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, delivery_dto_1.UpdateDeliveryStatusDto]),
    __metadata("design:returntype", Promise)
], DeliveriesController.prototype, "updateDeliveryStatus", null);
__decorate([
    (0, common_1.Get)('driver/my-deliveries'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(auth_service_1.UserRole.DRIVER),
    (0, swagger_1.ApiOperation)({ summary: 'Get driver deliveries (driver only)' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DeliveriesController.prototype, "getDriverDeliveries", null);
__decorate([
    (0, common_1.Get)('admin/all'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(auth_service_1.UserRole.ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'Get all deliveries (admin only)' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DeliveriesController.prototype, "getAllDeliveries", null);
__decorate([
    (0, common_1.Post)(':id/assign-driver'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(auth_service_1.UserRole.ADMIN),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Delivery ID' }),
    (0, swagger_1.ApiOperation)({ summary: 'Assign nearest driver to delivery (admin only)' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DeliveriesController.prototype, "assignNearestDriver", null);
exports.DeliveriesController = DeliveriesController = __decorate([
    (0, swagger_1.ApiTags)('Deliveries'),
    (0, common_1.Controller)('deliveries'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [deliveries_service_1.DeliveriesService])
], DeliveriesController);
//# sourceMappingURL=deliveries.controller.js.map