import { NextResponse } from "next/server";
import { seedInitialData } from "@/lib/seed-data";

export async function POST() {
  await seedInitialData();
  return NextResponse.json({ success: true });
}
