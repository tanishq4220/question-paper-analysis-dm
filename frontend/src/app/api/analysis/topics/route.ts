import { NextResponse } from "next/server";
import { dataStore } from "@/lib/dataStore";

export async function GET() {
  const topics = dataStore.getTopics();
  return NextResponse.json(topics);
}
