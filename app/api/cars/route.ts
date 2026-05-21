import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { carSchema, carQuerySchema } from "@/lib/validations/car.schema";
import { auth } from "@/lib/auth";
import type { Prisma } from "@/app/generated/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const params = Object.fromEntries(searchParams.entries());

  const parsed = carQuerySchema.safeParse(params);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const {
    brand, city, minPrice, maxPrice, fuelType, transmission,
    bodyType, minYear, maxYear, maxKm, status, featured,
    page, limit, sort,
  } = parsed.data;

  const where: Prisma.CarWhereInput = {};
  if (brand) where.brand = { contains: brand, mode: "insensitive" };
  if (city) where.city = { contains: city, mode: "insensitive" };
  if (fuelType) where.fuelType = fuelType as Prisma.EnumFuelTypeFilter["equals"];
  if (transmission) where.transmission = transmission as Prisma.EnumTransmissionFilter["equals"];
  if (bodyType) where.bodyType = bodyType as Prisma.EnumBodyTypeFilter["equals"];
  if (status) where.status = status as Prisma.EnumListingStatusFilter["equals"];
  else where.status = { not: "REMOVED" };
  if (featured !== undefined) where.isFeatured = featured;
  if (minPrice || maxPrice) where.askingPrice = { gte: minPrice, lte: maxPrice };
  if (minYear || maxYear) where.yearOfManufacture = { gte: minYear, lte: maxYear };
  if (maxKm) where.kmDriven = { lte: maxKm };

  const orderBy: Prisma.CarOrderByWithRelationInput =
    sort === "price_asc" ? { askingPrice: "asc" }
    : sort === "price_desc" ? { askingPrice: "desc" }
    : sort === "year_desc" ? { yearOfManufacture: "desc" }
    : sort === "km_asc" ? { kmDriven: "asc" }
    : { createdAt: "desc" };

  const [data, total] = await Promise.all([
    prisma.car.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true, brand: true, model: true, variant: true,
        yearOfManufacture: true, fuelType: true, transmission: true,
        kmDriven: true, numberOfOwners: true, bodyType: true,
        city: true, askingPrice: true, images: true,
        isVerified: true, isFeatured: true, status: true, createdAt: true,
      },
    }),
    prisma.car.count({ where }),
  ]);

  return NextResponse.json({ data, total, page, totalPages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = carSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const car = await prisma.car.create({ data: parsed.data });
  return NextResponse.json(car, { status: 201 });
}
