import { NextResponse } from "next/server";
const esc = (s: unknown) =>
  String(s ?? "")
    .replace(
      /[&<>]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] as string,
    )
    .slice(0, 2000);
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ ok: true });
  if (!b.name || !b.organization || !/^\S+@\S+\.\S+$/.test(b.email || ""))
    return NextResponse.json({ ok: false }, { status: 400 });
  const { RESEND_API_KEY: k, RESEND_FROM: from, INQUIRY_TO: to } = process.env;
  if (!k || !from || !to)
    return NextResponse.json({ ok: false }, { status: 500 });
  const html = [
    "category",
    "focus",
    "organization",
    "region",
    "notes",
    "name",
    "email",
  ]
    .map((f) => `<p><b>${f}:</b> ${esc(b[f])}</p>`)
    .join("");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${k}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: b.email,
      subject: `BanaGirl inquiry: ${esc(b.category)} from ${esc(b.organization)}`,
      html,
    }),
  });
  return NextResponse.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
}
