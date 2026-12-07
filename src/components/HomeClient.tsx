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
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ConsultSection } from "./ConsultSection";

type StatusId = "jobseeker" | "worker" | "univ" | "student";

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
    duration: "약 1~3개월 (단기 실무)",
  },
  video: {
    trackLabel: "영상편집 · 유튜브 · 모션",
    badge: "추천 트랙 · 영상 · 유튜브 · CG",
    title: "컷편집부터 AI 유튜브 · C4D 모션 완성",
    desc: "프리미어·애펙 정규, AI 숏폼·롱폼 올인원, C4D 3개월, 크몽 영상 프리랜서 및 CG/마야 과정으로 연결됩니다.",
    tools: "Premiere · AE · C4D · AI 영상",
    duration: "약 2~4개월 (집중반 가능)",
  },
  design: {
    trackLabel: "디자인 · 웹 · UI/UX",
    badge: "추천 트랙 · 디자인 · 웹 · 웹툰",
    title: "포토샵·피그마·UI/UX 포트폴리오 로드맵",
    desc: "포토샵·일러스트 믹스, DTP 시각편집, 피그마 AI 랜딩페이지, 웹1·2·3, 12일 아트웍 및 웹툰 과정까지 지원합니다.",
    tools: "포토샵 · 일러스트 · 피그마 · 클립스튜디오",
    duration: "약 3~5개월 (주 2~3회)",
  },
  arch: {
    trackLabel: "건축 · 기계 · 반도체",
    badge: "추천 트랙 · 건축 · 기계 · 반도체",
    title: "인테리어·BIM·기계설계·반도체 실무 트랙",
    desc: "인테리어 정규, Revit BIM, 기계·제품 설계부터 반도체 엔지니어 프로젝트까지 취업 직결 커리큘럼입니다.",
    tools: "AutoCAD · Revit · SketchUp · 반도체",
    duration: "약 3~5개월 (정규/취업반)",
  },
  biz: {
    trackLabel: "창업 · 프리랜서 · 소상공인",
    badge: "추천 트랙 · 1인 창업 · 수익화",
    title: "창업·소상공인·프리랜서 실전 수익화",
    desc: "1인 창업 마스터, 소상공인 마케팅, 크몽 프리랜서, AI 블로그 수익화 등 바로 매출로 연결되는 과정입니다.",
    tools: "캔바 · AI 마케팅 · 블로그 · 크몽",
    duration: "약 1~2개월 (실전 집중)",
  },
  cert: {
    trackLabel: "자격증 · OA · 회계",
    badge: "추천 트랙 · 자격증 단기 합격",
    title: "컴활·실무 엑셀·전산세무회계 단기 완성",
    desc: "컴퓨터활용능력 1·2급, 실무 엑셀, 자격증 정규반, 전산세무·회계, AICE Associate까지 빠르게 취득합니다.",
    tools: "컴활 1·2급 · 엑셀 · 전산회계 · AICE",
    duration: "약 1~2개월 (단기 집중)",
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
  const [status, setStatus] = useState<StatusId>("jobseeker");
  const [activeTrackModal, setActiveTrackModal] = useState<TrackId | null>(null);
  const [consultInterest, setConsultInterest] = useState("AI 실무 · 바이브코딩");
  const [selectedCourse, setSelectedCourse] = useState("");

  const currentDiag = DIAG_MAP[goal];
  const modalTrack = TRACKS.find((t) => t.id === activeTrackModal);
  const modalCourses = activeTrackModal ? getCoursesByTrack(activeTrackModal) : [];

  function scrollToConsult(trackLabel: string, courseTitle = "") {
    setConsultInterest(trackLabel);
    setSelectedCourse(courseTitle);
    setActiveTrackModal(null);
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
                <span className="pill pill-cyan">청주 지점 직영 · 1-1 멘토팀</span>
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
                src="/images/hero-studio.jpg"
                alt="청주 커리어랩 디자인·AI 실무 작업 환경"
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
                <p className="signal-title">현재 청주 지점 실시간 안내</p>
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

        {/* 2. 30초 자가진단 */}
        <section className="section-paper" id="diagnosis">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">30-SECOND DIAGNOSIS</span>
              <h2>
                나에게 맞는 과정과 국비지원 여부,
                <br />
                30초 만에 확인하세요.
              </h2>
              <p>두 가지만 선택하면 추천 트랙과 예상 학습 기간을 바로 정리해 드립니다.</p>
            </div>

            <div className="diag-box">
              <div className="diag-steps">
                <div className="diag-step">
                  <span className="step-label">STEP 01 · 지금 가장 원하는 목표는?</span>
                  <div className="chip-group">
                    {TRACKS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className={`choice-chip ${goal === t.id ? "is-active" : ""}`}
                        onClick={() => setGoal(t.id)}
                      >
                        {t.selectLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="diag-step">
                  <span className="step-label">STEP 02 · 현재 나의 상황은?</span>
                  <div className="chip-group">
                    {(
                      [
                        ["jobseeker", "취준생 · 이직 준비"],
                        ["worker", "직장인 (퇴근 후/주말)"],
                        ["univ", "대학생 · 휴학생"],
                        ["student", "중 · 고등학생"],
                      ] as [StatusId, string][]
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        className={`choice-chip ${status === id ? "is-active" : ""}`}
                        onClick={() => setStatus(id)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="diag-result">
                <div className="result-badge-row">
                  <span className="tag-cyan">{currentDiag.badge}</span>
                  <span className="tag-green">{FUNDING_TEXT[status]}</span>
                </div>
                <h3>{currentDiag.title}</h3>
                <p>{currentDiag.desc}</p>
                <div className="result-meta">
                  <div>
                    <span>추천 툴</span>
                    <strong>{currentDiag.tools}</strong>
                  </div>
                  <div>
                    <span>예상 기간</span>
                    <strong>{currentDiag.duration}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-amber"
                  onClick={() => scrollToConsult(currentDiag.trackLabel)}
                >
                  이 조건으로 수강료·시간표 조회하기 →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 핵심 커리큘럼 Bento Grid */}
        <section className="section-white" id="curriculum">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">CURRICULUM MAP · CHEONGJU</span>
              <h2>
                청주 지점 6대 핵심 트랙,
                <br />
                원하는 과정의 상세 커리큘럼을 바로 확인하세요.
              </h2>
              <p>
                외부 링크 이탈 없이 사이트 안에서 38개 세부 과정의 커리큘럼과 수강료 조회를
                한 번에 이용할 수 있습니다.
              </p>
            </div>

            <div className="bento-grid">
              {TRACKS.map((track) => {
                const count = getCoursesByTrack(track.id).length;
                return (
                  <article
                    key={track.id}
                    className={`bento-card ${track.featured ? "bento-featured" : ""}`}
                  >
                    <div>
                      <span className="bento-num">
                        {track.num} ({count}개 과정)
                      </span>
                      <h3>{track.title}</h3>
                      <p>{track.description}</p>
                      <div className="tool-pills">
                        {track.pills.map((pill) => (
                          <span key={pill}>{pill}</span>
                        ))}
                      </div>
                    </div>
                    <div className="card-actions">
                      <button
                        type="button"
                        className={track.featured ? "btn btn-cyan-outline btn-sm" : "btn-text"}
                        onClick={() => setActiveTrackModal(track.id)}
                      >
                        세부 과정 {count}개 보기
                      </button>
                      <button
                        type="button"
                        className="card-link"
                        style={{ background: "none", border: "none", cursor: "pointer" }}
                        onClick={() => scrollToConsult(track.selectLabel)}
                      >
                        수강료 조회 →
                      </button>
                    </div>
                  </article>
                );
              })}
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
                청주 지점 수강생 결과물과
                <br />
                실제 변화의 기록
              </h2>
              <p>수업 중 직접 완성하는 포트폴리오 결과물과 수강생들의 솔직한 후기입니다.</p>
            </div>

            <div className="results-grid">
              <Link href="/courses/claude-vibe-coding" className="result-card">
                <img
                  src="/images/result-ui-ai.jpg"
                  alt="React 및 Supabase AI 웹 포트폴리오 결과물"
                  className="result-thumb"
                  loading="lazy"
                />
                <div className="result-card-body">
                  <div className="result-card-meta">
                    <span className="tag-cyan">청주점 · AI · 웹</span>
                    <span>김○○ 수강생</span>
                  </div>
                  <h4>React + Supabase 웹 포트폴리오</h4>
                  <div className="tool-pills">
                    <span>Claude Code</span>
                    <span>React</span>
                    <span>Supabase</span>
                  </div>
                </div>
              </Link>

              <Link href="/courses/c4d-3months" className="result-card">
                <img
                  src="/images/result-video.jpg"
                  alt="C4D 3D 모션그래픽 아트워크 결과물"
                  className="result-thumb"
                  loading="lazy"
                />
                <div className="result-card-body">
                  <div className="result-card-meta">
                    <span className="tag-cyan">청주점 · 영상 · 3D</span>
                    <span>박○○ 수강생</span>
                  </div>
                  <h4>C4D 3D 모션 &amp; 쇼츠 포트폴리오</h4>
                  <div className="tool-pills">
                    <span>Cinema 4D</span>
                    <span>After Effects</span>
                    <span>Premiere</span>
                  </div>
                </div>
              </Link>

              <Link href="/courses/interior-design" className="result-card">
                <img
                  src="/images/result-arch.jpg"
                  alt="스케치업 및 엔스케이프 인테리어 3D 투시도 결과물"
                  className="result-thumb"
                  loading="lazy"
                />
                <div className="result-card-body">
                  <div className="result-card-meta">
                    <span className="tag-cyan">청주점 · 건축 · 인테리어</span>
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

        {/* 6. 이원화 1분 상담·DB 신청 */}
        <ConsultSection
          defaultInterest={consultInterest}
          selectedCourse={selectedCourse}
          diagContext={`${goal} / ${status}`}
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

      {/* 세부 과정 탐색 모달 */}
      {activeTrackModal && modalTrack && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveTrackModal(null);
          }}
        >
          <div className="modal-card modal-wide">
            <button
              type="button"
              className="modal-close"
              aria-label="닫기"
              onClick={() => setActiveTrackModal(null)}
            >
              ✕
            </button>
            <span className="tag-cyan">{modalTrack.num}</span>
            <h3 style={{ marginTop: 10 }}>{modalTrack.title}</h3>
            <p className="modal-sub">
              외부 이탈 없이 상세 커리큘럼을 확인하거나 바로 수강료를 조회할 수 있습니다.
            </p>
            <div className="curr-list">
              {modalCourses.map((c) => (
                <div key={c.slug} className="curr-item">
                  <strong>{c.title}</strong>
                  <div className="curr-item-actions">
                    <Link href={`/courses/${c.slug}`} className="curr-link-btn">
                      상세 보기
                    </Link>
                    <button
                      type="button"
                      className="curr-consult-btn"
                      onClick={() => scrollToConsult(c.trackLabel, c.title)}
                    >
                      수강료 조회
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
