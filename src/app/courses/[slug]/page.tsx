import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COURSES, getCourseBySlug } from "@/data/courses";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsultSection } from "@/components/ConsultSection";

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
    description: `${course.title} — ${course.summary} 청주 SBS아카데미 1-1팀 맞춤 수강료·국비 조회.`,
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
                    <span>학습 기간</span>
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

        {/* Syllabus */}
        <section className="section-paper" id="syllabus">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">CURRICULUM SYLLABUS</span>
              <h2>
                기초부터 결과물 완성까지,
                <br />
                단계별 커리큘럼 안내
              </h2>
              <p>비전공자도 막히지 않고 따라올 수 있도록 단계별로 설계되었습니다.</p>
            </div>

            <div className="syllabus-grid">
              {course.syllabus.map((mod) => (
                <article key={mod.step} className="week-card">
                  <div className="week-head">
                    <span className="week-badge">{mod.step}</span>
                    <span className="tag-cyan">{mod.tag}</span>
                  </div>
                  <h3>{mod.title}</h3>
                  <p className="week-goal">{mod.goal}</p>
                  <ul className="week-topics">
                    {mod.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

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

        {/* Consult Form pre-filled */}
        <ConsultSection
          defaultInterest={course.trackLabel}
          selectedCourse={course.title}
          sourcePage={`과정 상세 (/courses/${course.slug})`}
          headline={`${course.title},\n청주 지점 시간표·수강료를 확인하세요.`}
          subcopy="현재 개강 일정, 국비지원·할인 적용 가능 여부, 비전공자 사전 준비 사항까지 청주 1-1 멘토팀이 1:1로 안내해 드립니다."
        />
      </main>

      <Footer />
    </>
  );
}
