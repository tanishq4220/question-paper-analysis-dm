import { NextResponse } from "next/server";
import { dataStore } from "@/lib/dataStore";

export async function GET() {
  const papers = dataStore.getPapers();
  return NextResponse.json(papers);
}
