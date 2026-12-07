"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TRACKS } from "@/data/courses";

interface ConsultSectionProps {
  defaultInterest?: string;
  selectedCourse?: string;
  diagContext?: string;
  viewedTool?: string;
  sourcePage?: string;
  headline?: string;
  subcopy?: string;
}

const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "";

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export function ConsultSection({
  defaultInterest = "AI 실무 · 바이브코딩",
  selectedCourse = "",
  diagContext = "",
  viewedTool = "",
  sourcePage = "메인 페이지",
  headline = "1분 만에 수강료·국비·시간표를\n정확하게 받아보세요.",
  subcopy = "남겨주신 내용은 청주 1-1 전담 멘토팀에만 전달되며, 수강 안내 외 다른 용도로 절대 사용하지 않습니다.",
}: ConsultSectionProps) {
  const [mode, setMode] = useState<"fast" | "detail">("fast");
  const [interest, setInterest] = useState(defaultInterest);
  const [courseNote, setCourseNote] = useState(selectedCourse);
  const [status, setStatus] = useState("대학생 · 취준생");
  const [preferredTime, setPreferredTime] = useState("평일 오전/오후");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    setInterest(defaultInterest);
  }, [defaultInterest]);

  useEffect(() => {
    setCourseNote(selectedCourse);
  }, [selectedCourse]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("이름을 입력해 주세요.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setErrorMsg("올바른 휴대폰 번호를 입력해 주세요.");
      return;
    }
    if (!consent) {
      setErrorMsg("개인정보 수집·이용에 동의해 주세요.");
      return;
    }

    const params =
      typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;

    const payload: Record<string, string> = {
      branch: "청주지점 (1-1팀)",
      mode: mode === "fast" ? "빠른 수강료 조회" : "1:1 맞춤 설계",
      interest,
      selectedCourse: courseNote || "트랙 전체",
      name: name.trim(),
      phone: phone.trim(),
      status: mode === "detail" ? status : "-",
      preferredTime: mode === "detail" ? preferredTime : "-",
      diagContext: diagContext || "-",
      viewedTool: viewedTool || "-",
      utmSource: params?.get("utm_source") || "직접 유입",
      utmCampaign: params?.get("utm_campaign") || "-",
      sourcePage,
      submittedAt: new Date().toLocaleString("ko-KR"),
    };

    setSubmitting(true);
    try {
      if (GOOGLE_SCRIPT_URL) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
      }
      setSubmittedPayload(payload);
      setName("");
      setPhone("");
      setConsent(false);
    } catch {
      setErrorMsg("전송 중 일시적인 오류가 발생했습니다. 전화(043-900-8681)로 문의해 주세요.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section-dark consult-section" id="consult">
      <div className="container consult-layout">
        <div className="consult-info">
          <span className="eyebrow">CONTACT · CHEONGJU</span>
          <h2 style={{ whiteSpace: "pre-line" }}>{headline}</h2>
          <p className="consult-sub">{subcopy}</p>

          <div className="campus-box">
            <h3>SBS아카데미컴퓨터AIX학원 청주지점</h3>
            <ul>
              <li>
                <strong>위치</strong> 충청북도 청주시 상당구 상당로 58, 4층 (문화동)
              </li>
              <li>
                <strong>상담시간</strong> 평일 10:00 ~ 21:00 / 주말 09:00 ~ 18:00
              </li>
              <li>
                <strong>대표문의</strong> 043-900-8681
              </li>
            </ul>
            <div className="campus-btns">
              <a href="tel:0439008681" className="btn btn-ghost btn-sm">
                전화 바로 연결
              </a>
              <Link href="/#curriculum" className="btn btn-cyan-outline btn-sm">
                전체 과정 둘러보기
              </Link>
            </div>
          </div>
        </div>

        <div className="form-card">
          <div className="form-tabs" role="tablist">
            <button
              type="button"
              className={`form-tab ${mode === "fast" ? "is-active" : ""}`}
              onClick={() => setMode("fast")}
            >
              빠른 수강료 조회
            </button>
            <button
              type="button"
              className={`form-tab ${mode === "detail" ? "is-active" : ""}`}
              onClick={() => setMode("detail")}
            >
              1:1 맞춤 설계
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="interestSelect">관심 분야</label>
              <select
                id="interestSelect"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
              >
                {TRACKS.map((t) => (
                  <option key={t.id} value={t.selectLabel}>
                    {t.selectLabel}
                  </option>
                ))}
                <option value="국비지원 대상 조회">국비지원 대상 조회</option>
              </select>
            </div>

            {courseNote && (
              <div className="field">
                <label htmlFor="selectedCourseInput">선택한 세부 과정</label>
                <input
                  id="selectedCourseInput"
                  type="text"
                  value={courseNote}
                  onChange={(e) => setCourseNote(e.target.value)}
                />
              </div>
            )}

            {mode === "detail" && (
              <div className="field-row">
                <div className="field">
                  <label htmlFor="statusSelect">현재 신분</label>
                  <select
                    id="statusSelect"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="대학생 · 취준생">대학생 · 취준생</option>
                    <option value="직장인">직장인</option>
                    <option value="중 · 고등학생">중 · 고등학생</option>
                    <option value="기타">기타</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="timeSelect">희망 시간대</label>
                  <select
                    id="timeSelect"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                  >
                    <option value="평일 오전/오후">평일 오전/오후</option>
                    <option value="평일 저녁 (직장인)">평일 저녁 (직장인)</option>
                    <option value="주말 집중반">주말 집중반</option>
                    <option value="상담 후 결정">상담 후 결정</option>
                  </select>
                </div>
              </div>
            )}

            <div className="field">
              <label htmlFor="userName">이름</label>
              <input
                id="userName"
                type="text"
                placeholder="홍길동"
                maxLength={12}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="userPhone">연락처</label>
              <input
                id="userPhone"
                type="tel"
                placeholder="010-0000-0000"
                maxLength={13}
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                required
              />
            </div>

            <label className="consent-check">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>
                <Link href="/privacy" style={{ textDecoration: "underline" }}>
                  개인정보 수집·이용
                </Link>
                에 동의합니다. (수강 안내 목적 외 미사용)
              </span>
            </label>

            {errorMsg && <div className="form-error">{errorMsg}</div>}

            <button type="submit" className="btn btn-amber btn-full" disabled={submitting}>
              {submitting
                ? "접수 중..."
                : mode === "detail"
                  ? "1:1 맞춤 설계 및 수강료 받기"
                  : "청주 지점 수강료·국비 조회하기"}
            </button>
            <p className="form-note">※ 영업시간 외 신청 시 다음 운영 시작 시간에 우선 연락드립니다.</p>
          </form>
        </div>
      </div>

      {submittedPayload && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSubmittedPayload(null);
          }}
        >
          <div className="modal-card">
            <button
              type="button"
              className="modal-close"
              aria-label="닫기"
              onClick={() => setSubmittedPayload(null)}
            >
              ✕
            </button>
            <span className="tag-green">접수 완료</span>
            <h3 style={{ marginTop: 10 }}>조회 신청이 완료되었습니다!</h3>
            <p className="modal-sub">
              청주 지점 전담 멘토가 내용 확인 후 입력하신 연락처로 빠르게 안내해 드리겠습니다.
            </p>
            <div className="confirm-summary">
              <div>
                <span>상담 유형</span>
                <strong>{submittedPayload.mode}</strong>
              </div>
              <div>
                <span>관심 분야</span>
                <strong>{submittedPayload.interest}</strong>
              </div>
              {submittedPayload.selectedCourse !== "트랙 전체" && (
                <div>
                  <span>선택 과정</span>
                  <strong>{submittedPayload.selectedCourse}</strong>
                </div>
              )}
              {submittedPayload.status !== "-" && (
                <div>
                  <span>현재 신분</span>
                  <strong>{submittedPayload.status}</strong>
                </div>
              )}
              {submittedPayload.preferredTime !== "-" && (
                <div>
                  <span>희망 시간대</span>
                  <strong>{submittedPayload.preferredTime}</strong>
                </div>
              )}
              <div>
                <span>신청자</span>
                <strong>
                  {submittedPayload.name} ({submittedPayload.phone})
                </strong>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-amber btn-full"
              onClick={() => setSubmittedPayload(null)}
            >
              확인
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
