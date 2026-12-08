"use client";

import { useState } from "react";
import Link from "next/link";
import {
  COURSES,
  TRACKS,
  TrackId,
  getCoursesByTrack,
} from "@/data/courses";
import { TOOL_GUIDES } from "@/data/guides";
import { SPACE_GALLERY } from "@/data/stepSamples";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ConsultSection } from "./ConsultSection";
import { LocationSection } from "./LocationSection";

type StatusId = "jobseeker" | "worker" | "univ" | "student";

const PURPOSES = [
  "취업 · 포트폴리오",
  "이직 · 업무 활용",
  "자격증 취득",
  "대학 · 입시 준비",
  "취미 · 진로 탐색",
] as const;

const LEVELS = [
  "처음 배우는 단계",
  "조금 접해본 적 있음",
  "독학 · 학교에서 배움",
  "자격증 · 실무 경험 있음",
] as const;

const START_TIMINGS = [
  "바로 시작",
  "1개월 이내",
  "1~3개월 이내",
  "일정 확인 후 결정",
] as const;

const TIME_SLOTS = ["평일 오전", "평일 오후", "평일 저녁", "주말"] as const;

const STUDY_PERIODS = [
  "1개월 이내",
  "1~3개월",
  "3~6개월",
  "6개월 이상 · 목표까지",
] as const;

const DIAG_MAP: Record<
  TrackId,
  {
    trackLabel: string;
    badge: string;
    title: string;
    desc: string;
    tools: string;
    duration: string;
  }
> = {
  ai: {
    trackLabel: "AI 실무 · 바이브코딩",
    badge: "추천 트랙 · AI 실무 · 자동화",
    title: "비개발자도 바로 쓰는 AI 실무 & 바이브코딩",
    desc: "AI 기초부터 클로드 바이브코딩, 노션 업무자동화, ComfyUI, AI 에이전트, AICE 자격증까지 실전 결과물을 만듭니다.",
    tools: "ChatGPT · Claude · ComfyUI · Notion",
    duration: "기초 ~ 실전 자동화",
  },
  video: {
    trackLabel: "영상편집 · 유튜브 · 모션",
    badge: "추천 분야 · 영상 · 유튜브 · CG",
    title: "컷편집부터 AI 유튜브 · C4D 모션 완성",
    desc: "프리미어 프로, 애프터 이펙트, AI 숏폼·롱폼 올인원, C4D, 크몽 영상 프리랜서 및 CG/마야 과목으로 연결됩니다.",
    tools: "Premiere · AE · C4D · AI 영상",
    duration: "입문 ~ 포트폴리오",
  },
  design: {
    trackLabel: "디자인 · 웹 · UI/UX",
    badge: "추천 분야 · 디자인 · 웹 · 웹툰",
    title: "포토샵·피그마·UI/UX 포트폴리오 로드맵",
    desc: "포토샵·일러스트 기초/심화, 시각·편집 디자인, 피그마, 웹1·2·3, 드로잉 아트웍 및 웹툰 과목까지 지원합니다.",
    tools: "포토샵 · 일러스트 · 피그마 · 클립스튜디오",
    duration: "기초 ~ 포트폴리오",
  },
  arch: {
    trackLabel: "건축 · 기계 · 반도체",
    badge: "추천 분야 · 건축 · 기계 · 반도체",
    title: "캐드·인테리어3D·기계설계·반도체 실무",
    desc: "오토캐드, 인테리어 3D, 실내건축 자격증, Revit BIM, 기계제도 CAD, 인벤터, 반도체 엔지니어 프로젝트 과목입니다.",
    tools: "AutoCAD · Revit · SketchUp · 반도체",
    duration: "실무 ~ 자격증 · 취업",
  },
  biz: {
    trackLabel: "창업 · 프리랜서 · 소상공인",
    badge: "추천 분야 · 1인 창업 · 수익화",
    title: "창업·소상공인·프리랜서 실전 수익화",
    desc: "스타트업/소상공인 창업 마스터, 프리랜서 마스터, AI 블로그 수익화 등 바로 매출로 연결되는 과목입니다.",
    tools: "캔바 · AI 마케팅 · 블로그 · 크몽",
    duration: "실전 수익화 중심",
  },
  cert: {
    trackLabel: "자격증 · OA · 회계",
    badge: "추천 분야 · 자격증 · 실무 OA",
    title: "컴활·실무 엑셀·전산회계·세무 완성",
    desc: "컴퓨터 기초, 실무 엑셀, ITQ, MOS, 컴활 1·2급, ERP 인사·회계, 전산회계 1급, 전산세무 2급 과목입니다.",
    tools: "컴활 1·2급 · 엑셀 · 전산회계 · 세무",
    duration: "기초 ~ 자격 취득",
  },
};

