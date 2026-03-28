export const metadata = {
  title: "CS 상담 내역 분석기",
  description: "쿠팡 CS 상담 내역을 AI로 분석합니다",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
