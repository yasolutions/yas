import { Inter } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Your Account Solutions - Professional Accounting & Payroll Services Singapore",
  description: "Professional accounting, bookkeeping, and payroll services in Singapore. Certified accountant ensuring full compliance with ACRA, IRAS, CPF, and MOM regulations.",
  keywords: "accounting services singapore, bookkeeping singapore, payroll services, tax filing singapore, financial reporting",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
