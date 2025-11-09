import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const { roadmapId, milestoneId, taskIndex, completed } = await request.json();

    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    // Upsert task completion
    const { data, error } = await supabase
      .from("task_completions")
      .upsert({
        roadmap_id: roadmapId,
        milestone_id: milestoneId,
        task_index: taskIndex,
        completed,
        completed_at: completed ? new Date().toISOString() : null,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("Error updating task:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    // Get roadmap ID parameter
    const url = new URL(request.url);
    const roadmapId = url.searchParams.get("roadmapId");

    if (!roadmapId) {
      return NextResponse.json({ error: "Missing roadmapId" }, { status: 400 });
    }

    // Get all task completions for the roadmap
    const { data, error } = await supabase
      .from("task_completions")
      .select()
      .eq("roadmap_id", roadmapId);

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("Error fetching tasks:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

