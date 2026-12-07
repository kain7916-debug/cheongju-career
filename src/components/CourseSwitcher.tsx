"use client";

import { useState } from "react";
import Link from "next/link";
import { TRACKS, TrackId, getCoursesByTrack } from "@/data/courses";

interface CourseSwitcherProps {
  currentSlug: string;
  currentTrackId: TrackId;
}

export function CourseSwitcher({
  currentSlug,
  currentTrackId,
}: CourseSwitcherProps) {
  const [activeTrack, setActiveTrack] = useState<TrackId>(currentTrackId);
  const courses = getCoursesByTrack(activeTrack);

  return (
    <section className="section-paper switcher-section" aria-label="다른 과정 둘러보기">
      <div className="container">
        <div className="switcher-head">
          <div>
            <span className="eyebrow">EXPLORE OTHER COURSES</span>
            <h2 style={{ fontSize: "clamp(22px, 2.5vw, 28px)", marginBottom: 4 }}>
              홈으로 나가지 않고 다른 과정도 바로 살펴보세요
            </h2>
          </div>
          <Link href="/#curriculum" className="btn btn-cyan-outline btn-sm">
            전체 트랙 한눈에 보기
          </Link>
        </div>

        <div className="switcher-tabs" role="tablist">
          {TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTrack === t.id}
              className={`switcher-tab ${activeTrack === t.id ? "is-active" : ""}`}
              onClick={() => setActiveTrack(t.id)}
            >
              {t.selectLabel}
            </button>
          ))}
        </div>

        <div className="switcher-pills">
          {courses.map((c) => {
            const isCurrent = c.slug === currentSlug;
            return (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                className={`switcher-pill ${isCurrent ? "is-current" : ""}`}
              >
                {c.title}
                {isCurrent ? " (현재)" : " →"}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
