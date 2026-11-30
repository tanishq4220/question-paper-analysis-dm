import { NextRequest, NextResponse } from "next/server";
import { dataStore } from "@/lib/dataStore";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") || undefined;
  const year = searchParams.get("year") ? Number(searchParams.get("year")) : undefined;
  const unit = searchParams.get("unit") ? Number(searchParams.get("unit")) : undefined;
  const topic = searchParams.get("topic") || undefined;
  const difficulty = searchParams.get("difficulty") || undefined;
  const paper_id = searchParams.get("paper_id") || undefined;

  const questions = dataStore.getQuestions({
    search,
    year,
    unit,
    topic,
    difficulty,
    paper_id,
  });

  return NextResponse.json(questions);
}
