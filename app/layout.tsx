import type { Metadata, Viewport } from "next";
import { CookieBanner13 } from "@/components/cookie-banner13";
import { Footer } from "@/components/site/footer";
import { AppToaster } from "@/components/site/toaster";
import { Grain } from "@/components/ui/grain";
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

const themeScript = `(function(){try{var key="theme";var stored=localStorage.getItem(key);var theme=stored==="light"||stored==="dark"||stored==="system"?stored:"system";var mq=window.matchMedia("(prefers-color-scheme: dark)");var apply=function(next){var dark=next==="dark"||(next!=="light"&&mq.matches);document.documentElement.classList.toggle("dark",dark);document.documentElement.style.colorScheme=dark?"dark":"light";document.documentElement.dataset.theme=next};apply(theme);mq.addEventListener("change",function(){var current=localStorage.getItem(key);if(current==="light"||current==="dark")return;apply("system")})}catch(e){}})()`;

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#171717" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full", allo.variable, "font-sans", inter.variable)} suppressHydrationWarning>
      <body className={`${allo.className} min-h-full antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <MotionConfig reducedMotion="user">
          <div className="isolate flex min-h-dvh flex-col bg-background text-foreground">
            <Grain />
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
