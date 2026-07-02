import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "./globals.css";

// Cairo: confident, geometric Arabic display face for headings — carries the
// same "fashion-editorial" presence Bodoni gave the Latin version.
// Tajawal: clean, low-contrast Arabic body face, tuned for long-form legibility.
const display = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const body = Tajawal({
  subsets: ["arabic", "latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://urbanvogue.store"),
  title: {
    default: "أوربان فوغ — ارتدِ إرثك",
    template: "%s — أوربان فوغ",
  },
  description:
    "أوربان فوغ دار أزياء فاخرة لمن يرتدون بوعي وذوق. قطع مدروسة، مصنوعة لتدوم.",
  openGraph: {
    title: "أوربان فوغ — ارتدِ إرثك",
    description: "أزياء فاخرة مدروسة. اكتشف المجموعة الحالية من أوربان فوغ.",
    images: ["/images/uv-logo.jpeg"],
    siteName: "Urban Vogue",
  },
  icons: {
    icon: "/images/uv-logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
