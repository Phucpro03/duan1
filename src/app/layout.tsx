import type { Metadata } from "next";
import { Be_Vietnam_Pro, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ANNA clothing — Thời trang nữ freesize ngọt ngào tại TP. HCM",
  description:
    "ANNA clothing — hơn 10 năm đồng hành cùng phái đẹp TP. HCM. Đầm váy nữ freesize, set bộ tiểu thư, áo dài cách tân theo mùa và hàng mới về mỗi ngày.",
  keywords: [
    "ANNA clothing",
    "đầm nữ freesize",
    "váy dự tiệc TP. HCM",
    "set bộ nữ tính",
    "áo dài cách tân",
    "thời trang nữ Quận 3",
  ],
  openGraph: {
    title: "ANNA clothing — Thời trang nữ freesize ngọt ngào",
    description:
      "325K+ người theo dõi · 4.2★ Google (340 đánh giá) · 3 cửa hàng tại Quận 3, Gò Vấp & Quận 1.",
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${beVietnam.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1F1B18] font-sans overflow-x-clip selection:bg-[#8E2A2F]/15 selection:text-[#1F1B18]">
        {children}
      </body>
    </html>
  );
}
