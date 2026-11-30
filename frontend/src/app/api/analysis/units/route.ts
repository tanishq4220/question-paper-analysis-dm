import { NextResponse } from "next/server";
import { dataStore } from "@/lib/dataStore";

export async function GET() {
  const units = dataStore.getUnitDistribution();
  return NextResponse.json(units);
}
