import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { DynamicFooter } from "@/components/slide-components/DynamicFooter";
import { CourseChrome, ReaderPrefsBoot } from "@/components/a11y/CourseChrome";
import { MRA_DIR, readCurriculum } from "@/lib/curriculum";

const MRA = readCurriculum(MRA_DIR);

// IBM Plex Sans sets every line, headings included. Its tabular numerals
// suit a course that reads tables and charts.
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: MRA.title,
    template: `%s | ${MRA.title}`,
  },
  description: MRA.summary,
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
    <html lang="en" suppressHydrationWarning className={plexSans.variable}>
      <body className="antialiased">
        <ReaderPrefsBoot />
        {children}
        <CourseChrome />
        <DynamicFooter />
      </body>
    </html>
  );
}
