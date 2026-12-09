import type { Metadata } from "next";
import { Antonio, Montserrat } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/themeProvider";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const antonio = Antonio({ 
  subsets: ["latin"],
  variable: "--font-antonio",
});

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${antonio.variable} ${montserrat.variable}`}>
      <head>
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: `
                .animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right,
                .animate-on-scroll-scale, .stagger-children > *, .animate-fade-in-up,
                .resume-layout, .resume-layout h2, .resume-layout > p, .resume-layout .not-prose {
                  opacity: 1 !important;
                  transform: none !important;
                  animation: none !important;
                }
              `,
            }}
          />
        </noscript>
      </head>
      <body className={`${antonio.className} antialiased`}>
        <ThemeProvider 
          attribute="class" 
          defaultTheme="system" 
          enableSystem
          disableTransitionOnChange={false}
        >
          <div className="min-h-screen flex flex-col">
            <div className="flex-1 mx-auto w-full max-w-5xl px-4 py-6">
              <Header />
              <main>{children}</main>
            </div>
            <div className="mx-auto w-full max-w-5xl px-4">
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}