"use client";
import { useState, useEffect } from "react";

export function Login() {
  const [p, setP] = useState("");
  const [e, setE] = useState(false);
  const [loading, setLoading] = useState(false);

  async function go(ev: React.FormEvent) {
    ev.preventDefault();
    setLoading(true);
    setE(false);
    const r = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: p }),
    });
    if (r.ok) {
      location.reload();
    } else {
      setE(true);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-[#f6f7f4]">
      <form
        onSubmit={go}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-neutral-200 p-8"
      >
        <div className="mb-6">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1f5c2e] bg-[#1f5c2e]/10 px-3 py-1 rounded-full mb-3">
            BanaGirl Portal
          </span>
          <h1 className="text-2xl font-bold text-neutral-900">Admin Sign In</h1>
          <p className="text-sm text-neutral-600 mt-1">
            Enter your password to access your Control Center.
          </p>
        </div>

        <label className="block mb-4">
          <span className="block text-sm font-medium text-neutral-700 mb-1.5">
            Password
          </span>
          <input
            type="password"
            value={p}
            onChange={(x) => setP(x.target.value)}
            placeholder="••••••••••••"
            required
            className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1f5c2e] focus:border-transparent"
          />
        </label>

        <button
          disabled={loading}
          className="w-full rounded-xl bg-[#1f5c2e] hover:bg-[#174623] text-white font-semibold py-2.5 transition disabled:opacity-60 cursor-pointer"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>

        {e && (
          <p
            className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
            role="alert"
          >
            Wrong password. Please try again.
          </p>
        )}
      </form>
    </div>
  );
}

type J = any;

// One key = one card on the left
const SECTION_TABS: Array<{
  id: string;
  label: string;
  key: string;
}> = [
  { id: "hero", label: "Hero", key: "home" },
  { id: "recognition", label: "Recognition", key: "recognition" },
  { id: "problem", label: "Problem", key: "problem" },
  { id: "product", label: "Product", key: "product" },
  { id: "science", label: "Science", key: "science" },
  { id: "impact", label: "Impact", key: "impact" },
  { id: "partner", label: "Partner", key: "partner" },
  { id: "images", label: "Images", key: "images" },
  { id: "brand", label: "Brand", key: "brand" },
  { id: "location", label: "Location", key: "location" },
];

