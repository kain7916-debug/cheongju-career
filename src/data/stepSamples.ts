import type { TrackId } from "./courses";

export interface SpaceGalleryItem {
  image: string;
  tag: string;
  title: string;
  desc: string;
}

export const SPACE_GALLERY: SpaceGalleryItem[] = [
  {
    image: "/images/space/lab-01.jpg",
    tag: "실습실 · 타블렛",
    title: "최신 듀얼 모니터 & 액정 타블렛 실습실",
    desc: "고해상도 듀얼 모니터와 전문가용 타블렛이 전 좌석 구비되어 있습니다.",
  },
  {
    image: "/images/space/class-01.jpg",
    tag: "실무 수업",
    title: "1:1 밀착 피드백 실무 중심 수업",
    desc: "강사진이 작업 화면을 함께 보며 막히는 부분을 즉시 해결해 드립니다.",
  },
  {
    image: "/images/space/lounge-01.jpg",
    tag: "인포 · 라운지",
    title: "청주 캠퍼스 상담 & 커리어 라운지",
    desc: "수강 전 1:1 진로 설계부터 국비지원·시간표 상담까지 편안하게 진행합니다.",
  },
  {
    image: "/images/space/seminar-01.jpg",
    tag: "세미나 · 자습",
    title: "세미나실 & 프로젝트 스터디 공간",
    desc: "수업 외 시간에도 복습과 포트폴리오 작업을 이어갈 수 있는 전용 공간입니다.",
  },
  {
    image: "/images/space/detail-01.jpg",
    tag: "공식 시험센터",
    title: "Adobe · MS · KPC 공식 지정 시험센터",
    desc: "수강부터 자격증 취득 시험까지 익숙한 캠퍼스 환경에서 한 번에 준비합니다.",
  },
  {
    image: "/images/space/class-03.jpg",
    tag: "포트폴리오 코칭",
    title: "소수정예 실습 & 작업물 크리틱",
    desc: "개인의 목표 직무에 맞춘 실전 포트폴리오 완성까지 단계별로 코칭합니다.",
  },
];

