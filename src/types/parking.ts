export type SpotStatus = "available" | "occupied" | "reserved";

export interface ParkingSpot {
  tenantId?: string;
  id: number;
  label: string;
  status: SpotStatus;
  vehicle?: VehicleEntry;
}

export interface VehicleEntry {
  tenantId?: string;
  plate: string;
  model: string;
  category?: string;
  color?: string;
  entryTime: Date;
  spotId: number;
  phone?: string;
}

export interface ParkingRecord extends VehicleEntry {
  tenantId?: string;
  exitTime?: Date;
}
