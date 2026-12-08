"use client";

import { useState } from "react";
import type { SyllabusModule, TrackId } from "@/data/courses";
import { getStepSample } from "@/data/stepSamples";

interface SyllabusSectionProps {
  syllabus: SyllabusModule[];
  totalHours: number;
  trackId: TrackId;
  courseSlug: string;
}

export function SyllabusSection({
  syllabus,
  totalHours,
  trackId,
  courseSlug,
}: SyllabusSectionProps) {
  const [expanded, setExpanded] = useState(syllabus.length <= 12);
  const visible = expanded ? syllabus : syllabus.slice(0, 8);

  return (
    <section className="section-paper" id="syllabus">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            CURRICULUM STEP · 총 {syllabus.length}개 STEP
          </span>
          <h2>
            기초부터 결과물 완성까지,
            <br />
            단계별(STEP) 상세 커리큘럼
          </h2>
          <p>
            입문부터 실무 결과물 완성까지 STEP별 핵심 학습 주제로 구성되어 비전공자도 순서대로
            따라올 수 있습니다.
          </p>
        </div>

        <div className="syllabus-grid">
          {visible.map((mod, idx) => {
            const sample = getStepSample(trackId, courseSlug, idx);
            return (
              <article key={`${mod.step}-${idx}`} className="week-card">
                <div className="week-sample">
                  <img
                    src={sample.image}
                    alt={`${mod.step} ${mod.title} 실습 샘플`}
                    className="week-sample-img"
                    loading="lazy"
                  />
                  <span className="week-sample-caption">{sample.label}</span>
                </div>
                <div className="week-head">
                  <span className="week-badge">{mod.step}</span>
                  <span className="tag-cyan">{mod.tag}</span>
                </div>
                <h3>{mod.title}</h3>
                <p className="week-goal">{mod.goal}</p>
                <ul className="week-topics">
                  {mod.topics.map((topic, tIdx) => (
                    <li key={`${tIdx}-${topic.slice(0, 12)}`}>{topic}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {syllabus.length > 12 && (
          <div style={{ marginTop: 28, textAlign: "center" }}>
            <button
              type="button"
              className="btn btn-cyan-outline"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded
                ? "커리큘럼 간단히 접기 ↑"
                : `전체 STEP 커리큘럼 모두 보기 (총 ${syllabus.length}단계) ↓`}
            </button>
          </div>
        )}

        {/* 중간 전환 CTA 띠 배너 */}
        <div className="mid-cta-strip">
          <div>
            <span className="eyebrow" style={{ marginBottom: 4 }}>
              QUICK CHECK · CHEONGJU
            </span>
            <strong>이 과정, 내 조건으로 수강료와 개강일이 궁금하다면?</strong>
            <p>국비지원·방학특강 할인 여부와 평일·주말 시간표를 1분 만에 확인해 드립니다.</p>
          </div>
          <a href="#consult" className="btn btn-amber">
            1분 수강료·시간표 조회하기 →
          </a>
        </div>
      </div>
    </section>
  );
}
