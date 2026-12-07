import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";
import { DynamicFooter } from "@/components/slide-components/DynamicFooter";
import { CourseChrome, ReaderPrefsBoot } from "@/components/a11y/CourseChrome";
import { DME_DIR, readCurriculum } from "@/lib/curriculum";

const DME = readCurriculum(DME_DIR);

// Libre Franklin sets every line, headings and plate labels included.
const franklin = Libre_Franklin({
  variable: "--font-franklin",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: DME.title,
    template: `%s | ${DME.title}`,
  },
  description: DME.summary,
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
    <html lang="en" suppressHydrationWarning className={franklin.variable}>
      <body className="antialiased">
        <ReaderPrefsBoot />
        {children}
        <CourseChrome />
        <DynamicFooter />
      </body>
    </html>
  );
}
