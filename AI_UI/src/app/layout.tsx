import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Inter, Manrope, Playfair_Display, Outfit, Fira_Code, Plus_Jakarta_Sans, Lora } from "next/font/google";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-fira-code', display: 'swap' });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-plus-jakarta', display: 'swap' });
const lora = Lora({ subsets: ['latin'], variable: '--font-lora', display: 'swap' });

import "./globals.css";
import "./sidebar-fixes.css";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarWrapper } from "@/components/blocks/sidebar-wrapper";
import { ThemeProvider } from "@/providers/theme-provider";
import { ChatProvider } from "@/context/chat-context";
import { ProfileVisibilityFixer } from "@/components/layout/profile-visibility-fixer";

import { cn } from "@/lib/utils";
import Link from 'next/link';
import { BackgroundProvider } from "@/context/background-context";
import { AvatarProvider } from "@/context/avatar-context";
import { Analytics } from "@vercel/analytics/react";
import { BackgroundRenderer } from "@/components/background/background-renderer";
import { LanguageProvider } from "@/context/language-context";
import { FontProvider } from "@/context/font-context";



export const metadata: Metadata = {
  title: "AI Chat Interface",
  description: "Interactive AI chat assistant built with Next.js and shadcn UI",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${inter.variable} ${manrope.variable} ${playfair.variable} ${outfit.variable} ${firaCode.variable} ${plusJakarta.variable} ${lora.variable} antialiased`}
      >
        <ThemeProvider>
          <LanguageProvider>
            <FontProvider>
              <BackgroundProvider>
                { }
                <BackgroundRenderer />
                <AvatarProvider>
                  <ChatProvider>
                    <SidebarWrapper defaultOpen={true}>
                      <div className="grid min-h-screen w-full lg:grid-cols-[200px_1fr] sidebar-container border-none">
                        <AppSidebar className="hidden lg:block border-none" />
                        <main className="transition-all duration-300 w-full p-0 m-0 border-none">{children}</main>
                      </div>
                      <ProfileVisibilityFixer />
                    </SidebarWrapper>
                  </ChatProvider>
                </AvatarProvider>
              </BackgroundProvider>
            </FontProvider>
          </LanguageProvider>
        </ThemeProvider>
        { } { }
        <Analytics />
      </body>
    </html>
  );
}
