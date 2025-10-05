export declare enum DeliveryStatus {
    PENDING = "pending",
    ASSIGNED = "assigned",
    PICKED_UP = "picked_up",
    IN_TRANSIT = "in_transit",
    DELIVERED = "delivered",
    CANCELLED = "cancelled"
}
export declare class CreateDeliveryDto {
    pickup_address: string;
    pickup_latitude: number;
    pickup_longitude: number;
    dropoff_address: string;
    dropoff_latitude: number;
    dropoff_longitude: number;
    description?: string;
    estimated_price?: number;
}
export declare class UpdateDeliveryStatusDto {
    status: DeliveryStatus;
    driver_id?: string;
}