const FUNDING_TEXT: Record<StatusId, string> = {
  jobseeker: "국민내일배움카드(취준생/실업자) 검토 가능",
  worker: "재직자 국비지원 & 저녁/주말반 가능",
  univ: "방학특강 할인 & 졸업예정자 국비 검토",
  student: "진로/입시 상담 & 방학특강 적용 가능",
};

export function HomeClient() {
  const [goal, setGoal] = useState<TrackId>("ai");
  const [purpose, setPurpose] = useState<string>(PURPOSES[0]);
  const [status, setStatus] = useState<StatusId>("jobseeker");
  const [level, setLevel] = useState<string>(LEVELS[0]);
  const [startTiming, setStartTiming] = useState<string>(START_TIMINGS[0]);
  const [timeSlots, setTimeSlots] = useState<string[]>(["평일 저녁"]);
  const [studyPeriod, setStudyPeriod] = useState<string>(STUDY_PERIODS[1]);
  const [activeSubjectTab, setActiveSubjectTab] = useState<TrackId>("ai");
  const [consultInterest, setConsultInterest] = useState("AI 실무 · 바이브코딩");
  const [selectedCourse, setSelectedCourse] = useState("");

  const currentDiag = DIAG_MAP[goal];
  const visibleSubjects = getCoursesByTrack(activeSubjectTab);

  const diagSummary = `${currentDiag.trackLabel} / 목적:${purpose} / 상황:${status} / 수준:${level} / 시작:${startTiming} / 시간:${timeSlots.join(",")} / 기간:${studyPeriod}`;

  function toggleTimeSlot(slot: string) {
    setTimeSlots((prev) => {
      if (prev.includes(slot)) {
        return prev.length > 1 ? prev.filter((s) => s !== slot) : prev;
      }
      return [...prev, slot];
    });
  }

  function scrollToConsult(trackLabel: string, courseTitle = "") {
    setConsultInterest(trackLabel);
    setSelectedCourse(courseTitle);
    document.getElementById("consult")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Header />

      <main>
        {/* 1. Hero Section */}
        <section className="hero section-dark">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="pill-row">
                <span className="pill pill-cyan">청주 컴퓨터학원 커리어랩</span>
                <span className="pill pill-outline">국비지원 · 취업 · 자격증</span>
              </div>
              <h1>
                디자인·영상·AI 커리어,
                <br />
                청주에서 방향부터 잡습니다.
              </h1>
              <p className="hero-desc">
                무작정 과목부터 권하지 않습니다. 비전공자·대학생·직장인 각자의 목표와 일정에 맞춰{" "}
                <strong>국비지원 가능 여부, 실무 포트폴리오 기간, 정확한 수강료</strong>를 1분 만에
                안내해 드립니다.
              </p>
              <div className="hero-cta">
                <a href="#diagnosis" className="btn btn-amber">
                  30초 맞춤 과정 진단
                </a>
                <a href="#guides" className="btn btn-ghost">
                  툴 단축키·설치 가이드 보기
                </a>
              </div>
              <div className="hero-stats">
                <div>
                  <strong>청주 단독</strong>
                  <span>상당구 상당로 58, 4층</span>
                </div>
                <div>
                  <strong>{COURSES.length}개 실무 과정</strong>
                  <span>내부 상세 커리큘럼 완비</span>
                </div>
                <div>
                  <strong>저녁·주말</strong>
                  <span>직장인·학생 맞춤 상담</span>
                </div>
              </div>
            </div>

            <aside className="signal-card">
              <img
                src="/images/space/hero-main.jpg"
                alt="청주 캠퍼스 인포메이션 및 상담 라운지 전경"
                className="signal-cover"
              />
              <div className="signal-body">
                <div className="signal-head">
                  <span className="signal-eyebrow">CHEONGJU MENTOR · LIVE</span>
                  <span className="live-dot">
                    <i />
                    상담 가능
                  </span>
                </div>
                <p className="signal-title">청주 컴퓨터학원 실시간 안내</p>
                <ul className="signal-list">
                  <li>
                    <span>상담 가능 시간</span>
                    <strong>평일 10:00 ~ 21:00 · 주말 운영</strong>
                  </li>
                  <li>
                    <span>인기 문의 분야</span>
                    <strong>영상편집 · AI 바이브코딩 · 인테리어</strong>
                  </li>
                  <li>
                    <span>국비지원 체크</span>
                    <strong>국민내일배움카드 무료 조회</strong>
                  </li>
                </ul>
                <a href="#consult" className="btn btn-cyan-outline btn-full">
                  바로 수강료·시간표 조회하기 →
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. 30초 자가진단 (My Learning Check 간추림) */}
        <section className="section-paper" id="diagnosis">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">30-SECOND DIAGNOSIS · MY LEARNING CHECK</span>
              <h2>
                나에게 맞는 과정과 학습 방향,
                <br />
                30초 만에 체크해 보세요.
              </h2>
              <p>
                목적·수준·가능 시간대만 간단히 체크하면 맞춤 추천 과정과 예상 학습 플랜을 바로
                정리해 드립니다.
              </p>
            </div>

            <div className="diag-box">
              <div className="diag-steps diag-steps-compact">
                <div className="diag-step">
                  <span className="step-label">01 · 배우고 싶은 관심 분야는?</span>
                  <div className="chip-group">
                    {TRACKS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className={`choice-chip choice-chip-sm ${goal === t.id ? "is-active" : ""}`}
                        onClick={() => setGoal(t.id)}
                      >
                        {t.selectLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="diag-step">
                  <span className="step-label">02 · 방문 목적과 기대하는 결과는?</span>
                  <div className="chip-group">
                    {PURPOSES.map((p) => (
                      <button
                        key={p}
                        type="button"
                        className={`choice-chip choice-chip-sm ${purpose === p ? "is-active" : ""}`}
                        onClick={() => setPurpose(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="diag-step">
                  <span className="step-label">03 · 현재 상황 &amp; 관련 분야 학습 수준은?</span>
                  <div className="chip-group" style={{ marginBottom: 8 }}>
                    {(
                      [
                        ["jobseeker", "취준생 · 이직 준비"],
                        ["worker", "직장인"],
                        ["univ", "대학생 · 휴학생"],
                        ["student", "중 · 고등학생"],
                      ] as [StatusId, string][]
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        className={`choice-chip choice-chip-sm ${status === id ? "is-active" : ""}`}
                        onClick={() => setStatus(id)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="chip-group">
                    {LEVELS.map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        className={`choice-chip choice-chip-sm ${level === lv ? "is-active" : ""}`}
                        onClick={() => setLevel(lv)}
                      >
                        {lv}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="diag-step">
                  <span className="step-label">04 · 희망 시작 시기 &amp; 수업 가능 시간대 (복수 선택)</span>
                  <div className="chip-group" style={{ marginBottom: 8 }}>
                    {START_TIMINGS.map((st) => (
                      <button
                        key={st}
                        type="button"
                        className={`choice-chip choice-chip-sm ${startTiming === st ? "is-active" : ""}`}
                        onClick={() => setStartTiming(st)}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <div className="chip-group">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className={`choice-chip choice-chip-sm ${
                          timeSlots.includes(slot) ? "is-active" : ""
                        }`}
                        onClick={() => toggleTimeSlot(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="diag-step">
                  <span className="step-label">05 · 생각하시는 학습 기간은?</span>
                  <div className="chip-group">
                    {STUDY_PERIODS.map((pd) => (
                      <button
                        key={pd}
                        type="button"
                        className={`choice-chip choice-chip-sm ${studyPeriod === pd ? "is-active" : ""}`}
                        onClick={() => setStudyPeriod(pd)}
                      >
                        {pd}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="diag-result">
                <div>
                  <div className="result-badge-row" style={{ marginBottom: 12 }}>
                    <span className="tag-cyan">{currentDiag.badge}</span>
                    <span className="tag-green">{FUNDING_TEXT[status]}</span>
                  </div>
                  <h3>{currentDiag.title}</h3>
                  <p style={{ marginTop: 8 }}>{currentDiag.desc}</p>
                </div>

                <div className="result-meta">
                  <div>
                    <span>추천 툴</span>
                    <strong>{currentDiag.tools}</strong>
                  </div>
                  <div>
                    <span>목적 · 현재 수준</span>
                    <strong>
                      {purpose} · {level}
                    </strong>
                  </div>
                  <div>
                    <span>시작 시기 · 학습 기간</span>
                    <strong>
                      {startTiming} · {studyPeriod}
                    </strong>
                  </div>
                  <div>
                    <span>가능 시간대</span>
                    <strong>{timeSlots.join(", ")}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-amber"
                  onClick={() => scrollToConsult(currentDiag.trackLabel)}
                >
                  체크한 조건으로 수강료·시간표 조회 →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 수강과목별 커리큘럼 탐색 (학과 묶음 없이 과목 단위) */}
        <section className="section-white" id="curriculum">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">SUBJECT CURRICULUM · CHEONGJU</span>
              <h2>
                학과로 묶지 않고,
                <br />
                실제 수강과목 기준으로 골라보세요.
              </h2>
              <p>
                원하는 분야 탭을 누르면 청주 컴퓨터학원의 {COURSES.length}개 수강과목별 상세 STEP
                커리큘럼을 바로 확인할 수 있습니다.
              </p>
            </div>

            <div className="switcher-tabs" role="tablist" style={{ marginBottom: 24 }}>
              {TRACKS.map((track) => {
                const count = getCoursesByTrack(track.id).length;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSubjectTab === track.id}
                    className={`switcher-tab ${activeSubjectTab === track.id ? "is-active" : ""}`}
                    onClick={() => setActiveSubjectTab(track.id)}
                  >
                    {track.selectLabel} ({count})
                  </button>
                );
              })}
            </div>

            <div className="subject-grid">
              {visibleSubjects.map((course) => (
                <article key={course.slug} className="subject-card">
                  <div>
                    <div className="subject-card-top">
                      <span className="tag-cyan">{course.badge}</span>
                      <span className="subject-step-count">
                        총 {course.syllabus.length} STEP
                      </span>
                    </div>
                    <h3>{course.title}</h3>
                    <p>{course.summary}</p>
                    <div className="tool-pills">
                      {course.tools.slice(0, 4).map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  </div>
                  <div className="card-actions">
                    <Link href={`/courses/${course.slug}`} className="btn-text">
                      STEP 커리큘럼 보기
                    </Link>
                    <button
                      type="button"
                      className="card-link"
                      style={{ background: "none", border: "none", cursor: "pointer" }}
                      onClick={() => scrollToConsult(course.trackLabel, course.title)}
                    >
                      수강료 조회 →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 툴 단축키 & 설치 가이드 허브 */}
        <section className="section-paper" id="guides">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">FREE TOOL GUIDES</span>
              <h2>
                수강 전 먼저 써보세요.
                <br />
                필수 툴 단축키 &amp; 공식 설치 가이드
              </h2>
              <p>각 툴을 누르면 단축키 치트시트와 무료·학생용 공식 설치 가이드 페이지로 이동합니다.</p>
            </div>

            <div className="guide-chips">
              {TOOL_GUIDES.map((g) => (
                <Link key={g.slug} href={`/guides/${g.slug}`} className="guide-chip">
                  <strong>{g.toolName}</strong>
                  <span>{g.subtitle}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. 수강생 결과물 & 리얼 후기 */}
        <section className="section-white" id="reviews">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">REAL RESULTS &amp; REVIEWS · CHEONGJU</span>
              <h2>
                청주 컴퓨터학원 수강생 결과물과
                <br />
                실제 변화의 기록
              </h2>
              <p>수업 중 직접 완성하는 포트폴리오 결과물과 수강생들의 솔직한 후기입니다.</p>
            </div>

            <div className="results-grid">
              <Link href="/courses/comfyui-ai-artwork" className="result-card">
                <img
                  src="/images/works/edu_eduAi.jpg"
                  alt="AI 이미지 생성 및 프롬프트 디렉팅 수강생 포트폴리오"
                  className="result-thumb"
                  loading="lazy"
                />
                <div className="result-card-body">
                  <div className="result-card-meta">
                    <span className="tag-cyan">AI · 아트웍</span>
                    <span>김○○ 수강생</span>
                  </div>
                  <h4>AI 이미지 생성 &amp; 프롬프트 디렉팅</h4>
                  <div className="tool-pills">
                    <span>ComfyUI</span>
                    <span>Midjourney</span>
                    <span>Photoshop</span>
                  </div>
                </div>
              </Link>

              <Link href="/courses/c4d" className="result-card">
                <img
                  src="/images/works/edu_eduCg.jpg"
                  alt="C4D 및 에펙 3D 모션그래픽 수강생 포트폴리오"
                  className="result-thumb"
                  loading="lazy"
                />
                <div className="result-card-body">
                  <div className="result-card-meta">
                    <span className="tag-cyan">영상 · 3D 모션</span>
                    <span>박○○ 수강생</span>
                  </div>
                  <h4>C4D 3D 모션 &amp; VFX 아트워크</h4>
                  <div className="tool-pills">
                    <span>Cinema 4D</span>
                    <span>After Effects</span>
                    <span>Premiere</span>
                  </div>
                </div>
              </Link>

              <Link href="/courses/interior-3d" className="result-card">
                <img
                  src="/images/works/portfolio007.jpg"
                  alt="건축 인테리어 3D 투시도 렌더링 수강생 포트폴리오"
                  className="result-thumb"
                  loading="lazy"
                />
                <div className="result-card-body">
                  <div className="result-card-meta">
                    <span className="tag-cyan">건축 · 인테리어</span>
                    <span>윤○○ 수강생</span>
                  </div>
                  <h4>상업공간 인테리어 3D 렌더링</h4>
                  <div className="tool-pills">
                    <span>AutoCAD</span>
                    <span>SketchUp</span>
                    <span>Enscape</span>
                  </div>
                </div>
              </Link>

              <Link href="/courses/editorial-design" className="result-card">
                <img
                  src="/images/works/portfolio002.jpg"
                  alt="시각 편집 및 브랜드 패키지 디자인 수강생 포트폴리오"
                  className="result-thumb"
                  loading="lazy"
                />
                <div className="result-card-body">
                  <div className="result-card-meta">
                    <span className="tag-cyan">시각 · 패키지</span>
                    <span>최○○ 수강생</span>
                  </div>
                  <h4>브랜드 패키지 &amp; 로고 아이덴티티</h4>
                  <div className="tool-pills">
                    <span>Illustrator</span>
                    <span>Photoshop</span>
                    <span>InDesign</span>
                  </div>
                </div>
              </Link>

              <Link href="/courses/uxui-design" className="result-card">
                <img
                  src="/images/works/edu_eduUIUX.jpg"
                  alt="UX UI 및 웹 디자인 수강생 포트폴리오"
                  className="result-thumb"
                  loading="lazy"
                />
                <div className="result-card-body">
                  <div className="result-card-meta">
                    <span className="tag-cyan">웹 · UI/UX</span>
                    <span>정○○ 수강생</span>
                  </div>
                  <h4>UX/UI 서비스 설계 &amp; 프로토타입</h4>
                  <div className="tool-pills">
                    <span>Figma</span>
                    <span>UI/UX</span>
                    <span>HTML/CSS</span>
                  </div>
                </div>
              </Link>

              <Link href="/courses/artwork-12days-a" className="result-card">
                <img
                  src="/images/works/portfolio005.jpg"
                  alt="디자인 아트웍 일러스트레이션 수강생 포트폴리오"
                  className="result-thumb"
                  loading="lazy"
                />
                <div className="result-card-body">
                  <div className="result-card-meta">
                    <span className="tag-cyan">아트웍 · 드로잉</span>
                    <span>이○○ 수강생</span>
                  </div>
                  <h4>디지털 아트웍 &amp; 컨셉 일러스트</h4>
                  <div className="tool-pills">
                    <span>Photoshop</span>
                    <span>타블렛 드로잉</span>
                    <span>컬러링</span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="review-grid">
              <article className="review-card">
                <div className="review-top">
                  <span className="tag-cyan">영상편집 · 모션</span>
                  <span className="review-who">김○○ · 비전공 직장인</span>
                </div>
                <h4>“퇴근 후 저녁반으로 2개월 만에 숏폼 포트폴리오를 완성했습니다.”</h4>
                <p>
                  독학할 때는 컷편집만 하다가 막혔는데, 멘토님이 제 직장 일정에 맞춰 시간표를
                  짜주셔서 끝까지 완주할 수 있었습니다.
                </p>
              </article>

              <article className="review-card">
                <div className="review-top">
                  <span className="tag-cyan">건축 · 인테리어</span>
                  <span className="review-who">윤○○ · 청주 대학생</span>
                </div>
                <h4>“캐드·스케치업·포토샵을 방학 동안 한 번에 정리해 공모전까지 냈어요.”</h4>
                <p>
                  막연하게 여러 과목을 들으려다 예산이 부담됐는데, 꼭 필요한 툴 순서만 짚어주셔서
                  기간과 비용을 아꼈습니다.
                </p>
              </article>

              <article className="review-card">
                <div className="review-top">
                  <span className="tag-cyan">AI 실무 · 바이브코딩</span>
                  <span className="review-who">박○○ · 1인 마케터</span>
                </div>
                <h4>“코딩을 전혀 몰랐는데 업무용 웹 서비스와 자동화를 직접 만들었습니다.”</h4>
                <p>
                  이론 위주가 아니라 내 업무에 바로 붙일 수 있는 실습이라 다음 날 출근해서 바로
                  써먹었습니다.
                </p>
              </article>

              <article className="review-card">
                <div className="review-top">
                  <span className="tag-cyan">국비지원 · 자격증</span>
                  <span className="review-who">이○○ · 취업 준비생</span>
                </div>
                <h4>“내일배움카드 발급부터 수강료 본인부담금까지 한 번에 해결됐습니다.”</h4>
                <p>
                  혼자 알아볼 때는 조건이 너무 헷갈렸는데 상담 신청 후 10분 만에 제 상황에 맞는
                  국비 과정을 안내받았습니다.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 6. 실제 청주 캠퍼스 학습 공간 */}
        <section className="section-paper" id="space">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">REAL CAMPUS SPACE · CHEONGJU</span>
              <h2>
                직접 확인하는 청주 캠퍼스,
                <br />
                실습실과 수업 현장
              </h2>
              <p>
                가상 이미지가 아닌 실제 청주 캠퍼스의 듀얼 모니터 실습실, 1:1 피드백 수업, 라운지
                및 세미나 공간입니다.
              </p>
            </div>

            <div className="space-grid">
              {SPACE_GALLERY.map((item) => (
                <article key={item.image} className="space-card">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="space-thumb"
                    loading="lazy"
                  />
                  <div className="space-card-body">
                    <span className="tag-cyan">{item.tag}</span>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. 오시는 길 & 버스 노선 */}
        <LocationSection />

        {/* 7. 이원화 1분 상담·DB 신청 */}
        <ConsultSection
          defaultInterest={consultInterest}
          selectedCourse={selectedCourse}
          diagContext={diagSummary}
          sourcePage="메인 페이지 (/)"
        />

        {/* 7. FAQ */}
        <section className="section-paper faq-section">
          <div className="container faq-container">
            <div className="section-head">
              <span className="eyebrow">FAQ</span>
              <h2>자주 묻는 질문</h2>
            </div>
            <div className="faq-list">
              <details open>
                <summary>비전공자이거나 툴을 한 번도 다뤄보지 않았는데 따라갈 수 있나요?</summary>
                <p>
                  네, 가능합니다. 기초 과정부터 실무 포트폴리오 단계까지 수준별로 반이 나뉘어
                  있으며, 상담 시 현재 수준에 맞는 시작 단계를 먼저 안내해 드립니다.
                </p>
              </details>
              <details>
                <summary>직장인이나 대학생도 국비지원(국민내일배움카드)을 받을 수 있나요?</summary>
                <p>
                  재직자, 실업자, 대학생(졸업예정자 등 조건 충족 시) 모두 대상이 될 수 있습니다.
                  조회를 남겨주시면 카드 발급 여부와 자부담금 비율을 함께 확인해 드립니다.
                </p>
              </details>
              <details>
                <summary>수강료는 왜 홈페이지에 바로 안 나와 있고 조회해야 하나요?</summary>
                <p>
                  동일한 과목이라도 국비지원 적용 여부, 방학특강·조기등록 할인, 패키지 수강 여부에
                  따라 실제 납부 금액이 달라지기 때문에 본인 조건에 맞춘 정확한 금액을 안내해
                  드립니다.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
