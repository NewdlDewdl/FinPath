import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const { userProfile, roadmap } = await request.json();

    // Get current user from auth header
    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 }
      );
    }

    // Upsert profile
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .upsert({
        user_id: user.id,
        name: userProfile.name,
        age: userProfile.age,
        income: userProfile.income,
        location: userProfile.location,
        transition: userProfile.transition,
        timeline: userProfile.timeline,
        current_savings: userProfile.currentSavings,
        has_partner: userProfile.hasPartner,
        dependents: userProfile.dependents,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (profileError) throw profileError;

    // Upsert roadmap
    const { data: savedRoadmap, error: roadmapError } = await supabase
      .from("roadmaps")
      .upsert({
        user_id: user.id,
        profile_id: profile.id,
        roadmap_data: roadmap,
        generated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (roadmapError) throw roadmapError;

    return NextResponse.json({
      success: true,
      data: { profile, roadmap: savedRoadmap },
    });
  } catch (error: any) {
    console.error("Error saving roadmap:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 }
      );
    }

    // Get profile
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select()
      .eq("user_id", user.id)
      .single();

    if (profileError) throw profileError;

    // Get roadmap
    const { data: roadmap, error: roadmapError } = await supabase
      .from("roadmaps")
      .select()
      .eq("profile_id", profile.id)
      .single();

    if (roadmapError) throw roadmapError;

    return NextResponse.json({
      success: true,
      data: {
        profile,
        roadmap: roadmap.roadmap_data,
      },
    });
  } catch (error: any) {
    console.error("Error fetching roadmap:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

