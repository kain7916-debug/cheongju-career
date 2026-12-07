"use client";

import { useState } from "react";
import Link from "next/link";

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">CJ</span>
          <span className="brand-text">
            <strong>청주 컴퓨터학원 커리어랩</strong>
            <small>Cheongju Computer Academy</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="주 메뉴">
          <Link href="/#diagnosis">30초 진단</Link>
          <Link href="/#curriculum">커리큘럼</Link>
          <Link href="/#guides">툴 가이드</Link>
          <Link href="/#reviews">수강생 후기</Link>
          <Link href="/#location">오시는 길</Link>
        </nav>

        <div className="header-actions">
          <a href="tel:0439008681" className="header-tel">
            043-900-8681
          </a>
          <a href="#consult" className="btn btn-amber btn-sm">
            수강료·국비 조회 →
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="메뉴 열기"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="mobile-drawer">
          <Link href="/#diagnosis" onClick={() => setDrawerOpen(false)}>
            30초 진로·국비 진단
          </Link>
          <Link href="/#curriculum" onClick={() => setDrawerOpen(false)}>
            핵심 커리큘럼
          </Link>
          <Link href="/#guides" onClick={() => setDrawerOpen(false)}>
            툴 단축키·설치 가이드
          </Link>
          <Link href="/#reviews" onClick={() => setDrawerOpen(false)}>
            수강생 리얼 후기
          </Link>
          <Link href="/#location" onClick={() => setDrawerOpen(false)}>
            오시는 길 &amp; 버스 노선
          </Link>
        </div>
      )}
    </header>
  );
}
