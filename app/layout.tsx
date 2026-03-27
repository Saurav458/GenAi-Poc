import "./globals.css";
import AppShell from "@/components/layout/app-shell";
import { ThemeProvider } from "@/theme/theme-provider";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import RegisterSW from "@/components/offline/register-sw";
import type { Metadata } from "next";

// import { useRouter } from "next/navigation";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "Quality Event App",
  description: "Offline quality event reporting system",
  manifest: "/manifest.json",
};

export default function Wrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        <ThemeProvider>
          <RegisterSW />

          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}