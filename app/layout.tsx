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

export const metadata: Metadata = {
  title: "Preview",
  description: "Placeholder page",
};

const themeScript = `(function(){try{var mq=window.matchMedia("(prefers-color-scheme: dark)");var apply=function(){var dark=mq.matches;document.documentElement.classList.toggle("dark",dark);document.documentElement.style.colorScheme=dark?"dark":"light"};apply();mq.addEventListener("change",apply)}catch(e){}})()`;

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full", allo.variable, "font-sans", inter.variable)} suppressHydrationWarning>
      <body className={`${allo.className} min-h-full antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <MotionConfig reducedMotion="user">
          <div className="isolate flex min-h-dvh flex-col bg-background text-foreground">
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
