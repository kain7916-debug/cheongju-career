import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "청주 컴퓨터학원 커리어랩 | 맞춤 진로·수강료·국비 조회",
    template: "%s | 청주 컴퓨터학원 커리어랩",
  },
  description:
    "청주 컴퓨터학원 커리어랩. AI·영상·디자인·웹·캐드·인테리어·반도체·자격증 실무 교육. 30초 맞춤 진단, 툴 단축키 가이드, 수강료 및 국비지원 1분 조회.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/fonts-archive/Paperlogy/Paperlogy.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
