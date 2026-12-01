import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getFirebaseAdmin, isFirebaseAdminReady } from "@/lib/firebase/admin";
import { getInvalidFirebaseAdminVars } from "@/lib/env";

const sessionSchema = z.object({
  idToken: z.string().min(10).max(5000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = sessionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid session token payload" }, { status: 400 });
    }

    if (!isFirebaseAdminReady()) {
      const invalidVars = getInvalidFirebaseAdminVars();
      if (process.env.NODE_ENV === "production") {
        return NextResponse.json(
          {
            error: "Server authentication is not configured",
            invalidVars,
          },
          { status: 503 }
        );
      }
      return NextResponse.json({ ok: true, mode: "dev-unverified" });
    }

    const { auth } = getFirebaseAdmin();
    const decoded = await auth.verifyIdToken(parsed.data.idToken);

    const res = NextResponse.json({ ok: true, uid: decoded.uid });
    const isProd = process.env.NODE_ENV === "production";
    const maxAge = 60 * 60 * 24 * 30; // 30 days

    res.cookies.set("saathi_session", parsed.data.idToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge,
    });
    res.cookies.set("saathi_auth_uid", decoded.uid, {
      httpOnly: false,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge,
    });
    res.cookies.set("saathi_guest_mode", "", {
      path: "/",
      maxAge: 0,
    });

    return res;
  } catch (err: unknown) {
    const code =
      err && typeof err === "object" && "code" in err
        ? String((err as { code: unknown }).code)
        : "session/verify-failed";
    console.error("[auth-session]", { code });
    return NextResponse.json({ error: "Invalid or expired session", code }, { status: 401 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set("saathi_session", "", { path: "/", maxAge: 0 });
  res.cookies.set("saathi_auth_uid", "", { path: "/", maxAge: 0 });
  res.cookies.set("saathi_guest_mode", "", { path: "/", maxAge: 0 });
  return res;
}
