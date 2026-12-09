import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import palette from "../brand/website-palette.json";
import "./globals.css";

const brandColors = Object.fromEntries(
  Object.entries(palette.colors).map(([name, value]) => [
    `--${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
    value,
  ]),
) as CSSProperties;

// Set the intro flag before the page paints, including on a hard reload.
const homeIntroScript = `
  (() => {
    const key = "maxandrami:home-intro-seen";
    try {
      if (localStorage.getItem(key) === "1") return;
    } catch {
      return;
    }

    const root = document.documentElement;
    root.setAttribute("data-play-home-intro", "");

    function finishIntro(event) {
      if (!event.target?.hasAttribute?.("data-home-intro-end")) return;
      document.removeEventListener("animationend", finishIntro);
      root.removeAttribute("data-play-home-intro");
      try {
        localStorage.setItem(key, "1");
      } catch {
        // Keep the intro disabled for the current page if storage becomes unavailable.
      }
    }

    document.addEventListener("animationend", finishIntro);
  })();
`;

export const metadata: Metadata = {
  title: "Max + Rami | AI training and implementation",
  description:
    "Max and Rami help teams learn to use AI and design, build, and check repeatable workflows that make everyday work easier.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" style={brandColors} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: homeIntroScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
