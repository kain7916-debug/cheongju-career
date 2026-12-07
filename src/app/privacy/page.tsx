import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "청주 커리어랩(SBS아카데미컴퓨터AIX학원 청주지점) 개인정보 수집·이용 안내.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="section-paper policy-wrap">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="policy-card">
            <span className="eyebrow">PRIVACY POLICY</span>
            <h1>개인정보 수집·이용 안내</h1>
            <p>
              청주 컴퓨터학원 커리어랩(SBS아카데미컴퓨터AIX학원)은 수강료 조회 및 1:1 진로·국비지원
              상담 안내를 위해 아래와 같이 최소한의 개인정보를 수집·이용합니다.
            </p>
            <div>
              <h2>1. 수집 항목</h2>
              <p>이름, 휴대폰 번호, 관심 분야(과정), 상담 신청 시 선택한 희망 시간대 및 신분 정보</p>
            </div>
            <div>
              <h2>2. 수집 및 이용 목적</h2>
              <p>수강료·개강 일정 안내, 국비지원 대상 여부 확인, 1:1 맞춤 교육 과정 상담 진행</p>
            </div>
            <div>
              <h2>3. 보유 및 이용 기간</h2>
              <p>수집일로부터 최대 3년 보관 후 지체 없이 파기하며, 수신 거부 요청 시 즉시 파기합니다.</p>
            </div>
            <div>
              <h2>4. 문의 및 개인정보 관리</h2>
              <p>
                지점명: SBS아카데미컴퓨터AIX학원 청주지점 (충청북도 청주시 상당구 상당로 58, 4층)
                <br />
                대표문의: 043-900-8681 | 교육담당: 1-1팀
              </p>
            </div>
            <div>
              <Link href="/" className="btn btn-amber btn-sm">
                ← 메인으로 돌아가기
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
