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
exports.DatabaseService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const supabase_js_1 = require("@supabase/supabase-js");
let DatabaseService = class DatabaseService {
    constructor(configService) {
        this.configService = configService;
        const supabaseUrl = this.configService.get('SUPABASE_URL');
        const supabaseKey = this.configService.get('SUPABASE_SERVICE_ROLE_KEY');
        this.supabase = (0, supabase_js_1.createClient)(supabaseUrl, supabaseKey);
    }
    getClient() {
        return this.supabase;
    }
    async createUser(userData) {
        const { data, error } = await this.supabase
            .from('users')
            .insert([userData])
            .select()
            .single();
        if (error)
            throw error;
        return data;
    }
    async getUserByEmail(email) {
        const { data, error } = await this.supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();
        if (error && error.code !== 'PGRST116')
            throw error;
        return data;
    }
    async getUserById(id) {
        const { data, error } = await this.supabase
            .from('users')
            .select('*')
            .eq('id', id)
            .single();
        if (error)
            throw error;
        return data;
    }
    async createDriver(driverData) {
        const { data, error } = await this.supabase
            .from('drivers')
            .insert([driverData])
            .select()
            .single();
        if (error)
            throw error;
        return data;
    }
    async getAvailableDrivers() {
        const { data, error } = await this.supabase
            .from('drivers')
            .select('*')
            .eq('is_available', true);
        if (error)
            throw error;
        return data;
    }
    async updateDriverLocation(driverId, latitude, longitude) {
        const { data, error } = await this.supabase
            .from('drivers')
            .update({
            current_latitude: latitude,
            current_longitude: longitude,
            last_updated: new Date().toISOString(),
        })
            .eq('id', driverId)
            .select()
            .single();
        if (error)
            throw error;
        return data;
    }
    async createDelivery(deliveryData) {
        const { data, error } = await this.supabase
            .from('deliveries')
            .insert([deliveryData])
            .select()
            .single();
        if (error)
            throw error;
        return data;
    }
    async getDeliveriesByUser(userId) {
        const { data, error } = await this.supabase
            .from('deliveries')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });
        if (error)
            throw error;
        return data;
    }
    async getDeliveryById(id) {
        const { data, error } = await this.supabase
            .from('deliveries')
            .select('*')
            .eq('id', id)
            .single();
        if (error)
            throw error;
        return data;
    }
    async updateDeliveryStatus(id, status, driverId) {
        const updateData = { status };
        if (driverId)
            updateData.driver_id = driverId;
        const { data, error } = await this.supabase
            .from('deliveries')
            .update(updateData)
            .eq('id', id)
            .select()
            .single();
        if (error)
            throw error;
        return data;
    }
    async getDeliveriesByDriver(driverId) {
        const { data, error } = await this.supabase
            .from('deliveries')
            .select('*')
            .eq('driver_id', driverId)
            .order('created_at', { ascending: false });
        if (error)
            throw error;
        return data;
    }
    async getAllDeliveries() {
        const { data, error } = await this.supabase
            .from('deliveries')
            .select(`
        *,
        users!deliveries_user_id_fkey(email, name),
        drivers!deliveries_driver_id_fkey(name, phone)
      `)
            .order('created_at', { ascending: false });
        if (error)
            throw error;
        return data;
    }
    async getAllDrivers() {
        const { data, error } = await this.supabase
            .from('drivers')
            .select(`
        *,
        users!drivers_user_id_fkey(email, name)
      `);
        if (error)
            throw error;
        return data;
    }
};
exports.DatabaseService = DatabaseService;
exports.DatabaseService = DatabaseService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], DatabaseService);
//# sourceMappingURL=database.service.js.map