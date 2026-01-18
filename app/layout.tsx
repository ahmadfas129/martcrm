import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mart CRM - Customer Relationship Management",
  description: "The #1 CRM platform for scaling companies. Manage leads, deals, and customer relationships with ease.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  );
}
