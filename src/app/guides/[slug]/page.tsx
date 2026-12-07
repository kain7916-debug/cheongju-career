import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TOOL_GUIDES, getToolGuideBySlug } from "@/data/guides";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsultSection } from "@/components/ConsultSection";

export function generateStaticParams() {
  return TOOL_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getToolGuideBySlug(slug);
  if (!guide) return { title: "가이드를 찾을 수 없습니다" };
  return {
    title: guide.title,
    description: `${guide.toolName} ${guide.subtitle}. 공식 무료/학생용 설치 방법과 실무 필수 단축키 치트시트.`,
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getToolGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <>
      <Header />

      <main>
        <section className="hero course-hero section-dark">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="breadcrumb">
                <Link href="/#guides">← 툴 가이드 목록</Link>
                <span>/</span>
                <span>{guide.toolName}</span>
              </div>
              <div className="pill-row">
                <span className="pill pill-cyan">{guide.tag}</span>
                <span className="pill pill-outline">무료 · 공식 라이선스 기준</span>
              </div>
              <h1>{guide.title}</h1>
              <p className="hero-desc">
                {guide.subtitle}. 수강 전 미리 설치하고 손에 익혀두면 첫 수업부터 훨씬 수월합니다.
              </p>
              <div className="hero-cta">
                <a href="#shortcuts" className="btn btn-amber">
                  필수 단축키 바로 보기
                </a>
                <a href="#consult" className="btn btn-ghost">
                  이 툴 실무 과정 상담받기
                </a>
              </div>
            </div>

            <aside className="signal-card">
              <div className="signal-body">
                <div className="signal-head">
                  <span className="signal-eyebrow">OFFICIAL INSTALL GUIDE</span>
                  <span className="live-dot">
                    <i />
                    공식 안전 경로
                  </span>
                </div>
                <p className="signal-title">{guide.toolName} 설치 요약</p>
                <ul className="signal-list" style={{ marginBottom: 16 }}>
                  {guide.installGuide.map((line, i) => (
                    <li key={i} style={{ display: "block", textAlign: "left" }}>
                      <strong style={{ fontWeight: 500, color: "#cbd5e1" }}>
                        {i + 1}. {line}
                      </strong>
                    </li>
                  ))}
                </ul>
                <a href="#consult" className="btn btn-cyan-outline btn-full">
                  독학이 막힌다면? 1:1 커리큘럼 조회 →
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="section-paper" id="shortcuts">
          <div className="container" style={{ maxWidth: 820 }}>
            <div className="section-head">
              <span className="eyebrow">SHORTCUT CHEATSHEET</span>
              <h2>실무에서 가장 많이 쓰는 필수 단축키</h2>
              <p>북마크해 두고 작업할 때마다 꺼내 보세요.</p>
            </div>

            <div className="shortcut-list">
              {guide.shortcuts.map(([label, keys]) => (
                <div key={label} className="shortcut-item">
                  <span>{label}</span>
                  <kbd>{keys}</kbd>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#consult" className="btn btn-amber">
                {guide.relatedTrackLabel} 수강료·시간표 조회 →
              </a>
              <Link href="/#curriculum" className="btn btn-cyan-outline">
                관련 커리큘럼 전체 보기
              </Link>
            </div>
          </div>
        </section>

        {/* 다른 툴 가이드 바로 이동 */}
        <section className="section-white switcher-section" aria-label="다른 툴 가이드">
          <div className="container">
            <div className="switcher-head">
              <div>
                <span className="eyebrow">OTHER TOOL GUIDES</span>
                <h2 style={{ fontSize: "clamp(22px, 2.5vw, 28px)", marginBottom: 4 }}>
                  다른 툴 단축키·설치 가이드도 바로 확인하세요
                </h2>
              </div>
            </div>
            <div className="switcher-pills">
              {TOOL_GUIDES.map((item) => {
                const isCurrent = item.slug === guide.slug;
                return (
                  <Link
                    key={item.slug}
                    href={`/guides/${item.slug}`}
                    className={`switcher-pill ${isCurrent ? "is-current" : ""}`}
                  >
                    {item.toolName}
                    {isCurrent ? " (현재)" : " →"}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <ConsultSection
          defaultInterest={guide.relatedTrackLabel}
          viewedTool={guide.toolName}
          sourcePage={`툴 가이드 (/guides/${guide.slug})`}
          headline={`${guide.toolName} 실무 활용,\n혼자서 막히면 1:1로 물어보세요.`}
          subcopy="포트폴리오 제작, 자격증 취득, 국비지원 가능 여부까지 청주 1-1 멘토팀이 빠르게 정리해 드립니다."
        />
      </main>

      <Footer />
    </>
  );
}
