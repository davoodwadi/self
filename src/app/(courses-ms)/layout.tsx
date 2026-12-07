import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import { DynamicFooter } from "@/components/slide-components/DynamicFooter";
import { CourseChrome, ReaderPrefsBoot } from "@/components/a11y/CourseChrome";
import { MS_DIR, readCurriculum } from "@/lib/curriculum";

const MS = readCurriculum(MS_DIR);

// Public Sans sets every line, headings and labels included.
const publicSans = Public_Sans({
  variable: "--font-public",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: MS.title,
    template: `%s | ${MS.title}`,
  },
  description: MS.summary,
  icons: {
    icon: "/icon-large.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={publicSans.variable}>
      <body className="antialiased">
        <ReaderPrefsBoot />
        {children}
        <CourseChrome />
        <DynamicFooter />
      </body>
    </html>
  );
}
