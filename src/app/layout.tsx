import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import ThemeProvider from '@/context/themeContext'
import UserProvider from '@/context/userContext'
import CourseProvider from '@/context/coursesContext'
import { ArticleProvider } from '@/context/articleContext'
import SessionProvider from '@/components/SessionProvider'

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "الأوج - منصة تعليمية",
  description: "منصة تعليمية تهدف إلى تطوير مهارات الطلاب وتحسين مستواهم الأكاديمي",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} antialiased font-sans`}>
        <SessionProvider>
          <ThemeProvider>
            <UserProvider>
              <CourseProvider>
                <ArticleProvider>
                  {children}
                </ArticleProvider>
              </CourseProvider>
            </UserProvider>
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
