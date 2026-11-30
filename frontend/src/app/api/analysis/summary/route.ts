import { NextResponse } from "next/server";
import { dataStore } from "@/lib/dataStore";

export async function GET() {
  const summary = dataStore.getSummary();
  return NextResponse.json(summary);
}
