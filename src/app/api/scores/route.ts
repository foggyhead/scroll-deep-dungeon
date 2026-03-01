import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 503 }
    );
  }
  const { data, error } = await supabase
    .from("scores")
    .select("id, survival_seconds, created_at")
    .order("survival_seconds", { ascending: false })
    .limit(10);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 503 }
    );
  }
  let body: { survival_seconds: number };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON" },
      { status: 400 }
    );
  }
  const seconds = Number(body.survival_seconds);
  if (!Number.isInteger(seconds) || seconds < 0 || seconds > 9999) {
    return NextResponse.json(
      { error: "survival_seconds must be a positive integer" },
      { status: 400 }
    );
  }
  const { data, error } = await supabase
    .from("scores")
    .insert({ survival_seconds: seconds })
    .select("id")
    .single();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ id: data.id });
}