const TRACK_STEP_SAMPLES: Record<TrackId, { image: string; label: string }[]> = {
  ai: [
    { image: "/images/works/edu_eduAi.jpg", label: "AI 이미지 · 프롬프트 디렉팅" },
    { image: "/images/works/edu_aimaster.jpg", label: "AI 실무 · 에이전트 활용" },
    { image: "/images/works/edu_eduUIUX.jpg", label: "AI 웹·서비스 프로토타입" },
    { image: "/images/works/portfolio010.jpg", label: "바이브코딩 웹 결과물" },
    { image: "/images/works/portfolio011.jpg", label: "AI 랜딩페이지 구현" },
    { image: "/images/works/portfolio012.jpg", label: "반응형 서비스 UI 설계" },
    { image: "/images/works/edu_eduDesign.jpg", label: "AI 그래픽 콘텐츠 응용" },
    { image: "/images/works/portfolio002.jpg", label: "AI 브랜딩 · 패키지 시안" },
    { image: "/images/space/lab-03.jpg", label: "청주 캠퍼스 AI 실습 강의실" },
    { image: "/images/space/class-02.jpg", label: "실습 화면 1:1 피드백" },
    { image: "/images/space/seminar-02.jpg", label: "프로젝트 기획 · 스터디" },
    { image: "/images/space/lounge-02.jpg", label: "전담 멘토 진로 · 포트폴리오 코칭" },
  ],
  video: [
    { image: "/images/works/edu_eduCg.jpg", label: "3D 모션 · VFX 합성" },
    { image: "/images/works/edu_eduMaya.jpg", label: "3D 캐릭터 · 모델링 결과물" },
    { image: "/images/works/portfolio005.jpg", label: "영상 아트워크 · 키비주얼" },
    { image: "/images/works/edu_eduDesign.jpg", label: "유튜브 썸네일 · 자막 연출" },
    { image: "/images/works/portfolio001.jpg", label: "모션 그래픽 스타일프레임" },
    { image: "/images/works/portfolio006.jpg", label: "캐릭터 · 라이팅 컨셉" },
    { image: "/images/works/edu_eduAi.jpg", label: "AI 영상 소스 생성 · 합성" },
    { image: "/images/works/edu_eduProduct.jpg", label: "3D 제품 모션 렌더링" },
    { image: "/images/space/lab-02.jpg", label: "고성능 영상 편집 실습실" },
    { image: "/images/space/lab-04.jpg", label: "듀얼 모니터 컷편집 · 색보정" },
    { image: "/images/space/class-04.jpg", label: "영상 포트폴리오 1:1 크리틱" },
    { image: "/images/space/seminar-03.jpg", label: "스토리보드 · 기획 회의" },
  ],
  design: [
    { image: "/images/works/portfolio002.jpg", label: "브랜드 패키지 · 그래픽" },
    { image: "/images/works/edu_eduUIUX.jpg", label: "UI/UX 화면 설계 · 피그마" },
    { image: "/images/works/portfolio003.jpg", label: "편집 · 포스터 타이포그래피" },
    { image: "/images/works/edu_eduDtp.jpg", label: "인쇄 · 시각디자인 레이아웃" },
    { image: "/images/works/portfolio010.jpg", label: "반응형 웹 디자인 결과물" },
    { image: "/images/works/portfolio001.jpg", label: "디지털 아트웍 · 일러스트" },
    { image: "/images/works/portfolio004.jpg", label: "포트폴리오 굿즈 · 목업" },
    { image: "/images/works/portfolio011.jpg", label: "웹 프로모션 페이지" },
    { image: "/images/works/portfolio012.jpg", label: "브랜드 웹 리뉴얼 시안" },
    { image: "/images/works/portfolio005.jpg", label: "컨셉 일러스트레이션" },
    { image: "/images/works/portfolio006.jpg", label: "캐릭터 · 디지털 페인팅" },
    { image: "/images/space/lab-05.jpg", label: "타블렛 드로잉 · 디자인 실습실" },
  ],
  arch: [
    { image: "/images/works/portfolio007.jpg", label: "상업공간 인테리어 3D 투시도" },
    { image: "/images/works/edu_eduInterior.jpg", label: "주거·상공간 모델링 & 렌더링" },
    { image: "/images/works/portfolio008.jpg", label: "실내건축 마감재 · 조명 표현" },
    { image: "/images/works/portfolio009.jpg", label: "건축 · 공간 아이소메트릭" },
    { image: "/images/works/edu_eduProduct.jpg", label: "3D 제품 · 기계 설계 모델링" },
    { image: "/images/works/edu_eduCg.jpg", label: "고급 3D 라이팅 · 재질 렌더링" },
    { image: "/images/space/seminar-01.jpg", label: "도면 검토 & 공간 설계 실습" },
    { image: "/images/space/lab-03.jpg", label: "CAD · BIM 전용 실습 환경" },
    { image: "/images/space/class-02.jpg", label: "도면 · 모델링 1:1 피드백" },
    { image: "/images/space/detail-02.jpg", label: "자격증 · 공모전 대비 환경" },
  ],
  biz: [
    { image: "/images/works/portfolio002.jpg", label: "브랜드 로고 · 패키지 제작" },
    { image: "/images/works/edu_aimaster.jpg", label: "AI 마케팅 · 자동화 워크플로우" },
    { image: "/images/works/portfolio011.jpg", label: "랜딩페이지 · 상세페이지" },
    { image: "/images/works/portfolio004.jpg", label: "1인 창업 브랜드 굿즈" },
    { image: "/images/works/portfolio003.jpg", label: "홍보 포스터 · 리플렛 디자인" },
    { image: "/images/works/edu_eduDtp.jpg", label: "마케팅 인쇄 · 콘텐츠 제작" },
    { image: "/images/works/portfolio010.jpg", label: "온라인 스토어 · 웹 시안" },
    { image: "/images/space/lounge-02.jpg", label: "창업·프리랜서 1:1 멘토링" },
    { image: "/images/space/seminar-02.jpg", label: "실전 수익화 전략 워크숍" },
    { image: "/images/space/class-04.jpg", label: "실무 결과물 피드백" },
  ],
  cert: [
    { image: "/images/works/edu_eduCertificate.jpg", label: "실무 OA · 자격증 취득 로드맵" },
    { image: "/images/space/detail-01.jpg", label: "KPC · MS · Adobe 지정 시험센터" },
    { image: "/images/space/lab-04.jpg", label: "자격증 모의고사 · 실기 실습실" },
    { image: "/images/space/class-02.jpg", label: "기출 유형 1:1 오답 피드백" },
    { image: "/images/space/seminar-03.jpg", label: "집중 특강 & 실전 대비반" },
    { image: "/images/space/detail-02.jpg", label: "공식 인증 자격 취득 지원" },
    { image: "/images/space/lab-05.jpg", label: "개인별 진도 체크 · 보충 실습" },
    { image: "/images/space/lounge-02.jpg", label: "자격증 · 취업 연계 상담" },
  ],
};

export function getStepSample(
  trackId: TrackId,
  slug: string,
  stepIndex: number
): { image: string; label: string } {
  if (slug.includes("interior") || slug.includes("autocad") || slug.includes("revit")) {
    const archList = TRACK_STEP_SAMPLES.arch;
    return archList[stepIndex % archList.length];
  }
  if (slug.includes("uxui") || slug.includes("figma") || slug.includes("web")) {
    const webSamples = [
      { image: "/images/works/edu_eduUIUX.jpg", label: "UX/UI 와이어프레임 · 프로토타입" },
      { image: "/images/works/portfolio010.jpg", label: "반응형 웹 디자인 시안" },
      { image: "/images/works/portfolio011.jpg", label: "웹 프로모션 · 상세페이지" },
      { image: "/images/works/portfolio012.jpg", label: "브랜드 웹 리뉴얼 결과물" },
      { image: "/images/works/portfolio003.jpg", label: "타이포그래피 · 그리드 시스템" },
      { image: "/images/works/edu_eduDtp.jpg", label: "디자인 시스템 · 컴포넌트" },
      { image: "/images/works/portfolio002.jpg", label: "서비스 브랜드 아이덴티티" },
      { image: "/images/space/lab-03.jpg", label: "피그마 · 웹 코딩 실습 환경" },
      { image: "/images/space/class-02.jpg", label: "UI/UX 포트폴리오 1:1 피드백" },
      { image: "/images/space/seminar-02.jpg", label: "사용자 리서치 · 기획 발표" },
    ];
    return webSamples[stepIndex % webSamples.length];
  }

  const list = TRACK_STEP_SAMPLES[trackId] || TRACK_STEP_SAMPLES.design;
  return list[stepIndex % list.length];
}
