import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { getData } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const data = getData();

export const metadata: Metadata = {
  title: `${data.profile.name.en} — ${data.profile.title.en}`,
  description: data.profile.summary.en,
  keywords: [
    "Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Laravel",
    data.profile.name.en,
  ],
  authors: [{ name: data.profile.name.en }],
  openGraph: {
    title: `${data.profile.name.en} — ${data.profile.title.en}`,
    description: data.profile.tagline.en,
    type: "website",
  },
};

// Runs before paint to set theme/lang and avoid a flash of the wrong mode.
const noFlashScript = `
(function () {
  try {
    var t = localStorage.getItem('theme');
    if (!t) t = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    var l = localStorage.getItem('locale') || 'en';
    var root = document.documentElement;
    if (t === 'dark') root.classList.add('dark');
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className={`${inter.variable} ${cairo.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
