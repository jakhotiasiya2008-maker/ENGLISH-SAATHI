import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

const awardXpSchema = z.object({
  amount: z.number().int().min(1).max(100),
  reason: z.string().min(1).max(200),
  idempotencyKey: z.string().min(8).max(100),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parse = awardXpSchema.safeParse(body);

    if (!parse.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parse.error.format() },
        { status: 400 }
      );
    }

    const { amount, reason, idempotencyKey } = parse.data;

    // Check user authentication via Authorization Bearer token or verified session cookie
    let uid: string | null = null;
    const authHeader = req.headers.get("authorization");
    const sessionToken = req.cookies.get("saathi_session")?.value;
    const candidateToken = authHeader?.startsWith("Bearer ")
      ? authHeader.split("Bearer ")[1]
      : sessionToken;

    if (candidateToken && adminAuth) {
      try {
        const decoded = await adminAuth.verifyIdToken(candidateToken);
        uid = decoded.uid;
      } catch {
        // Token invalid or expired
      }
    }

    if (!uid && !adminAuth) {
      uid = req.cookies.get("saathi_auth_uid")?.value || null;
    }

    // If guest mode or unauthenticated
    if (!uid) {
      return NextResponse.json({
        success: true,
        mode: "guest",
        awarded: amount,
        reason,
      });
    }

    // If Firebase Admin DB is not configured (e.g. local dev before service account is set)
    if (!adminDb) {
      return NextResponse.json({
        success: true,
        mode: "local-demo",
        awarded: amount,
        reason,
      });
    }

    // Check idempotency in xp_audit_log
    const auditDocRef = adminDb.collection("xp_audit_log").doc(idempotencyKey);
    const existingLog = await auditDocRef.get();

    if (existingLog.exists) {
      return NextResponse.json({
        success: true,
        duplicate: true,
        awarded: 0,
        reason,
        message: "XP already awarded for this activity",
      });
    }

    // Award XP and write audit log atomically
    const batch = adminDb.batch();

    batch.set(auditDocRef, {
      userId: uid,
      amount,
      reason,
      idempotencyKey,
      createdAt: FieldValue.serverTimestamp(),
    });

    const userStatsRef = adminDb.collection("user_stats").doc(uid);
    batch.set(
      userStatsRef,
      {
        total_xp: FieldValue.increment(amount),
        updated_at: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

    await batch.commit();

    return NextResponse.json({
      success: true,
      awarded: amount,
      reason,
      userId: uid,
    });
  } catch (error) {
    console.error("Award XP API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
