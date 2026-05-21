import type {
  Car,
  FuelType,
  Transmission,
  OwnerCount,
  BodyType,
  ListingStatus,
} from "@/app/generated/prisma";

export type { Car, FuelType, Transmission, OwnerCount, BodyType, ListingStatus };

export type CarSummary = Pick<
  Car,
  | "id"
  | "brand"
  | "model"
  | "variant"
  | "yearOfManufacture"
  | "fuelType"
  | "transmission"
  | "kmDriven"
  | "numberOfOwners"
  | "bodyType"
  | "city"
  | "askingPrice"
  | "images"
  | "isVerified"
  | "isFeatured"
  | "status"
  | "createdAt"
>;

export interface PaginatedCars {
  data: CarSummary[];
  total: number;
  page: number;
  totalPages: number;
}

export const BRANDS = [
  "Maruti Suzuki",
  "Hyundai",
  "Tata",
  "Honda",
  "Toyota",
  "Kia",
  "MG",
  "Mahindra",
  "Skoda",
  "Volkswagen",
  "Ford",
  "Renault",
  "Nissan",
  "Jeep",
] as const;

export const FUEL_TYPE_LABELS: Record<FuelType, string> = {
  PETROL: "Petrol",
  DIESEL: "Diesel",
  CNG: "CNG",
  ELECTRIC: "Electric",
  HYBRID: "Hybrid",
};

export const TRANSMISSION_LABELS: Record<Transmission, string> = {
  MANUAL: "Manual",
  AUTOMATIC: "Automatic",
  AMT: "AMT",
  CVT: "CVT",
  DCT: "DCT",
};

export const OWNER_COUNT_LABELS: Record<OwnerCount, string> = {
  FIRST: "1st Owner",
  SECOND: "2nd Owner",
  THIRD: "3rd Owner",
  FOURTH_PLUS: "4th Owner+",
};

export const BODY_TYPE_LABELS: Record<BodyType, string> = {
  HATCHBACK: "Hatchback",
  SEDAN: "Sedan",
  SUV: "SUV",
  MUV: "MUV",
  COUPE: "Coupe",
  CONVERTIBLE: "Convertible",
  PICKUP: "Pickup",
  VAN: "Van",
};

export const STATUS_LABELS: Record<ListingStatus, string> = {
  ACTIVE: "Active",
  SOLD: "Sold",
  ON_HOLD: "On Hold",
  REMOVED: "Removed",
};
