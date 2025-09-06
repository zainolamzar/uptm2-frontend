import type { Metadata } from "next";
import "../../globals.css";

export const metadata: Metadata = {
  title: "UPTM Marketplace | Made By Zainol Amzar",
  description: "A centralized marketplace for UPTM students, staffs and lecturers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
