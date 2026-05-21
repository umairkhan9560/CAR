import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXTAUTH_URL ?? "https://gaadibazaar.in";

  const cars = await prisma.car.findMany({
    where: { status: "ACTIVE" },
    select: { id: true, updatedAt: true },
  });

  const carUrls = cars.map((car) => ({
    url: `${baseUrl}/cars/${car.id}`,
    lastModified: car.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/cars`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    ...carUrls,
  ];
}
