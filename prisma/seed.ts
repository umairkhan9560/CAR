import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma";
import bcrypt from "bcryptjs";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.car.deleteMany();
  await prisma.adminUser.deleteMany();

  const hashedPassword = await bcrypt.hash("Admin@123", 12);
  await prisma.adminUser.create({
    data: { email: "admin@gaadibazaar.in", password: hashedPassword, name: "Site Admin" },
  });

  await prisma.car.createMany({
    data: [
      {
        brand: "Maruti Suzuki", model: "Swift", variant: "VXI",
        yearOfManufacture: 2021, registrationYear: 2021,
        fuelType: "PETROL", transmission: "MANUAL",
        engineCC: 1197, mileageKmpl: 23.2, kmDriven: 32000,
        numberOfOwners: "FIRST", bodyType: "HATCHBACK",
        color: "Pearl Midnight Black", insuranceValid: new Date("2025-12-31"),
        city: "Delhi", askingPrice: 650000,
        sellerName: "Rahul Sharma", sellerPhone: "9876543210",
        highlights: ["Single Owner", "Full Service History", "Original Paint", "Accident Free"],
        images: ["/images/placeholders/car-placeholder.svg"],
        isVerified: true, isFeatured: false, status: "ACTIVE",
      },
      {
        brand: "Hyundai", model: "Creta", variant: "SX",
        yearOfManufacture: 2020, registrationYear: 2020,
        fuelType: "DIESEL", transmission: "MANUAL",
        engineCC: 1493, mileageKmpl: 21.4, kmDriven: 48000,
        numberOfOwners: "FIRST", bodyType: "SUV",
        color: "Typhoon Silver", insuranceValid: new Date("2025-08-31"),
        city: "Mumbai", askingPrice: 1350000,
        sellerName: "Priya Mehta", sellerPhone: "9812345678",
        highlights: ["Sunroof", "Leather Seats", "Rear Camera", "Apple CarPlay"],
        images: ["/images/placeholders/car-placeholder.svg"],
        isVerified: false, isFeatured: false, status: "ACTIVE",
      },
      {
        brand: "Tata", model: "Nexon", variant: "XZ+",
        yearOfManufacture: 2022, registrationYear: 2022,
        fuelType: "PETROL", transmission: "AMT",
        engineCC: 1199, mileageKmpl: 17.0, kmDriven: 18000,
        numberOfOwners: "FIRST", bodyType: "SUV",
        color: "Calgary White", insuranceValid: new Date("2026-03-31"),
        city: "Bangalore", askingPrice: 1520000,
        sellerName: "Arjun Nair", sellerPhone: "9900112233",
        highlights: ["5-Star NCAP Safety", "Sunroof", "JBL Audio", "Connected Car Tech"],
        images: ["/images/placeholders/car-placeholder.svg"],
        isVerified: true, isFeatured: true, status: "ACTIVE",
      },
      {
        brand: "Honda", model: "City", variant: "VX",
        yearOfManufacture: 2019, registrationYear: 2019,
        fuelType: "PETROL", transmission: "CVT",
        engineCC: 1498, mileageKmpl: 17.8, kmDriven: 61000,
        numberOfOwners: "SECOND", bodyType: "SEDAN",
        color: "Lunar Silver Metallic", insuranceValid: new Date("2025-06-30"),
        city: "Pune", askingPrice: 1040000,
        sellerName: "Suresh Kulkarni", sellerPhone: "9922334455",
        highlights: ["Lane Watch Camera", "Digipad 2.0", "Honda Sensing", "LED Headlamps"],
        images: ["/images/placeholders/car-placeholder.svg"],
        isVerified: false, isFeatured: false, status: "ACTIVE",
      },
      {
        brand: "Kia", model: "Seltos", variant: "HTX",
        yearOfManufacture: 2021, registrationYear: 2021,
        fuelType: "DIESEL", transmission: "MANUAL",
        engineCC: 1493, mileageKmpl: 21.0, kmDriven: 27000,
        numberOfOwners: "FIRST", bodyType: "SUV",
        color: "Glacier White Pearl", insuranceValid: new Date("2025-11-30"),
        city: "Hyderabad", askingPrice: 1675000,
        sellerName: "Venkat Reddy", sellerPhone: "9733445566",
        highlights: ["Bose 8-Speaker", "Panoramic Sunroof", "Air Purifier", "BlueLink Connected"],
        images: ["/images/placeholders/car-placeholder.svg"],
        isVerified: true, isFeatured: false, status: "ACTIVE",
      },
      {
        brand: "Mahindra", model: "XUV300", variant: "W8",
        yearOfManufacture: 2018, registrationYear: 2018,
        fuelType: "DIESEL", transmission: "MANUAL",
        engineCC: 1497, mileageKmpl: 20.0, kmDriven: 74000,
        numberOfOwners: "SECOND", bodyType: "SUV",
        color: "Aquamarine", insuranceValid: new Date("2025-04-30"),
        city: "Chennai", askingPrice: 980000,
        sellerName: "Ramesh Iyer", sellerPhone: "9600778899",
        highlights: ["7 Airbags", "Sunroof", "Heated ORVMs", "Rear Disc Brakes"],
        images: ["/images/placeholders/car-placeholder.svg"],
        isVerified: false, isFeatured: false, status: "ACTIVE",
      },
      {
        brand: "MG", model: "Hector", variant: "Sharp",
        yearOfManufacture: 2023, registrationYear: 2023,
        fuelType: "PETROL", transmission: "DCT",
        engineCC: 1451, mileageKmpl: 14.8, kmDriven: 9000,
        numberOfOwners: "FIRST", bodyType: "SUV",
        color: "Starry Black", insuranceValid: new Date("2027-01-31"),
        city: "Gurgaon", askingPrice: 1950000,
        sellerName: "Amit Bhatia", sellerPhone: "9810223344",
        highlights: ["14-inch Touchscreen", "ADAS", "Wireless Charging", "360-degree Camera"],
        images: ["/images/placeholders/car-placeholder.svg"],
        isVerified: true, isFeatured: true, status: "ACTIVE",
      },
      {
        brand: "Toyota", model: "Innova Crysta", variant: "2.4 G",
        yearOfManufacture: 2020, registrationYear: 2020,
        fuelType: "DIESEL", transmission: "MANUAL",
        engineCC: 2393, mileageKmpl: 15.1, kmDriven: 53000,
        numberOfOwners: "SECOND", bodyType: "MUV",
        color: "Super White", insuranceValid: new Date("2025-09-30"),
        city: "Jaipur", askingPrice: 1890000,
        sellerName: "Deepak Gupta", sellerPhone: "9414556677",
        highlights: ["7-Seater", "Diesel Engine", "Toyota Reliability", "Spacious Boot"],
        images: ["/images/placeholders/car-placeholder.svg"],
        isVerified: false, isFeatured: false, status: "ACTIVE",
      },
    ],
  });

  console.log("✅ Seeded 8 car listings");
  console.log("✅ Admin: admin@gaadibazaar.in / Admin@123");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
