import "./globals.css";
import Image from "next/image";
import { Instrument_Sans, Alata, Spline_Sans_Mono } from "next/font/google";
import { getContent } from "../lib/content";

export const instant = false;

const head = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--f-head",
});
const body = Alata({ subsets: ["latin"], weight: "400", variable: "--f-body" });
const mono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--f-mono",
});
export const metadata = {
  title:
    "BanaGirl Sanitary Pads | Biodegradable pads from banana fibre, made in Kenya",
  description:
    "Biodegradable sanitary pads made in Kenya from banana pseudo-stem fibre at Chuka University Science and Research Park.",
};
const links = [
  ["Why BanaGirl", "#challenge"],
  ["Product", "#product"],
  ["Science & Production", "#science"],
  ["Impact & SDGs", "#impact"],
];
const logo = (h: string) => (
  <Image
    src="/images/logo.WebP"
    alt="BanaGirl Sanitary Pads logo"
    width={180}
    height={56}
    unoptimized
    className={h + " w-auto self-start rounded"}
  />
);
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const c = await getContent();
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
      </head>
      <body className={`${head.variable} ${body.variable} ${mono.variable}`}>
        <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5 lg:px-8">
            <a href="/#top" aria-label="BanaGirl home">
              {logo("h-11")}
            </a>
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-8 md:flex"
            >
              {links.map(([t, h]) => (
                <a
                  key={h}
                  href={"/" + h}
                  className="font-label text-label-lg text-light-on-surface-variant transition-colors duration-150 hover:text-light-primary"
                >
                  {t}
                </a>
              ))}
            </nav>
            <a
              href="/#inquiry"
              data-preset={c.partner.categories[0]}
              className="inline-flex items-center rounded-full bg-light-secondary px-5 py-2.5 font-label text-label-lg text-light-on-secondary transition-colors duration-150 hover:bg-light-primary"
            >
              Partner / Invest
            </a>
          </div>
        </header>
        {children}
        <footer className="bg-light-primary text-light-on-primary">
          <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
            <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div>
                <p className="font-headline text-headline-md text-light-on-primary">
                  BanaGirl
                </p>
                <p className="mt-1 font-body text-body-sm text-light-on-primary-container">
                  Biodegradable sanitary pads from banana fibre
                </p>
              </div>
              <nav
                aria-label="Footer"
                className="flex flex-wrap items-center gap-x-8 gap-y-3"
              >
                {links.map(([t, h]) => (
                  <a
                    key={h}
                    href={"/" + h}
                    className="font-label text-label-md text-light-on-primary-container underline-offset-8 transition-colors duration-150 hover:text-light-on-primary hover:underline"
                  >
                    {t}
                  </a>
                ))}
                <a
                  href="/#inquiry"
                  className="font-label text-label-md text-light-on-primary underline underline-offset-8"
                >
                  Partner / Invest
                </a>
              </nav>
            </div>
            <div className="mt-12 flex flex-col justify-between gap-2 border-t border-light-on-primary/15 pt-6 font-body text-body-sm text-light-on-primary-container md:flex-row">
              <span>{c.location}</span>
              <span>
                &copy; {new Date().getFullYear()} {c.brand}
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
