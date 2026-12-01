import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const errorLogSchema = z.object({
  flow: z.enum(["sign-in", "sign-up", "magic-link", "google", "forgot-password", "reset-password", "callback"]),
  code: z.string().min(1).max(100),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = errorLogSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    // Log error code only (no email, password, or tokens)
    console.error("[auth-error]", {
      flow: parsed.data.flow,
      code: parsed.data.code,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