function formatLabel(key: string | number) {
  return String(key)
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function Field({
  v,
  p,
  set,
}: {
  v: J;
  p: (string | number)[];
  set: (p: (string | number)[], v: string) => void;
}) {
  if (typeof v === "string") {
    const isLong = v.length > 75;
    return (
      <label className="block">
        <span className="block text-xs font-semibold uppercase tracking-wide text-neutral-600 mb-1">
          {formatLabel(p[p.length - 1])}
        </span>
        {isLong ? (
          <textarea
            rows={3}
            value={v}
            onChange={(e) => set(p, e.target.value)}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1f5c2e]/40 focus:border-[#1f5c2e]"
          />
        ) : (
          <input
            type="text"
            value={v}
            onChange={(e) => set(p, e.target.value)}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1f5c2e]/40 focus:border-[#1f5c2e]"
          />
        )}
      </label>
    );
  }

  if (Array.isArray(v)) {
    return (
      <div className="space-y-2.5">
        {v.map((x, i) => (
          <div
            key={i}
            className="rounded-lg bg-neutral-50 border border-neutral-200 p-3 space-y-2"
          >
            <div className="text-xs font-semibold text-[#1f5c2e]">
              Item {i + 1}
            </div>
            <Field v={x} p={[...p, i]} set={set} />
          </div>
        ))}
      </div>
    );
  }

  if (v && typeof v === "object") {
    return (
      <div className="space-y-3">
        {Object.entries(v).map(([k, x]) => (
          <div key={k}>
            {typeof x === "object" && x !== null ? (
              <div className="rounded-lg border border-neutral-200 bg-white p-3.5 space-y-3">
                <h4 className="text-xs font-bold text-[#1f5c2e] uppercase tracking-wider border-b border-neutral-100 pb-1.5">
                  {formatLabel(k)}
                </h4>
                <Field v={x} p={[...p, k]} set={set} />
              </div>
            ) : (
              <Field v={x} p={[...p, k]} set={set} />
            )}
          </div>
        ))}
      </div>
    );
  }

  return null;
}

/* Single-section Live Snapshot matching the active tab */
function LiveSnapshot({
  c,
  activeId,
  activeLabel,
}: {
  c: J;
  activeId: string;
  activeLabel: string;
}) {
  const h = c.home ?? {};
  const p = c.problem ?? {};
  const pr = c.product ?? {};
  const s = c.science ?? {};
  const im = c.impact ?? {};
  const pt = c.partner ?? {};
  const imgs = c.images ?? {};

  return (
    <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
      <div className="bg-neutral-100 border-b border-neutral-200 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs font-medium text-neutral-600">
            Previewing:{" "}
            <strong className="text-neutral-900">{activeLabel}</strong>
          </span>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-[#1f5c2e] hover:underline"
        >
          Open live site ↗
        </a>
      </div>

      <div className="text-neutral-900">
        {activeId === "hero" && (
          <section
            className="relative p-12 text-center text-white"
            style={{
              backgroundImage: imgs.hero?.src
                ? `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${imgs.hero.src})`
                : undefined,
              backgroundColor: "#1f5c2e",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h1 className="text-3xl font-bold leading-tight">{h.title}</h1>
            <p className="mt-3 text-sm text-white/90 max-w-lg mx-auto">
              {h.lead}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <span className="rounded-full bg-[#1f5c2e] px-5 py-2 text-xs font-semibold text-white">
                {h.cta1}
              </span>
              <span className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#1f5c2e]">
                {h.cta2}
              </span>
            </div>
          </section>
        )}

        {activeId === "recognition" && Array.isArray(c.recognition) && (
          <section className="grid grid-cols-2 gap-3 p-6 bg-[#f6f7f4]">
            {c.recognition.map((r: any, i: number) => (
              <div
                key={i}
                className="rounded-lg bg-white p-4 border border-neutral-200"
              >
                <div className="text-sm font-bold text-neutral-900">
                  {r.name}
                </div>
                <div className="text-xs text-neutral-500 mt-1">{r.note}</div>
              </div>
            ))}
          </section>
        )}

        {activeId === "problem" && (
          <section className="p-8">
            <h2 className="text-2xl font-bold mb-6">{p.title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5">
                <h3 className="text-base font-bold">{p.pTitle}</h3>
                <p className="text-sm text-neutral-600 mt-2">{p.pText}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-neutral-600 list-disc list-inside">
                  {(p.pPoints ?? []).map((x: string, i: number) => (
                    <li key={i}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#1f5c2e] bg-white p-5">
                <h3 className="text-base font-bold text-[#1f5c2e]">
                  {p.sTitle}
                </h3>
                <p className="text-sm text-neutral-600 mt-2">{p.sText}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-neutral-800 list-disc list-inside">
                  {(p.sPoints ?? []).map((x: string, i: number) => (
                    <li key={i}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {activeId === "product" && (
          <section className="p-8 bg-[#f6f7f4]">
            <div className="flex flex-col sm:flex-row gap-5 items-center">
              {imgs.pads?.src && (
                <img
                  src={imgs.pads.src}
                  alt={imgs.pads.alt || ""}
                  className="w-36 h-28 object-cover rounded-xl border border-neutral-200 shrink-0"
                />
              )}
              <div>
                <h2 className="text-2xl font-bold">{pr.title}</h2>
                <p className="text-sm text-neutral-600 mt-1.5">{pr.lead}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {(pr.benefits ?? []).map((b: any, i: number) => (
                <div
                  key={i}
                  className="rounded-xl bg-white p-4 border border-neutral-200"
                >
                  <div className="text-sm font-bold">{b.t}</div>
                  <div className="text-xs text-neutral-500 mt-1">{b.d}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {(pr.steps ?? []).map((st: any, i: number) => (
                <div
                  key={i}
                  className="rounded-xl bg-white p-3.5 border border-neutral-200"
                >
                  <span className="text-[11px] font-mono text-[#1f5c2e]">
                    0{i + 1}
                  </span>
                  <div className="text-xs font-bold mt-0.5">{st.t}</div>
                  <div className="text-[11px] text-neutral-500 mt-0.5">
                    {st.d}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeId === "science" && (
          <section className="p-8">
            <h2 className="text-2xl font-bold">{s.title}</h2>
            <p className="text-sm text-neutral-600 mt-2">{s.lead}</p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {[
                [imgs.one, s.captionOne],
                [imgs.two, s.captionTwo],
              ].map(([im2, cap]: any, i: number) =>
                im2?.src ? (
                  <figure
                    key={i}
                    className="rounded-xl border border-neutral-200 p-3 bg-neutral-50"
                  >
                    <img
                      src={im2.src}
                      alt={im2.alt || ""}
                      className="w-full h-36 object-cover rounded-lg"
                    />
                    <figcaption className="text-xs text-neutral-600 mt-2">
                      {cap}
                    </figcaption>
                  </figure>
                ) : null,
              )}
            </div>
          </section>
        )}

        {activeId === "impact" && (
          <section className="p-8 bg-[#1f5c2e] text-white">
            <h2 className="text-2xl font-bold">{im.title}</h2>
            <p className="text-sm text-white/85 mt-2">{im.lead}</p>
            <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-white/20">
              {(im.stats ?? []).map((x: any, i: number) => (
                <div key={i}>
                  <div className="text-2xl font-mono font-bold">{x.n}</div>
                  <div className="text-xs font-semibold mt-0.5">{x.t}</div>
                  <div className="text-[11px] text-white/75 mt-0.5">{x.d}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mt-6">
              {(im.sdgs ?? []).map((x: any, i: number) => (
                <div key={i} className="rounded-xl bg-white/10 p-3">
                  <span className="inline-block rounded-full bg-white text-[#1f5c2e] px-2 py-0.5 text-[10px] font-bold">
                    {x.n}
                  </span>
                  <div className="text-xs font-bold mt-1.5">{x.t}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeId === "partner" && (
          <section className="p-8 bg-[#f6f7f4]">
            <h2 className="text-2xl font-bold">{pt.title}</h2>
            <p className="text-sm text-neutral-600 mt-2">{pt.lead}</p>
            {Array.isArray(pt.categories) && (
              <div className="flex flex-wrap gap-2 mt-5">
                {pt.categories.map((cat: string, i: number) => (
                  <span
                    key={i}
                    className="rounded-full bg-white border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            )}
          </section>
        )}

        {activeId === "images" && (
          <section className="p-8 grid grid-cols-2 gap-3">
            {Object.entries(imgs).map(([k, val]: any) =>
              val?.src ? (
                <div
                  key={k}
                  className="rounded-lg border border-neutral-200 p-2 bg-neutral-50"
                >
                  <img
                    src={val.src}
                    alt={val.alt || ""}
                    className="w-full h-28 object-cover rounded"
                  />
                  <div className="text-[11px] font-semibold text-neutral-700 mt-1.5">
                    {formatLabel(k)}
                  </div>
                </div>
              ) : null,
            )}
          </section>
        )}

        {(activeId === "brand" || activeId === "location") && (
          <section className="p-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {activeLabel}
            </div>
            <div className="text-xl font-bold mt-1">{c[activeId]}</div>
          </section>
        )}
      </div>
    </div>
  );
}

export function Editor({ initial }: { initial: J }) {
  const [showIntro, setShowIntro] = useState(true);
  const [d, setD] = useState<J>(initial);
  const [m, setM] = useState<{ text: string; ok?: boolean } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const allKeys = Object.keys(d || {});
  const mappedKeys = new Set(SECTION_TABS.map((g) => g.key));
  const extraTabs = allKeys
    .filter((k) => !mappedKeys.has(k))
    .map((k) => ({ id: k, label: formatLabel(k), key: k }));

  const tabs = [...SECTION_TABS.filter((g) => g.key in d), ...extraTabs];

  const [activeTabId, setActiveTabId] = useState(tabs[0]?.id ?? "hero");
  const currentTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  const set = (p: (string | number)[], val: string) => {
    const n = structuredClone(d);
    let o = n;
    p.slice(0, -1).forEach((k) => (o = o[k]));
    o[p[p.length - 1]] = val;
    setD(n);
  };

  async function save() {
    setSaving(true);
    setM({ text: "Saving..." });
    try {
      const r = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
        cache: "no-store",
      });
      if (r.ok) {
        setM({ text: "Changes saved", ok: true });
      } else {
        const err = await r.json().catch(() => null);
        setM({
          text: err?.error || "Save failed. Check server logs.",
          ok: false,
        });
      }
    } catch {
      setM({ text: "Save failed. Network error.", ok: false });
    } finally {
      setSaving(false);
    }
  }

  if (showIntro) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-[#f6f7f4] px-6 py-16">
        <div className="max-w-lg w-full text-center bg-white rounded-3xl border border-neutral-200 shadow-lg p-10">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#1f5c2e] bg-[#1f5c2e]/10 px-3 py-1 rounded-full mb-5">
            BanaGirl
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 leading-tight">
            Welcome Pamela.
          </h1>
          <p className="mt-2 text-lg font-medium text-[#1f5c2e]">
            Welcome to your Control Center.
          </p>
          <p className="mt-4 text-base text-neutral-600 max-w-sm mx-auto leading-relaxed">
            Choose any section to edit, watch the live preview update as you
            type, and click <strong>Save changes</strong> when you&apos;re done.
          </p>
          <button
            type="button"
            onClick={() => setShowIntro(false)}
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#1f5c2e] hover:bg-[#174623] text-white font-semibold px-7 py-3 text-base transition cursor-pointer"
          >
            Enter Control Center
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7f4] pt-8 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1f5c2e] bg-[#1f5c2e]/10 px-2.5 py-0.5 rounded-full">
              BanaGirl Control Center
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mt-1.5">
              Edit Site Content
            </h1>
            <p className="text-base text-neutral-700 mt-2 max-w-2xl leading-relaxed">
              Pick a section below to edit. Your changes appear immediately in
              the preview on the right—click <strong>Save changes</strong> when
              you&apos;re ready to publish them to the live site.
            </p>
          </div>
          <div className="flex items-center gap-3 pt-1">
            {m && (
              <span
                role="status"
                className={`text-sm font-semibold ${
                  m.ok === true
                    ? "text-emerald-700"
                    : m.ok === false
                      ? "text-red-600"
                      : "text-neutral-600"
                }`}
              >
                {m.text}
              </span>
            )}
            <button
              onClick={save}
              disabled={saving}
              className="rounded-xl bg-[#1f5c2e] hover:bg-[#174623] text-white font-semibold px-6 py-2.5 text-sm transition disabled:opacity-60 cursor-pointer"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                tab.id === currentTab?.id
                  ? "bg-[#1f5c2e] text-white shadow-sm"
                  : "bg-white text-neutral-700 border border-neutral-200 hover:border-[#1f5c2e]/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Split-screen: One card on left, matching preview on right */}
        {currentTab && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
              <div className="bg-[#1f5c2e] px-4 py-2.5 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">
                  {currentTab.label}
                </h2>
                <span className="h-2 w-2 rounded-full bg-[#f5c842]" />
              </div>
              <div className="p-4">
                <Field v={d[currentTab.key]} p={[currentTab.key]} set={set} />
              </div>
            </section>

            <div className="lg:col-span-7 lg:sticky lg:top-6">
              <LiveSnapshot
                c={d}
                activeId={currentTab.id}
                activeLabel={currentTab.label}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
