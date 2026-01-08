import { NextRequest, NextResponse } from "next/server";
import { getUserByClerkId, syncUser } from "@/actions/user";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const requestId = body?.id as string | undefined;

    // Prefer the authenticated Clerk user from cookies/middleware,
    // fall back to the id passed from the client if present.
    const { userId: authUserId } = await auth();
    const clerkId = authUserId || requestId;

    if (!clerkId) {
      return NextResponse.json(
        { error: "Unauthorized: missing Clerk user" },
        { status: 401 }
      );
    }

    // Try to find existing DB user
    const result = await getUserByClerkId(clerkId);
    if (result?.user) {
      return NextResponse.json({ user: result.user }, { status: 200 });
    }

    // If not found, create/sync the user in dev-mode using your helper
    const syncResult = await syncUser();
    if (!syncResult.success || !syncResult.user) {
      return NextResponse.json(
        { error: "Failed to sync user" },
        { status: 500 }
      );
    }

    // You only use id and credits on the client, extra fields are fine
    return NextResponse.json(
      {
        user: {
          id: syncResult.user.id,
          credits: syncResult.user.credits,
        },
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("API /get-user error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
