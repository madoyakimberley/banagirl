"use client";
import { useEffect, useState } from "react";
import { btn, btn2, field } from "../lib/ui";
const T = ["Partnership Type", "Organization & Scope", "Contact & Submit"];
function Choice({
  t,
  name,
  opts,
  val,
  set,
}: {
  t: string;
  name: string;
  opts: string[];
  val: string;
  set: (v: string) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 font-label text-label-md text-light-on-surface">
        {t}
      </legend>
      <div className="flex flex-wrap gap-2">
        {opts.map((o) => (
          <label
            key={o}
            className="cursor-pointer rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-label-md text-light-on-surface transition-colors duration-150 hover:bg-light-surface-variant has-[:checked]:border-light-primary has-[:checked]:bg-light-primary has-[:checked]:text-light-on-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-light-primary has-[:focus-visible]:ring-offset-2"
          >
            <input
              type="radio"
              name={name}
              value={o}
              checked={val === o}
              onChange={() => set(o)}
              className="sr-only"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
export default function Inquiry({
  cats,
  focus,
  ok,
}: {
  cats: string[];
  focus: string[];
  ok: string;
}) {
  const [step, setStep] = useState(1),
    [cat, setCat] = useState(cats[0]),
    [foc, setFoc] = useState(focus[0]);
  const [st, setSt] = useState<"idle" | "busy" | "done" | "err">("idle");
  useEffect(() => {
    const f = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("[data-preset]");
      if (a) {
        setCat(a.getAttribute("data-preset") || cats[0]);
        setStep(1);
      }
    };
    document.addEventListener("click", f);
    return () => document.removeEventListener("click", f);
  }, [cats]);
  const next = (e: React.MouseEvent<HTMLButtonElement>) => {
    const els =
      e.currentTarget
        .closest("[data-step]")
        ?.querySelectorAll("input,select,textarea") ?? [];
    for (const el of Array.from(els) as HTMLInputElement[])
      if (!el.checkValidity()) {
        el.reportValidity();
        return;
      }
    setStep(step + 1);
  };
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSt("busy");
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;
    const r = await fetch("/api/inquiry", {
      method: "POST",
      body: JSON.stringify({ ...d, name: d.contact_name }),
    });
    setSt(r.ok ? "done" : "err");
  }
  const Lbl = ({ t, children }: { t: string; children: React.ReactNode }) => (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-label-md text-light-on-surface">
        {t}
      </span>
      {children}
    </label>
  );
  const Back = ({ to }: { to: number }) => (
    <button type="button" onClick={() => setStep(to)} className={btn2}>
      Back
    </button>
  );
  return (
    <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm sm:p-8">
      {st === "done" ? (
        <div className="flex items-start gap-3" role="status">
          <span
            className="material-symbols-outlined mt-0.5 text-[22px] text-light-primary"
            aria-hidden="true"
          >
            check_circle
          </span>
          <div>
            <h3 className="font-headline text-title-md text-light-on-surface">
              Inquiry Recorded
            </h3>
            <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
              {ok}
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6 flex flex-col gap-3 border-b border-light-outline-variant pb-5">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-label-sm text-light-primary">
                STEP {step} OF 3
              </span>
              <span className="font-headline text-title-md text-light-on-surface">
                {T[step - 1]}
              </span>
            </div>
            <div
              className="grid grid-cols-3 gap-2"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={3}
              aria-valuenow={step}
              aria-label="Inquiry form progress"
            >
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={
                    "h-1.5 rounded-full transition-colors duration-150 " +
                    (n <= step
                      ? "bg-light-primary"
                      : "bg-light-surface-variant")
                  }
                />
              ))}
            </div>
          </div>
          <form onSubmit={go} className="flex flex-col gap-6">
            <div data-step hidden={step !== 1} className="flex flex-col gap-5">
              <Choice
                t="Partner Category"
                name="category"
                opts={cats}
                val={cat}
                set={setCat}
              />
              <Choice
                t="Inquiry Focus"
                name="focus"
                opts={focus}
                val={foc}
                set={setFoc}
              />
              <div className="flex flex-col-reverse items-stretch gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Tailored for institutional partners.
                </span>
                <button type="button" onClick={next} className={btn}>
                  Next: Scope
                </button>
              </div>
            </div>
            <div data-step hidden={step !== 2} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Lbl t="Organization / Institution">
                  <input
                    name="organization"
                    required
                    placeholder="e.g. Tharaka-Nithi County Education Office"
                    className={field}
                  />
                </Lbl>
                <Lbl t="Target Region / County">
                  <input
                    name="region"
                    placeholder="e.g. Tharaka-Nithi, Nairobi, East Africa"
                    className={field}
                  />
                </Lbl>
              </div>
              <Lbl t="Project Scope or Estimated Volume">
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Share your estimated monthly pack volume, pilot timeline, or investment focus..."
                  className={field}
                />
              </Lbl>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <Back to={1} />
                <button type="button" onClick={next} className={btn}>
                  Next: Contact
                </button>
              </div>
            </div>
            <div data-step hidden={step !== 3} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Lbl t="Contact Name">
                  <input
                    name="contact_name"
                    required
                    placeholder="Full name"
                    className={field}
                  />
                </Lbl>
                <Lbl t="Work Email">
                  <input
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    placeholder="partnerships@organization.org"
                    className={field}
                  />
                </Lbl>
              </div>
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px]"
              />
              <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4">
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  SELECTED PATHWAY
                </span>
                <p className="mt-1 font-headline text-title-md text-light-on-surface">
                  {cat}, {foc}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <Back to={2} />
                <button
                  disabled={st === "busy"}
                  className={btn + " disabled:opacity-60"}
                >
                  {st === "busy" ? "Sending" : "Submit Partnership Inquiry"}
                </button>
              </div>
              {st === "err" && (
                <p role="alert" className="text-light-error">
                  That did not send. Check your details and try again.
                </p>
              )}
            </div>
          </form>
        </>
      )}
    </div>
  );
}
