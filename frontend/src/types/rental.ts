export type BikeCategory =
  | "SPORT"
  | "CRUISER"
  | "STREET"
  | "ADVENTURE"
  | "TOURING"
  | "SCOOTY"
  | "CYCLE";
export type BikeStatus = "AVAILABLE" | "RENTED" | "MAINTENANCE";
export type PricingMode = "HOURLY" | "DAILY";
export type RentalStatus = "ACTIVE" | "COMPLETED" | "CANCELLED";

export interface Station {
  id: number;
  code: string;
  name: string;
  address: string;
  district: string;
  mapX: number;
  mapY: number;
  totalDocks: number;
  availableDocks: number;
}

export interface Bike {
  id: number;
  name: string;
  brand: string;
  category: BikeCategory;
  hourlyRate: number;
  dailyRate: number;
  engineCc: number;
  horsepower: number;
  gearbox: string;
  topSpeedKmh: number;
  mileageKmpl: number;
  weightKg: number;
  status: BikeStatus;
  station: Station;
  imageUrl: string;
  accentColor: string;
  description: string;
  rating: number;
  totalRides: number;
}

export interface Rental {
  id: number;
  bookingCode: string;
  riderName: string;
  riderEmail: string;
  riderPhone: string;
  licenseNumber: string;
  bike: Bike;
  pickupStation: Station;
  returnStation?: Station | null;
  pricingMode: PricingMode;
  durationUnits: number;
  helmetAddon: boolean;
  insuranceAddon: boolean;
  totalPrice: number;
  status: RentalStatus;
  startTime: string;
  expectedEndTime?: string;
  actualReturnTime?: string | null;
}

export interface AnalyticsSummary {
  totalBikes: number;
  availableBikes: number;
  rentedBikes: number;
  maintenanceBikes: number;
  activeRentals: number;
  totalRentals: number;
  totalStations: number;
  totalRevenue: number;
  utilizationPercent: number;
}

export interface CreateRentalPayload {
  bikeId: number;
  pickupStationId: number;
  riderName: string;
  riderEmail: string;
  riderPhone: string;
  licenseNumber: string;
  licenseDocName?: string;
  idDocName?: string;
  pricingMode: PricingMode;
  durationUnits: number;
  helmetAddon: boolean;
  insuranceAddon: boolean;
}

export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  role: "CUSTOMER" | "ADMIN";
  location?: string;
  licenseNumber?: string;
  licenseDocName?: string;
  idDocName?: string;
}

export interface OwnerNotification {
  id: number;
  recipientEmail: string;
  eventType: "RENTAL_CREATED" | "RIDER_REGISTERED";
  subject: string;
  message: string;
  riderName: string;
  riderEmail: string;
  licenseNumber?: string;
  licenseDocName?: string;
  idDocName?: string;
  bookingCode?: string;
  deliveredViaSmtp: boolean;
  createdAt: string;
}

export interface CreateBikePayload {
  name: string;
  brand: string;
  category: BikeCategory;
  hourlyRate: number;
  dailyRate: number;
  engineCc: number;
  horsepower: number;
  gearbox: string;
  topSpeedKmh: number;
  mileageKmpl: number;
  weightKg: number;
  stationId: number;
  imageUrl: string;
  accentColor: string;
  description: string;
}
