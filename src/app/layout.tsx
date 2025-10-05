import type { Metadata } from "next";
// import { Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layouts/navbar";
import Footer from "@/components/layouts/footer";
import { Separator } from "@/components/ui/separator";

// const notoSansSC = Noto_Sans_SC({
//   variable: "--font-noto-sans-sc",
// });

export const metadata: Metadata = {
  title: "Rawpapers - 人报",
  description: "我们的故事，不精雕细琢，不天花乱坠，只有真情实感。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-cn" suppressHydrationWarning>
      <body className={`antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col h-screen">
            <Navbar />
            <main className="h-screen pl-8 pr-8 md:pl-30 md:pr-30 lg:pl-70 lg:pr-70">
              {children}
              <Separator className="h-1 mb-2 mt-2" />
              <Footer />
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
