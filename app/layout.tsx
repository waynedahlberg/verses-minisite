import type { Metadata, Viewport } from "next";
import { CookieBanner13 } from "@/components/cookie-banner13";
import { Footer } from "@/components/site/footer";
import { AppToaster } from "@/components/site/toaster";
import { allo } from "@/fonts/allo";
import { cn } from "@/lib/utils";
import { MotionConfig } from "motion/react";
import { Inter } from "next/font/google";
import "./styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-sans",
});

/** Matches `--color-slate-50` / `--color-slate-950` used as `--background`. */
const BACKGROUND_LIGHT = "#f8fafc";
const BACKGROUND_DARK = "#020617";

export const metadata: Metadata = {
  title: "Preview",
  description: "Placeholder page",
  appleWebApp: {
    capable: true,
    title: "Verses",
    statusBarStyle: "black-translucent",
  },
};

const themeScript = `(function(){try{var mq=window.matchMedia("(prefers-color-scheme: dark)");var apply=function(){var dark=mq.matches;document.documentElement.classList.toggle("dark",dark);document.documentElement.style.colorScheme=dark?"dark":"light"};apply();mq.addEventListener("change",apply)}catch(e){}})()`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: BACKGROUND_LIGHT },
    { media: "(prefers-color-scheme: dark)", color: BACKGROUND_DARK },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("min-h-dvh", allo.variable, "font-sans", inter.variable)} suppressHydrationWarning>
      <body className={`${allo.className} min-h-dvh antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <MotionConfig reducedMotion="user">
          <div className="isolate flex min-h-dvh flex-col bg-background pt-[env(safe-area-inset-top)] text-foreground">
            {children}
            <Footer />
            <AppToaster />
            <CookieBanner13 />
          </div>
        </MotionConfig>
      </body>
    </html>
  );
}
