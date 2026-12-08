import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COURSES, getCourseBySlug } from "@/data/courses";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsultSection } from "@/components/ConsultSection";
import { SyllabusSection } from "@/components/SyllabusSection";
import { CourseSwitcher } from "@/components/CourseSwitcher";

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "과정을 찾을 수 없습니다" };
  return {
    title: course.title,
    description: `청주 컴퓨터학원 커리어랩 ${course.title} 안내. ${course.summary} 맞춤 수강료·국비·시간표 1분 조회.`,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <>
      <Header />

      <main>
        {/* Course Hero */}
        <section className="hero course-hero section-dark">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="breadcrumb">
                <Link href="/">← 메인으로 돌아가기</Link>
                <span>/</span>
                <span>{course.trackLabel}</span>
              </div>
              <div className="pill-row">
                <span className="pill pill-cyan">{course.badge}</span>
                <span className="pill pill-outline">{course.duration}</span>
              </div>
              <h1>{course.title}</h1>
              <p className="hero-desc">{course.summary}</p>
              <div className="hero-cta">
                <a href="#consult" className="btn btn-amber">
                  이 과정 수강료·시간표 조회 →
                </a>
                <a href="#syllabus" className="btn btn-ghost">
                  커리큘럼 살펴보기
                </a>
              </div>
            </div>

            <aside className="signal-card">
              <img
                src={course.image}
                alt={`${course.title} 실습 미리보기`}
                className="signal-cover"
              />
              <div className="signal-body">
                <div className="signal-head">
                  <span className="signal-eyebrow">COURSE OVERVIEW</span>
                  <span className="live-dot">
                    <i />
                    청주 개강 접수중
                  </span>
                </div>
                <p className="signal-title">수업 핵심 요약</p>
                <ul className="signal-list">
                  <li>
                    <span>커리큘럼 구성</span>
                    <strong>{course.duration}</strong>
                  </li>
                  <li>
                    <span>소속 트랙</span>
                    <strong>{course.trackLabel}</strong>
                  </li>
                  <li>
                    <span>주요 툴</span>
                    <strong>{course.tools.join(" · ")}</strong>
                  </li>
                  <li>
                    <span>상담 가능</span>
                    <strong>국비지원 · 방학특강 · 시간표</strong>
                  </li>
                </ul>
                <a href="#consult" className="btn btn-cyan-outline btn-full">
                  내일배움카드·할인 여부 확인하기 →
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. 추천 대상 & 청주 지점 4대 지원 */}
        <section className="section-white" id="support">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">WHO &amp; SUPPORT · CHEONGJU</span>
                <h2>
                  이런 분들이 배우시면 딱 맞고,
                  <br />
                  청주 컴퓨터학원 4대 지원으로 끝까지 함께합니다.
                </h2>
                <p>수강 전 고민되는 시간표·난이도·사후관리까지 전담 멘토팀이 직접 챙겨드립니다.</p>
            </div>

            <div className="support-layout">
              <div className="target-card">
                <div>
                  <span className="tag-cyan" style={{ marginBottom: 12 }}>
                    추천 대상
                  </span>
                  <h3>{course.title}, 이런 분께 추천합니다</h3>
                </div>
                <ul className="target-list">
                  {course.targetAudience.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  <li>평일 오전/오후/저녁 또는 주말 중 내 일정에 맞춰 수강하고 싶은 분</li>
                </ul>
                <a href="#consult" className="btn btn-amber btn-full">
                  내 일정에 맞는 시간표 조회하기 →
                </a>
              </div>

              <div className="support-grid">
                <article className="support-item">
                  <span>SUPPORT 01</span>
                  <strong>1:1 전담 멘토링 · 과정 설계</strong>
                  <p>목표(취업·이직·자격증)에 맞춰 불필요한 과목 없이 최단 루트를 설계합니다.</p>
                </article>
                <article className="support-item">
                  <span>SUPPORT 02</span>
                  <strong>최신 실습 환경 · 자습실 제공</strong>
                  <p>수업 시간 외에도 강의실과 실습 장비를 자유롭게 이용할 수 있습니다.</p>
                </article>
                <article className="support-item">
                  <span>SUPPORT 03</span>
                  <strong>단계별 복습 &amp; 피드백 케어</strong>
                  <p>비전공자도 중간에 놓치지 않도록 핵심 예제 복습과 개별 피드백을 지원합니다.</p>
                </article>
                <article className="support-item">
                  <span>SUPPORT 04</span>
                  <strong>국비지원 · 취업 · 자격증 연계</strong>
                  <p>국민내일배움카드 적용 여부 확인부터 자소서·포트폴리오·취업 상담까지 연결합니다.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Syllabus (시수별 상세 커리큘럼 + 중간 CTA) */}
        <SyllabusSection
          syllabus={course.syllabus}
          totalHours={course.totalHours}
          trackId={course.trackId}
          courseSlug={course.slug}
        />

        {/* Outcomes */}
        <section className="section-white" id="outcomes">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">WHO &amp; OUTCOMES</span>
              <h2>이런 분께 추천하며, 이런 결과물이 남습니다</h2>
              <p>외부 페이지로 이탈할 필요 없이 청주 지점 1:1 멘토링으로 연결됩니다.</p>
            </div>

            <div className="outcome-grid">
              {course.outcomes.map((out, idx) => (
                <article key={out.title} className="outcome-card">
                  <img
                    src={out.image}
                    alt={out.title}
                    className="outcome-thumb"
                    loading="lazy"
                  />
                  <div className="outcome-body">
                    <span className="bento-num">OUTCOME 0{idx + 1}</span>
                    <h4>{out.title}</h4>
                    <p>{out.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. 다른 과정 바로 둘러보기 (이탈 없이 탐색) */}
        <CourseSwitcher currentSlug={course.slug} currentTrackId={course.trackId} />

        {/* 6. Consult Form pre-filled */}
        <ConsultSection
          defaultInterest={course.trackLabel}
          selectedCourse={course.title}
          sourcePage={`과정 상세 (/courses/${course.slug})`}
          headline={`${course.title},\n청주 컴퓨터학원 시간표·수강료를 확인하세요.`}
          subcopy="현재 개강 일정, 국비지원·할인 적용 가능 여부, 비전공자 사전 준비 사항까지 전담 멘토팀이 1:1로 안내해 드립니다."
        />
      </main>

      <Footer />
    </>
  );
}
