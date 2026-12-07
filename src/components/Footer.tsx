import Link from "next/link";

export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>청주 컴퓨터학원 커리어랩 · SBS아카데미컴퓨터AIX학원</strong>
            <p>
              충청북도 청주시 상당구 상당로 58, 4층(문화동) | 대표문의 043-900-8681 | 교육담당 1-1팀
            </p>
          </div>
          <div className="footer-links">
            <Link href="/#diagnosis">30초 진단</Link>
            <Link href="/#guides">툴 가이드</Link>
            <Link href="/privacy">개인정보처리방침</Link>
          </div>
        </div>
      </footer>

      <aside className="quick-dock" aria-label="빠른 메뉴">
        <a href="#consult">상담</a>
        <a href="tel:0439008681">전화</a>
        <Link href="/#guides">가이드</Link>
        <a href="#top">위로</a>
      </aside>

      <div className="mobile-bottom-cta">
        <a href="#consult" className="btn btn-amber btn-full">
          1분 수강료·국비 조회하기
        </a>
      </div>
    </>
  );
}
