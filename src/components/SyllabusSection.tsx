"use client";

import { useState } from "react";
import type { SyllabusModule } from "@/data/courses";

interface SyllabusSectionProps {
  syllabus: SyllabusModule[];
  totalHours: number;
}

export function SyllabusSection({ syllabus, totalHours }: SyllabusSectionProps) {
  const [expanded, setExpanded] = useState(syllabus.length <= 12);
  const visible = expanded ? syllabus : syllabus.slice(0, 8);

  return (
    <section className="section-paper" id="syllabus">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            HOUR-BY-HOUR SYLLABUS · 총 {totalHours}시간 ({syllabus.length}개 차시)
          </span>
          <h2>
            기초부터 결과물 완성까지,
            <br />
            시수별 상세 커리큘럼
          </h2>
          <p>
            일자별이 아닌 실제 수업 시수(3시간 단위) 기준으로 구성되어 비전공자도 단계별로
            따라올 수 있습니다.
          </p>
        </div>

        <div className="syllabus-grid">
          {visible.map((mod, idx) => (
            <article key={`${mod.step}-${idx}`} className="week-card">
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
          ))}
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
                : `전체 시수 커리큘럼 모두 보기 (${syllabus.length}개 차시 · 총 ${totalHours}시간) ↓`}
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
