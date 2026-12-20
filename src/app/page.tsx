import Image from "next/image";
import { getContent } from "../lib/content";
import R from "../components/R";
import Inquiry from "../components/Inquiry";
import { btn } from "../lib/ui";

export const instant = false;

const Ic = ({ n, c = "" }: { n: string; c?: string }) => (
  <span className={"material-symbols-outlined " + c} aria-hidden="true">
    {n}
  </span>
);
const Photo = ({
  i,
  p = false,
  c = "",
}: {
  i: { src: string; alt: string };
  p?: boolean;
  c?: string;
}) => (
  <Image
    src={i.src}
    alt={i.alt}
    fill
    priority={p}
    sizes="(max-width:1024px) 100vw, 50vw"
    className={"object-cover " + c}
  />
);
const h2 =
  "font-headline text-display-md-mobile text-balance text-light-on-surface md:text-display-md";
const card =
  "rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5";

export default async function Home() {
  const c = await getContent();
  const h = c.home,
    p = c.problem,
    pr = c.product,
    s = c.science,
    im = c.impact,
    pt = c.partner;
  const rec = ["science", "verified", "workspace_premium", "public"];
  const ben = ["compost", "flag", "air", "inventory_2"];
  const facts = s.facts ?? [
    {
      k: "RAW MATERIAL",
      t: "Upcycled Banana Pseudo-Stem",
      d: "Zero additional arable land or water required beyond existing banana cultivation.",
    },
    {
      k: "QUALITY & CAPACITY",
      t: "University-Incubated QA",
      d: "Standardized absorbency testing and scalable batch production for institutional orders.",
    },
  ];
  const aud = pt.audiences ?? [
    {
      t: "Impact Investors",
      d: "Request our investor deck, unit economics, and production expansion roadmap.",
      i: "trending_up",
    },
    {
      t: "NGOs, Schools & County Governments",
      d: "Request bulk pricing, delivery timelines, and physical product samples.",
      i: "local_shipping",
    },
  ];
  const focus = pt.focus ?? [
    "Request Bulk Quote & Samples",
    "Impact Investment Brief",
    "County / School Pilot Program",
  ];
  return (
    <main id="top">
      {/* Hero */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-light-primary py-20 lg:min-h-[640px] lg:py-28">
        <Photo i={c.images.hero} p />
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center lg:px-8">
          <h1 className="intro text-balance font-headline text-display-lg-mobile text-light-on-primary md:text-display-lg">
            {h.title}
          </h1>
          <p className="intro d1 max-w-prose text-pretty font-body text-body-lg text-light-on-primary">
            {h.lead}
          </p>
          <div className="intro d2 flex flex-wrap items-center justify-center gap-4 pt-2">
            <a href="#inquiry" data-preset={pt.categories[0]} className={btn}>
              {h.cta1}
            </a>
            <a
              href="#inquiry"
              data-preset={pt.categories[2]}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-light-on-primary bg-light-surface-container-lowest px-7 py-3.5 font-label text-label-lg text-light-primary transition-colors duration-150 hover:bg-light-surface-variant"
            >
              {h.cta2}
            </a>
          </div>
        </div>
      </section>

      {/* Credibility */}
      <section
        aria-label="Institutional recognition and partners"
        className="border-y border-light-outline-variant bg-light-surface-container-low py-8"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {c.recognition.map((r: any, i: number) => (
            <R key={r.name} d={i * 80}>
              <div className="flex items-start gap-3">
                <Ic n={rec[i % 4]} c="mt-0.5 text-[22px] text-light-primary" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-headline text-title-md text-light-on-surface">
                    {r.name}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {r.note}
                  </span>
                </div>
              </div>
            </R>
          ))}
        </div>
      </section>

      {/* Problem and solution */}
      <section id="challenge" className="bg-light-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <R>
            <h2 className={h2 + " mb-12 max-w-2xl"}>{p.title}</h2>
          </R>
          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {[
              {
                t: p.pTitle,
                x: p.pText,
                l: p.pPoints,
                ic: "close",
                cs: "border-light-outline-variant bg-light-surface-container-low",
                ics: "text-light-secondary",
                tc: "text-light-on-surface-variant",
              },
              {
                t: p.sTitle,
                x: p.sText,
                l: p.sPoints,
                ic: "check_circle",
                cs: "border-light-primary bg-light-surface-container-lowest shadow-sm",
                ics: "text-light-primary",
                tc: "text-light-on-surface",
              },
            ].map((k, n) => (
              <R key={k.t} d={n * 120} className="h-full">
                <article
                  className={
                    "flex h-full flex-col justify-between gap-6 rounded-lg border p-8 " +
                    k.cs
                  }
                >
                  <div className="flex flex-col gap-4">
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {k.t}
                    </h3>
                    <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                      {k.x}
                    </p>
                  </div>
                  <ul className="flex flex-col gap-3 border-t border-light-outline-variant pt-5">
                    {k.l.map((x: string) => (
                      <li
                        key={x}
                        className={
                          "flex items-start gap-2.5 text-body-sm " + k.tc
                        }
                      >
                        <Ic n={k.ic} c={"mt-0.5 text-[18px] " + k.ics} />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* Product */}
      <section
        id="product"
        className="bg-light-surface-container-low py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <R className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-light-surface-container">
                  <Photo
                    i={c.images.pads}
                    c="scale-[1.18] object-[center_42%]"
                  />
                </div>
              </div>
            </R>
            <R d={120} className="flex flex-col gap-6 lg:col-span-6">
              <div>
                <h2 className={h2}>{pr.title}</h2>
                <p className="mt-3 text-pretty font-body text-body-md text-light-on-surface-variant">
                  {pr.lead}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pr.benefits.map((b: any, i: number) => (
                  <div key={b.t} className={card}>
                    <Ic n={ben[i % 4]} c="text-[22px] text-light-primary" />
                    <h3 className="mt-2 font-headline text-title-md text-light-on-surface">
                      {b.t}
                    </h3>
                    <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                      {b.d}
                    </p>
                  </div>
                ))}
              </div>
            </R>
          </div>
          <R>
            <div className="mt-12 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 lg:p-8">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
                {pr.steps.map((x: any, i: number) => (
                  <div key={x.t} className="flex items-center gap-4">
                    <span
                      className={
                        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-label-md " +
                        (i === 2
                          ? "bg-light-primary text-light-on-primary"
                          : "bg-light-surface-variant text-light-primary")
                      }
                    >
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-headline text-title-md text-light-on-surface">
                        {x.t}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {x.d}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </R>
        </div>
      </section>

      {/* Science */}
      <section id="science" className="bg-light-surface py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
          <R className="flex flex-col gap-6 lg:col-span-6">
            <h2 className={h2}>{s.title}</h2>
            <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
              {s.lead}
            </p>
            <div className="grid grid-cols-1 gap-4 border-t border-light-outline-variant pt-6 sm:grid-cols-2">
              {facts.map((f: any) => (
                <div key={f.t}>
                  <span className="font-mono text-label-sm text-light-primary">
                    {f.k}
                  </span>
                  <p className="mt-1 font-headline text-title-md text-light-on-surface">
                    {f.t}
                  </p>
                  <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                    {f.d}
                  </p>
                </div>
              ))}
            </div>
          </R>
          <R d={120} className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                [c.images.one, s.captionOne],
                [c.images.two, s.captionTwo],
              ].map(([im2, cap]: any) => (
                <figure
                  key={cap}
                  className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-3 shadow-sm"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-light-surface-container">
                    <Photo i={im2} />
                  </div>
                  <figcaption className="px-1 pb-1 pt-3 font-body text-body-sm text-light-on-surface-variant">
                    {cap}
                  </figcaption>
                </figure>
              ))}
            </div>
          </R>
        </div>
      </section>

      {/* Impact */}
      <section
        id="impact"
        className="bg-light-primary py-16 text-light-on-primary lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <R>
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h2
                className={
                  h2.replace("text-light-on-surface", "text-light-on-primary") +
                  " max-w-2xl"
                }
              >
                {im.title}
              </h2>
              <p className="max-w-md text-pretty font-body text-body-md text-light-on-primary-container">
                {im.lead}
              </p>
            </div>
          </R>
          <div className="grid grid-cols-1 gap-6 border-y border-light-on-primary/20 py-10 sm:grid-cols-3">
            {im.stats.map((x: any, i: number) => (
              <R key={x.t} d={i * 100}>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-metric-mobile tabular-nums md:text-mono-metric">
                    {x.n}
                  </span>
                  <span className="font-headline text-title-md">{x.t}</span>
                  <span className="font-body text-body-sm text-light-on-primary-container">
                    {x.d}
                  </span>
                </div>
              </R>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {im.sdgs.map((x: any, i: number) => (
              <R key={x.n} d={i * 70}>
                <div className="flex h-full flex-col gap-2 rounded-lg bg-light-primary-container p-5">
                  <span className="inline-flex w-fit rounded-full bg-light-on-primary px-2.5 py-0.5 font-mono text-label-sm text-light-primary">
                    {x.n}
                  </span>
                  <h3 className="font-headline text-title-md">{x.t}</h3>
                  <p className="font-body text-body-sm text-light-on-primary-container">
                    {x.d}
                  </p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section
        id="inquiry"
        className="bg-light-surface-container-low py-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-8">
          <R className="flex flex-col gap-6 lg:col-span-5">
            <h2 className={h2}>{pt.title}</h2>
            <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
              {pt.lead}
            </p>
            <div className="flex flex-col gap-4 border-t border-light-outline-variant pt-6">
              {aud.map((a: any, i: number) => (
                <div key={a.t} className="flex items-start gap-3">
                  <Ic
                    n={a.i ?? ["trending_up", "local_shipping"][i % 2]}
                    c="mt-0.5 text-[20px] text-light-primary"
                  />
                  <div>
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      {a.t}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {a.d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </R>
          <R d={120} className="lg:col-span-7">
            <Inquiry cats={pt.categories} focus={focus} ok={pt.success} />
          </R>
        </div>
      </section>
    </main>
  );
}
