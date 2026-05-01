import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./theme.css";

const dmSans = DM_Sans({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700", "800"], // Added weights for headers
  variable: "--font-sans" 
});
const jbMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono" 
});

export const metadata: Metadata = {
  title: "FE MasterClass | React for Angular Devs",
  description: "Front-end Bootcamp styling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${jbMono.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
