import type { Metadata, Viewport } from "next";
import { Grain } from "@/components/ui/grain";
import { allo } from "@/fonts/allo";
import "./styles/globals.css";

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
    <html lang="en" className={`${allo.variable} h-full`}>
      <body className={`${allo.className} min-h-full antialiased`}>
        <div className="isolate flex min-h-dvh flex-col bg-primary text-primary">
          <Grain />
          {children}
        </div>
      </body>
    </html>
  );
}
