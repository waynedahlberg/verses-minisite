import type { Metadata, Viewport } from "next";
import { CookieBanner13 } from "@/components/cookie-banner13";
import { Grain } from "@/components/ui/grain";
import { allo } from "@/fonts/allo";
import { cn } from "@/lib/utils";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./styles/globals.css";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Preview",
  description: "Placeholder page",
};

export const viewport: Viewport = {
  themeColor: "#DB9000",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full", allo.variable, "font-sans", inter.variable)}>
      <body className={`${allo.className} min-h-full antialiased`}>
        <div className="isolate flex min-h-dvh flex-col bg-primary text-primary">
          <Grain />
          {children}
          <Toaster theme="light" position="bottom-right" offset={16} style={{ fontFamily: "inherit" }} />
          <CookieBanner13 />
        </div>
      </body>
    </html>
  );
}
