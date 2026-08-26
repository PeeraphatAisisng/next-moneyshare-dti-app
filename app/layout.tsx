import type { Metadata } from "next";
import { Sarabun } from "next/font/google";
import "./globals.css";

const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Money Share Calculater",
  description: "เว็บไซต์คำนวณเงินและค่าใช้จ่ายที่จะหารกัน",
  keywords: ["คำนวณเงิน", "monney", "share"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${sarabun.className} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
