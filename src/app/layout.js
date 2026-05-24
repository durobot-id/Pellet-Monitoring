import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "Pellet Moisture Monitoring - IoT Industrial Dashboard",
  description: "Real-time industrial IoT dashboard monitoring moisture levels of pellet materials. Features custom thresholds, connection checks, visual graphs, alerts, and log exports.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased light`} style={{ colorScheme: "light" }}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900" style={{ backgroundColor: "#f8fafc", color: "#0f172a" }}>
        {children}
      </body>
    </html>
  );
}
