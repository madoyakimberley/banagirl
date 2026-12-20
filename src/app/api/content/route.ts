import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verify } from "../../../lib/auth";
import { saveContent } from "../../../lib/content";

export async function POST(req: NextRequest) {
  if (!(await verify(req.cookies.get("bg_admin")?.value))) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 },
    );
  }

  const d = await req.json().catch(() => null);
  if (!d || !d.home || !d.images || !d.impact) {
    return NextResponse.json(
      { ok: false, error: "Invalid content" },
      { status: 400 },
    );
  }

  try {
    await saveContent(d);
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Save failed:", err);
    return NextResponse.json(
      { ok: false, error: err?.message || "Write failed" },
      { status: 500 },
    );
  }
}
