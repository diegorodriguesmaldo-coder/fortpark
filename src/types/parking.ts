export type SpotStatus = "available" | "occupied" | "reserved";

export interface ParkingSpot {
  id: number;
  label: string;
  status: SpotStatus;
  vehicle?: VehicleEntry;
}

export interface VehicleEntry {
  plate: string;
  model: string;
  category?: string;
  color?: string;
  entryTime: Date;
  spotId: number;
  phone?: string;
}

export interface ParkingRecord extends VehicleEntry {
  exitTime?: Date;
}
