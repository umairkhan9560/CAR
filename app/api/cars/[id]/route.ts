import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { carSchema } from "@/lib/validations/car.schema";
import { auth } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = await prisma.car.findUnique({ where: { id } });
  if (!car) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.car.update({ where: { id }, data: { viewCount: { increment: 1 } } });
  return NextResponse.json(car);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const parsed = carSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const car = await prisma.car.update({ where: { id }, data: parsed.data });
  return NextResponse.json(car);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await prisma.car.update({ where: { id }, data: { status: "REMOVED" } });
  return NextResponse.json({ success: true });
}
