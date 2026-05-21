import { z } from "zod";

export const carSchema = z.object({
  brand: z.string().min(1, "Brand is required"),
  model: z.string().min(1, "Model is required"),
  variant: z.string().optional(),
  yearOfManufacture: z
    .number()
    .int()
    .min(2000, "Year must be 2000 or later")
    .max(new Date().getFullYear(), "Year cannot be in the future"),
  registrationYear: z
    .number()
    .int()
    .min(2000)
    .max(new Date().getFullYear()),
  fuelType: z.enum(["PETROL", "DIESEL", "CNG", "ELECTRIC", "HYBRID"]),
  transmission: z.enum(["MANUAL", "AUTOMATIC", "AMT", "CVT", "DCT"]),
  engineCC: z.number().int().min(100).max(10000),
  mileageKmpl: z.number().positive().optional().nullable(),
  kmDriven: z.number().int().min(0),
  numberOfOwners: z.enum(["FIRST", "SECOND", "THIRD", "FOURTH_PLUS"]),
  bodyType: z.enum(["HATCHBACK", "SEDAN", "SUV", "MUV", "COUPE", "CONVERTIBLE", "PICKUP", "VAN"]),
  color: z.string().min(1, "Color is required"),
  insuranceValid: z.coerce.date().optional().nullable(),
  city: z.string().min(1, "City is required"),
  askingPrice: z.number().int().min(10000, "Price must be at least ₹10,000"),
  sellerName: z.string().min(1, "Seller name is required"),
  sellerPhone: z
    .string()
    .regex(/^\d{10}$/, "Phone must be a 10-digit Indian number"),
  highlights: z.array(z.string()).default([]),
  images: z.array(z.string()).default([]),
  isVerified: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  status: z.enum(["ACTIVE", "SOLD", "ON_HOLD", "REMOVED"]).default("ACTIVE"),
});

export type CarFormData = z.infer<typeof carSchema>;

export const carQuerySchema = z.object({
  brand: z.string().optional(),
  city: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  fuelType: z.string().optional(),
  transmission: z.string().optional(),
  bodyType: z.string().optional(),
  minYear: z.coerce.number().optional(),
  maxYear: z.coerce.number().optional(),
  maxKm: z.coerce.number().optional(),
  status: z.string().optional(),
  featured: z.coerce.boolean().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
  sort: z
    .enum(["price_asc", "price_desc", "year_desc", "km_asc", "newest"])
    .default("newest"),
});

export type CarQuery = z.infer<typeof carQuerySchema>;
