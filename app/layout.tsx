import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ColdCraft AI — Cold Emails That Actually Get Replies",
  description:
    "Generate AI-powered personalized cold emails for jobs, internships, networking, sales and more. Craft outreach that gets responses.",
  keywords: ["cold email", "AI email generator", "outreach", "job application", "networking"],
  openGraph: {
    title: "ColdCraft AI",
    description: "Generate personalized cold emails that actually get replies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#030303] text-white antialiased">{children}</body>
    </html>
  );
}
