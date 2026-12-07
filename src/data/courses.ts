import fullSyllabiData from "./fullSyllabi.json";

export type TrackId = "ai" | "video" | "design" | "arch" | "biz" | "cert";

export interface TrackInfo {
  id: TrackId;
  num: string;
  title: string;
  selectLabel: string;
  description: string;
  pills: string[];
  featured?: boolean;
}

export interface SyllabusModule {
  step: string;
  tag: string;
  title: string;
  goal: string;
  topics: string[];
}

export interface CourseItem {
  slug: string;
  title: string;
  trackId: TrackId;
  trackLabel: string;
  badge: string;
  summary: string;
  duration: string;
  totalHours: number;
  tools: string[];
  image: string;
  targetAudience: string[];
  syllabus: SyllabusModule[];
  outcomes: { title: string; desc: string; image: string }[];
}

export const TRACKS: TrackInfo[] = [
  {
    id: "ai",
    num: "01 · AI & AUTOMATION",
    title: "AI 실무 · 바이브코딩 · 에이전트",
    selectLabel: "AI 실무 · 바이브코딩",
    description:
      "AI 기초부터 클로드 바이브코딩, 노션 업무자동화, ComfyUI, AI 마케팅·브랜딩, AICE 자격증까지.",
    pills: ["AI 에이전트", "클로드 바이브코딩", "노션 자동화", "ComfyUI", "AICE"],
    featured: true,
  },
  {
    id: "video",
    num: "02 · VIDEO · YOUTUBE · CG",
    title: "영상편집 · 유튜브 · 모션 · CG",
    selectLabel: "영상편집 · 유튜브 · 모션",
    description:
      "프리미어·애펙, C4D 3개월, AI 유튜브 숏폼·롱폼 올인원, 크몽 영상 프리랜서, CG/마야.",
    pills: ["Premiere · AE", "C4D", "AI 유튜브", "CG/Maya"],
  },
  {
    id: "design",
    num: "03 · DESIGN · WEB · ARTWORK",
    title: "디자인 · 웹 · UI/UX · 웹툰",
    selectLabel: "디자인 · 웹 · UI/UX",
    description:
      "포토믹스·일러믹스, DTP 기초/심화, 피그마 AI 랜딩페이지, 웹1·2·3, UX/UI, 드로잉아트웍·웹툰.",
    pills: ["포토·일러", "DTP", "피그마", "UX/UI", "웹툰"],
  },
  {
    id: "arch",
    num: "04 · ARCH · MECH · SEMICONDUCTOR",
    title: "건축 · 인테리어 · 기계 · 반도체",
    selectLabel: "건축 · 기계 · 반도체",
    description:
      "인테리어 정규, Revit 8일 BIM, 기계제도학과 주말반, 삼성전자 현직자 반도체 엔지니어 프로젝트.",
    pills: ["인테리어", "Revit", "기계제도", "반도체"],
  },
  {
    id: "biz",
    num: "05 · STARTUP & FREELANCER",
    title: "창업 · 프리랜서 · 소상공인 · 수익화",
    selectLabel: "창업 · 프리랜서 · 소상공인",
    description:
      "창업 실전 마스터(스타트업/소상공인), 프리랜서 실전 마스터, AI 블로그 수익화 과정.",
    pills: ["창업 마스터", "소상공인", "프리랜서", "블로그 수익화"],
  },
  {
    id: "cert",
    num: "06 · OA & CERTIFICATION",
    title: "자격증 · 실무 엑셀 · 세무회계",
    selectLabel: "자격증 · OA · 회계",
    description:
      "컴퓨터기초 1·2, 실무엑셀, 자격증학과(ITQ/MOS/컴활 1·2급), 회계/세무/ERP 과정.",
    pills: ["컴활 1·2급", "실무엑셀", "전산세무회계"],
  },
];

type CourseSeed = {
  slug: string;
  title: string;
  trackId: TrackId;
  badge: string;
  summary: string;
  duration: string;
  tools: string[];
  syllabus: SyllabusModule[];
};

const TRACK_LABELS: Record<TrackId, string> = {
  ai: "AI 실무 · 바이브코딩",
  video: "영상편집 · 유튜브 · 모션",
  design: "디자인 · 웹 · UI/UX",
  arch: "건축 · 기계 · 반도체",
  biz: "창업 · 프리랜서 · 소상공인",
  cert: "자격증 · OA · 회계",
};

const TRACK_IMAGES: Record<TrackId, string> = {
  ai: "/images/result-ui-ai.jpg",
  video: "/images/result-video.jpg",
  design: "/images/hero-studio.jpg",
  arch: "/images/result-arch.jpg",
  biz: "/images/result-ui-ai.jpg",
  cert: "/images/hero-studio.jpg",
};

const VIBE_CODING_SYLLABUS: SyllabusModule[] = [
  {
    step: "WEEK 01",
    tag: "기초 · 환경구축",
    title: "환경구축 & React 포트폴리오",
    goal: "목표: Claude Code 개발 환경을 세팅하고 MUI 기반 React 포트폴리오 제작",
    topics: [
      "Node.js, VSCode, Claude Code CLI 설치 및 세팅",
      "Vite React와 MUI(Material UI) 프로젝트 연동",
      "CLAUDE.md 기반 자동화 가이드 시스템 구축",
      "웹 기초, UI 요소, Flexbox 레이아웃 실습",
      "개인 브랜딩 컬러를 반영한 포트폴리오 1차 완성",
    ],
  },
  {
    step: "WEEK 02",
    tag: "DB · 백엔드 연동",
    title: "데이터베이스와 커뮤니티",
    goal: "목표: UI에서 필요한 데이터를 역산해 설계하고 Supabase DB와 연동",
    topics: [
      "Supabase MCP 설치 및 계정 연동",
      "데이터베이스 및 테이블 스키마 개념 이해",
      "커뮤니티 UI 기획 및 데이터 구조 역설계",
      "게시판 · 댓글 · 방명록 기능 구현",
      "실시간 데이터 저장/조회 연동 테스트",
    ],
  },
  {
    step: "WEEK 03",
    tag: "모바일 · 기능 확장",
    title: "SNS와 고급 기능",
    goal: "목표: 모바일 친화적 SNS 구조를 설계하고 AI 워크플로우로 기능 확장",
    topics: [
      "웹 디자인과 앱 디자인의 차이점 분석",
      "모바일 퍼스트(Mobile-First) UI 기획",
      "SNS 데이터베이스 구조 분석 및 관계 설정",
      "게시글 · 좋아요 · 댓글 인터랙션 구현",
      "Projects 탭 제작 및 DB 쿼리 최적화",
    ],
  },
  {
    step: "WEEK 04",
    tag: "완성 · 실전 배포",
    title: "포트폴리오 완성과 배포",
    goal: "목표: 개인 브랜딩 포트폴리오를 마감하고 실제 운영 가능한 웹으로 배포",
    topics: [
      "포트폴리오 레퍼런스 분석 및 디테일 보완",
      "About Me 및 Hero 섹션 최종 완성",
      "사용자 선택형 인터랙티브 UI 적용",
      "Netlify 및 Supabase 프로덕션 배포 준비",
      "무료 플랜 한도 점검 및 운영 비용 최적화",
    ],
  },
];

const SEEDS: CourseSeed[] = [
  // 01. AI (10)
  {
    slug: "ai-basic",
    title: "AI기초반 1·2",
    trackId: "ai",
    badge: "입문 · 비전공 OK",
    summary: "프롬프트 설계부터 업무 문서·엑셀·구글 워크스페이스 활용, AI 콘텐츠 제작까지 처음 시작하는 분을 위한 입문 과정입니다.",
    duration: "AI기초반 1 · 2단계",
    tools: ["ChatGPT", "Gemini", "Google Workspace", "Canva"],
    syllabus: [
      {
        step: "PART 01",
        tag: "AI기초반 1",
        title: "프롬프트 설계 & AI 콘텐츠 제작",
        goal: "목표: 단순 질문과 구체적 질문의 차이를 익히고 AI로 실전 콘텐츠를 제작합니다.",
        topics: [
          "단순 질문과 구체적인 질문 결과 비교 및 역할극(AI 면접관)",
          "AI 이미지 생성·편집 및 카페 메뉴판 리디자인",
          "맞춤형 여행 일정 기획 및 원데이 클래스 포스터 제작",
          "회의록 정리, 이메일·공지문, SNS 마케팅 기획",
        ],
      },
      {
        step: "PART 02",
        tag: "AI기초반 2",
        title: "업무 자동화 & 보고서·대시보드",
        goal: "목표: 실제 회사 업무에 바로 쓰는 엑셀·보고서·구글 연동 실무를 익힙니다.",
        topics: [
          "프로젝트 손익 관리 엑셀 대시보드 제작",
          "PPT·PDF 보고서 및 지역 상권 활성화 프로젝트 기획",
          "Gmail 메일 분석 및 Google Drive 문서 검색·비교",
          "Google Calendar 일정 확인 및 업무 답장 자동 작성",
        ],
      },
    ],
  },
  {
    slug: "ai-agent",
    title: "AI에이전트 실무 (8일 프로젝트)",
    trackId: "ai",
    badge: "업무 자동화",
    summary: "코드보다 먼저 우리 업무를 설명하고, Claude Code와 표준 산출물 8종으로 통합 업무 도구를 구축합니다.",
    duration: "8일 업무 프로젝트",
    tools: ["Claude Web", "Claude Code", "GitHub", "CSV/DB"],
    syllabus: [
      {
        step: "PART 01",
        tag: "AI에이전트 1",
        title: "요구사항 정의 & 설계서 구축",
        goal: "목표: 업무 인터뷰를 통해 요구사항 정의서와 CLAUDE.md 규칙을 설계합니다.",
        topics: [
          "에이전트와 웹 세션, GitHub 작업 보관함·PR 흐름 이해",
          "기업 담당자 인터뷰 기반 용어사전 및 REQ-001 요구사항 작성",
          "CLAUDE.md 반복 규칙 기록 및 Plan Mode 사전 계획 확인",
          "수행계획서, 요구사항 정의서, 설계서 및 주간보고 템플릿 완성",
        ],
      },
      {
        step: "PART 02",
        tag: "AI에이전트 2",
        title: "통합 업무 도구 v1.0 & 산출물 8종",
        goal: "목표: 실제 사용할 수 있는 가상 회사 통합 업무 도구 v1.0을 완성합니다.",
        topics: [
          "여러 파일 역할, CSV 데이터, 오류 메시지 분석 및 단위 수정",
          "데이터 사전·관계도 기반 화면 배치 및 기능 구현",
          "사용자에게 바로 넘길 수 있는 표준 프로젝트 산출물 8종 마감",
        ],
      },
    ],
  },
  {
    slug: "claude-vibe-coding-counseling",
    title: "클로드AI 활용 실전 바이브코딩 (8일 집중)",
    trackId: "ai",
    badge: "8일 · 24시간",
    summary: "총 8일·24시간을 네 단계로 구성해 환경구축부터 React 포트폴리오, Supabase 연동, 실제 배포까지 완성합니다.",
    duration: "8일 · 24시간 (4단계)",
    tools: ["Claude Code", "VSCode", "React", "Supabase", "Netlify"],
    syllabus: VIBE_CODING_SYLLABUS,
  },
  {
    slug: "claude-vibe-coding",
    title: "클로드AI 활용 실전 바이브코딩",
    trackId: "ai",
    badge: "4주 실전",
    summary: "아이디어를 작동하는 웹으로! 환경구축과 React 포트폴리오부터 Supabase DB 연동, SNS 구현, Netlify 배포까지 완성합니다.",
    duration: "4주 완성 (4 Topics)",
    tools: ["Claude Code", "VSCode", "React", "Supabase", "Netlify"],
    syllabus: VIBE_CODING_SYLLABUS,
  },
  {
    slug: "notion-ai-automation",
    title: "Notion AI 활용 업무 자동화",
    trackId: "ai",
    badge: "직장인 추천",
    summary: "업무 공간을 만들고 Notion AI와 Make 자동화 흐름을 연결해 반복 업무를 줄입니다.",
    duration: "단기 실무 과정",
    tools: ["Notion", "Notion AI", "Make"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "업무 홈 · DB",
        title: "Notion 업무 홈 & 업무관리 DB 설계",
        goal: "목표: 보기·필터·정렬에 맞게 구성된 나만의 업무 데이터베이스를 만듭니다.",
        topics: ["Notion 업무 홈 대시보드 구조화", "업무관리 DB 관계형·롤업·필터·정렬 세팅"],
      },
      {
        step: "STEP 02",
        tag: "AI · Make 연동",
        title: "AI 문서 자동화 & Make 워크플로우",
        goal: "목표: AI 문서 요약과 외부 서비스 연결 자동화 실행 결과를 검증합니다.",
        topics: ["원본 정보 기반 Notion AI 문서 자동 생성", "Make 외부 서비스 연결 권한 설정 및 자동화 실행"],
      },
    ],
  },
  {
    slug: "canva-ai-sns",
    title: "Canva AI 활용 SNS콘텐츠 제작 실무",
    trackId: "ai",
    badge: "SNS · 마케팅",
    summary: "브랜드 로고부터 카드뉴스 4장, 피드, 스토리, 릴스 영상까지 한 번에 제작하는 실무 과정입니다.",
    duration: "단기 실무 과정",
    tools: ["Canva", "Canva AI", "Reels/Shorts"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "브랜딩 · 카드뉴스",
        title: "브랜드 로고 & 카드뉴스 4장 제작",
        goal: "목표: 브랜드 색상·로고·메시지의 일관성을 갖춘 홍보 이미지를 만듭니다.",
        topics: ["브랜드 키트 색상·로고·메시지 통일", "가독성 높은 카드뉴스 4장 및 피드·스토리 제작"],
      },
      {
        step: "STEP 02",
        tag: "릴스 영상",
        title: "숏폼 릴스 영상 제작 실무",
        goal: "목표: 장면 전환·자막·배경음악이 자연스럽게 연결된 릴스를 완성합니다.",
        topics: ["Canva AI 영상 편집 및 자막·BGM 싱크 맞추기", "SNS 채널 업로드 최적화 내보내기"],
      },
    ],
  },
  {
    slug: "ai-marketing-design",
    title: "AI 마케팅 디자인 실무",
    trackId: "ai",
    badge: "실무 특화",
    summary: "AI 광고 기획부터 SNS 광고·카드뉴스·상세페이지와 디자인 포트폴리오까지 완성합니다.",
    duration: "실무 포트폴리오 과정",
    tools: ["Midjourney", "Photoshop", "ChatGPT"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "광고 기획",
        title: "브랜드 콘셉트 & AI 광고 기획",
        goal: "목표: 타깃 고객에 맞는 핵심 메시지와 광고 콘셉트를 도출합니다.",
        topics: ["브랜드 콘셉트와 핵심 메시지 일치 전략", "AI 기반 광고 카피 및 시안 생성"],
      },
      {
        step: "STEP 02",
        tag: "매체별 제작",
        title: "SNS 광고 · 카드뉴스 · 상세페이지",
        goal: "목표: 매체별 가독성과 디자인 통일성을 갖춘 포트폴리오를 완성합니다.",
        topics: ["SNS 배너·카드뉴스·상세페이지 실무 제작", "기획·제작 과정이 드러나는 포트폴리오 정리"],
      },
    ],
  },
  {
    slug: "ai-branding-design",
    title: "AI 브랜딩 디자인 실무",
    trackId: "ai",
    badge: "키비주얼 · 제안서",
    summary: "콘셉트 보드와 무드보드부터 키비주얼, 카드뉴스, Gamma·Canva 최종 제안서 발표까지 완성합니다.",
    duration: "실무 프로젝트 과정",
    tools: ["ChatGPT", "Midjourney Alpha", "Runway", "Photoshop", "Gamma"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "무드보드 · 키비주얼",
        title: "콘셉트 기획 & 키비주얼 생성",
        goal: "목표: ChatGPT와 Midjourney Alpha로 브랜드 무드보드와 키비주얼을 만듭니다.",
        topics: [
          "콘셉트 보드 역할 이해 및 ChatGPT 프로젝트 기획",
          "Midjourney Alpha 무드보드·키비주얼 생성 및 포스터 분석",
          "Runway 이미지·영상 프롬프트 및 Photoshop 보정·텍스트 연결",
        ],
      },
      {
        step: "STEP 02",
        tag: "스토리텔링 · 제안서",
        title: "상세페이지 & 최종 키비주얼 제안서",
        goal: "목표: Whisk·Krea AI·Gamma·Canva로 설득력 있는 브랜드 제안서를 완성합니다.",
        topics: [
          "카드뉴스·상세페이지 정보 흐름 설계 및 제품·페르소나 생성",
          "Whisk·Krea AI 기반 이미지 제작 및 제안 문안 편집",
          "Gamma·Canva 발표 자료 제작 및 최종 제안서 발표",
        ],
      },
    ],
  },
  {
    slug: "comfyui-ai-artwork",
    title: "ComfyUI 기반 AI아트웍 실무",
    trackId: "ai",
    badge: "노드 기반 제어",
    summary: "RunDiffusion 클라우드와 ComfyUI 노드 워크플로우를 통해 포즈·얼굴·스타일을 정밀 제어합니다.",
    duration: "실무 집중 과정",
    tools: ["ComfyUI", "RunDiffusion", "ControlNet", "IP-Adapter"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "노드 · 제어 기초",
        title: "ComfyUI 노드 & ControlNet 정밀 제어",
        goal: "목표: Diffusion 원리와 K-Sampler, ControlNet 기반 구도·포즈 제어를 익힙니다.",
        topics: [
          "RunDiffusion 클라우드 구축 및 ComfyUI 노드 개념 이해",
          "체크포인트·임베딩·K-Sampler 매개변수 실습",
          "OpenPose, Live Portrait, Canny·Depth 복합 ControlNet",
        ],
      },
      {
        step: "STEP 02",
        tag: "고급 워크플로우",
        title: "스타일 전이 · FaceID · 업스케일링",
        goal: "목표: 일관된 캐릭터와 고해상도 아트워크·비디오 워크플로우를 구축합니다.",
        topics: [
          "IP-Adapter 스타일 전이 및 FaceID 얼굴 일관성 제어",
          "Gligen 위치 지정, Inpainting·Outpainting 실전",
          "비디오 생성 모델, XY Plot 분석 및 업스케일링 전략",
        ],
      },
    ],
  },
  {
    slug: "aice-associate",
    title: "AICE Associate (5주 대비)",
    trackId: "ai",
    badge: "5주 실무·자격",
    summary: "코드를 아는 것에서 문제를 해결하는 것으로! Python 데이터 분석·EDA·ML/DL 모델링 및 90분 실전 시험에 대비합니다.",
    duration: "5주 완성",
    tools: ["Python", "Pandas", "Scikit-learn", "TensorFlow/DL"],
    syllabus: [
      {
        step: "WEEK 01~02",
        tag: "기초 · EDA",
        title: "Python과 데이터 · EDA · 전처리",
        goal: "목표: 인공지능 핵심 이론과 데이터 탐색·결측치·인코딩·스케일링을 익힙니다.",
        topics: [
          "Python 데이터 탐색과 시각화",
          "결측치·인코딩·스케일링 전처리 실전",
          "핵심 패턴과 오픈북 훈련",
        ],
      },
      {
        step: "WEEK 03~05",
        tag: "모델 · 타임어택",
        title: "ML/DL 모델링 & 실전 타임어택",
        goal: "목표: 90분 시험 시간 안에 처음부터 재실행되는 분석 노트북을 완성합니다.",
        topics: [
          "ML·DL 모델 학습과 예측, 성능 지표·학습 곡선 해석",
          "실전 풀이와 코드 클리닉",
          "90분 실전 타임어택 및 최종 점검",
        ],
      },
    ],
  },

  // 02. Video (7)
  {
    slug: "premiere-ae",
    title: "프리미어·에펙 커리큘럼",
    trackId: "video",
    badge: "영상 핵심",
    summary: "프리미어 프로 컷편집·자막·색보정부터 애프터이펙트 Keyframe·Morphing 모션그래픽까지 완성합니다.",
    duration: "3단계 정규 과정",
    tools: ["Premiere Pro", "After Effects"],
    syllabus: [
      {
        step: "PART 01",
        tag: "프리미어 프로",
        title: "프리미어 프로 컷편집 · 자막 · 컬러",
        goal: "목표: 시퀀스 셋팅과 빠른 단축키 편집, 예능자막·합성·색보정을 익힙니다.",
        topics: [
          "인터페이스·시퀀스 셋팅 및 편집도구·타임라인 조작",
          "단축키 설정과 Speed Duration 속도 조절",
          "기본 자막 & 예능자막 제작, 마스크·Track Matte 영상 합성",
          "컬러 콜렉션 & 컬러 그레이딩",
        ],
      },
      {
        step: "PART 02",
        tag: "애프터 이펙트 1·2",
        title: "모션그래픽 · Keyframe · Morphing",
        goal: "목표: 심화 키프레임 애니메이션과 다양한 모션 연출 기법을 완성합니다.",
        topics: [
          "효과컨트롤패널·트랜스폼 및 기본 모션 원리",
          "Keyframe 심화 애니메이션 연출",
          "다양한 Morphing 연출 방법과 실무 Tip",
        ],
      },
    ],
  },
  {
    slug: "c4d-3months",
    title: "C4D 3개월 과정 커리큘럼",
    trackId: "video",
    badge: "3개월 3D 모션",
    summary: "시네마 4D 인터페이스부터 Mograph 원리, Octane PBR 렌더링, 3D 모션 포트폴리오까지 3개월 만에 완성합니다.",
    duration: "3개월 완성",
    tools: ["Cinema 4D", "Octane Render", "After Effects"],
    syllabus: [
      {
        step: "MONTH 01",
        tag: "시네마 4D 1",
        title: "C4D 인터페이스 & 3D 모델링 기초",
        goal: "목표: C4D 작업 환경과 프로젝트 설정, 기본 3D 오브젝트 제작을 익힙니다.",
        topics: ["C4D 소개와 인터페이스 및 프로젝트 설정", "기본 모델링·스플라인·디포머 활용"],
      },
      {
        step: "MONTH 02",
        tag: "시네마 4D 2",
        title: "Mograph 원리 & Octane 렌더링",
        goal: "목표: 모그라프 이펙터 애니메이션과 PBR 재질·라이팅을 구현합니다.",
        topics: ["Mograph Part 1~2 원리 이해 및 다이나믹", "Octane Render PBR 재질·라이팅 세팅"],
      },
      {
        step: "MONTH 03",
        tag: "시네마 4D 3",
        title: "3D 모션 장면 & 최종 포트폴리오",
        goal: "목표: 방송·광고 스타일의 완성도 높은 3D 모션 포트폴리오를 마감합니다.",
        topics: ["카메라 워킹 및 씬 연출", "After Effects 합성 및 최종 포트폴리오 완성"],
      },
    ],
  },
  {
    slug: "ai-motion-graphics",
    title: "취업 경쟁력을 높이는 AI모션그래픽 실무",
    trackId: "video",
    badge: "최신 AI 영상",
    summary: "After Effects·Premiere·C4D와 Runway Gen-4·Sora를 결합해 하이브리드 모션그래픽 광고를 제작합니다.",
    duration: "실무 포트폴리오 과정",
    tools: ["After Effects", "Premiere Pro", "Runway Gen-4", "Cinema 4D"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "로고 · AI 소스",
        title: "브랜드 오프닝 & Runway 소스 합성",
        goal: "목표: AE Mask/Glow와 Runway Gen-4 소스를 결합한 티저 오프닝을 제작합니다.",
        topics: [
          "AE Mask Transition, Light Sweep, Glow 브랜드 오프닝",
          "Runway Gen-4 소스 생성 및 Premiere Dissolve·Reverse 편집",
          "Runway 립싱크, AE 홀로그램 효과 및 자동 자막 번역",
        ],
      },
      {
        step: "STEP 02",
        tag: "하이브리드 광고",
        title: "C4D 결합 & 세로형 쇼츠 광고 완성",
        goal: "목표: 프레임별 스타일 전환 뮤직비디오와 세로형 브랜드 광고를 완성합니다.",
        topics: [
          "Cinema 4D 3D 로봇 워킹 영상 + 배경·사운드 합성",
          "Runway Gen-3 Video-to-Video 스타일 전환 & Mocha Tracking",
          "Sora·Runway Gen-4 기반 Nike 스타일 세로형 쇼츠 광고 제작",
        ],
      },
    ],
  },
  {
    slug: "ai-youtube-master",
    title: "AI 유튜브 마스터 (12일)",
    trackId: "video",
    badge: "12일 커리큘럼",
    summary: "Suno 채널 음악, Adobe Firefly 모션, 채널 브랜딩까지 12일 만에 뮤직비디오 본편과 쇼츠를 완성합니다.",
    duration: "12일 완성",
    tools: ["Suno", "Adobe Firefly", "Premiere Pro", "AI Tools"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "기획 · 음원",
        title: "Suno 채널 음악 & 비주얼 기획",
        goal: "목표: 채널 콘셉트에 맞는 AI 음악 초안과 스토리보드를 제작합니다.",
        topics: ["채널 브랜딩 이미지 기획", "Suno로 채널 음악 초안 만들기"],
      },
      {
        step: "STEP 02",
        tag: "영상 · 업로드",
        title: "Firefly 모션 & 뮤직비디오·쇼츠 완성",
        goal: "목표: 뮤직비디오 본편과 세로형 쇼츠를 제작하고 채널에 업로드합니다.",
        topics: ["Adobe Firefly로 이미지에 움직임 주기", "본편·세로형 쇼츠 편집 및 채널 업로드"],
      },
    ],
  },
  {
    slug: "ai-youtube-allinone",
    title: "AI기반 유튜브 숏폼·롱폼 올인원",
    trackId: "video",
    badge: "숏폼 + 롱폼",
    summary: "ChatGPT·CapCut·Vrew로 15초 숏폼 광고부터 3분 롱폼 브이로그, 썸네일·업로드까지 올인원으로 제작합니다.",
    duration: "실전 제작 과정",
    tools: ["ChatGPT", "CapCut", "Vrew", "AI Avatar"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "숏폼 제작",
        title: "플랫폼 전략 & 15초 숏폼 편집",
        goal: "목표: CapCut과 Vrew로 빠르게 숏폼 및 제품 홍보 영상을 제작합니다.",
        topics: [
          "숏폼·롱폼 플랫폼 전략 비교 및 ChatGPT 원고 기획",
          "CapCut·Vrew 편집 툴 활용 및 동물 요리 숏츠 실습",
          "브랜드 로고·제품 이미지를 활용한 15초 이내 숏폼 제작",
        ],
      },
      {
        step: "STEP 02",
        tag: "롱폼 · 채널 운영",
        title: "3분 롱폼 브이로그 & 채널 개설",
        goal: "목표: AI 아바타·나레이션 기반 롱폼 영상과 썸네일·해시태그 세팅을 완료합니다.",
        topics: [
          "동물 브이로그 및 나레이션·자막·소스 구성 3분 롱폼 실습",
          "최신 트렌드 주제 선정 및 AI 아바타 영상 소스 제작",
          "썸네일·제목·설명·해시태그 구성 및 채널 업로드",
        ],
      },
    ],
  },
  {
    slug: "kmong-ai-video",
    title: "크몽 AI 영상 디자인 프리랜서 양성",
    trackId: "video",
    badge: "수익화 · 외주",
    summary: "만드는 사람에서 의뢰받는 사람으로! 광고 영상 제작부터 크몽 서비스 상세페이지, 견적 구조까지 완성합니다.",
    duration: "온보딩 실전 과정",
    tools: ["Premiere Pro", "AI Video", "크몽 상세페이지"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "상품 기획 · 제작",
        title: "광고 기획안 & 포트폴리오 영상 제작",
        goal: "목표: 가상의 의뢰를 바탕으로 실제 판매 가능한 광고 영상 포트폴리오를 만듭니다.",
        topics: ["광고 기획안·스토리보드 작성", "완성 영상 제작 및 포트폴리오 소개 정리"],
      },
      {
        step: "STEP 02",
        tag: "등록 · 견적",
        title: "서비스 상세페이지 & 견적·계약 구조",
        goal: "목표: 크몽 등록 준비와 고객 응대·수정 범위 체크리스트를 완성합니다.",
        topics: [
          "서비스 썸네일·상세페이지 제작",
          "가격표·견적 구조·상담 질문지 및 권리·납품 체크리스트",
        ],
      },
    ],
  },
  {
    slug: "cg-maya",
    title: "CG학과 커리큘럼 (Maya/VFX)",
    trackId: "video",
    badge: "취업 포트폴리오",
    summary: "3D Workflow 기초부터 Modeling, Rendering, Rigging & Animation, VFX 포트폴리오까지 전문 과정을 이수합니다.",
    duration: "정규 포트폴리오 과정",
    tools: ["Maya", "Rendering", "Rigging", "VFX"],
    syllabus: [
      {
        step: "STAGE 01",
        tag: "BASIC · MODELING",
        title: "CG Basic & Modeling 01·02",
        goal: "목표: 3D Workflow를 이해하고 캐릭터·배경 정밀 모델링을 익힙니다.",
        topics: ["3D Workflow의 이해", "CG · MODELING 01 ~ 02 실무 모델링"],
      },
      {
        step: "STAGE 02",
        tag: "RENDER · VFX",
        title: "Rendering · Rigging & Anim · VFX 마감",
        goal: "목표: 텍스처·라이팅·리깅과 최종 VFX 포트폴리오를 완성합니다.",
        topics: [
          "CG · RENDERING 01 ~ 02 및 Face Texture - Render Setup",
          "CG · RIGGING & ANIM 및 최종 VFX 포트폴리오 마무리",
        ],
      },
    ],
  },

  // 03. Design & Web (9)
  {
    slug: "photoshop-illustrator-mix",
    title: "포토믹스·일러믹스 12일 커리큘럼",
    trackId: "design",
    badge: "12일 핵심 완성",
    summary: "포토샵 인터페이스·합성·보정과 일러스트레이터 벡터 그래픽을 12일 만에 압축해 익힙니다.",
    duration: "12일 완성",
    tools: ["Photoshop", "Illustrator"],
    syllabus: [
      {
        step: "PART 01",
        tag: "포토믹스",
        title: "포토샵 선택·보정·마스크·합성",
        goal: "목표: RGB/CMYK, 레이어·마스크·채널을 활용한 고퀄리티 합성을 익힙니다.",
        topics: [
          "인터페이스, RGB/CMYK 차이, Layer 및 Magic Wand·Lasso 선택 도구",
          "Adjustment 보정, 피부·얼굴 인물 보정, Blending Mode",
          "클리핑 마스크·레이어 마스크·Channel 질감 추출 및 컵 속의 세상 합성",
        ],
      },
      {
        step: "PART 02",
        tag: "일러믹스",
        title: "벡터 그래픽 · 타이포 · GIF/MP4",
        goal: "목표: 벡터 도형·패스와 문자 디자인, 움직이는 파일 제작까지 정리합니다.",
        topics: [
          "Vector Tool 전반 이해 및 Shape·Path 활용 이미지 제작",
          "문자 디자인과 타이포그래피 학습",
          "GIF와 MP4 제작 흐름 및 최종 종합 실습",
        ],
      },
    ],
  },
  {
    slug: "dtp-basic",
    title: "시각편집학과 커리큘럼 · 기초",
    trackId: "design",
    badge: "편집 기초",
    summary: "포토샵·일러스트 기초부터 포토웍스(심화)·디일러(심화) 그래픽 예제까지 시각디자인 기본기를 완성합니다.",
    duration: "기초 4단계 과정",
    tools: ["Photoshop", "Illustrator"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "포토샵 · 일러스트",
        title: "인터페이스 · 툴 기본기 완벽 마스터",
        goal: "목표: Layer, Pen Tool, Mask, Filter 등 그래픽 기본 도구를 숙달합니다.",
        topics: [
          "인터페이스·Layer 개념, Selection·Color·Transform",
          "Brush·Pen·Shape Tool 및 Type Tool(Typography)",
          "Layer Style, Clipping/Layer Mask, Blending Mode, Filter",
        ],
      },
      {
        step: "STEP 02",
        tag: "포토웍스 · 디일러",
        title: "이중 노출 · 아이소메트릭 · 그래픽 예제",
        goal: "목표: 인물 보정, 질감 추출, GIF/MP4 및 심화 그래픽 예제를 제작합니다.",
        topics: [
          "Healing Brush·Liquify 인물 보정 및 Channel 질감 추출",
          "Double Exposure 이중 노출 및 아이소메트릭 디테일 작업",
          "GIF · MP4 파일 제작 및 그래픽 디자인 실전 예제",
        ],
      },
    ],
  },
  {
    slug: "dtp-advanced",
    title: "시각편집학과 커리큘럼 · 심화",
    trackId: "design",
    badge: "포트폴리오",
    summary: "인포그래픽, 어드밴스 디자인, 브랜딩, 리플렛·편집 디자인 시안까지 취업 포트폴리오를 완성합니다.",
    duration: "심화 포트폴리오 과정",
    tools: ["InDesign", "Illustrator", "Photoshop"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "인포그래픽 · 어드밴스",
        title: "인포그래픽 & 데이터 시각화",
        goal: "목표: 기획·자료수집·스케치를 거쳐 완성도 높은 인포그래픽을 제작합니다.",
        topics: [
          "인포그래픽 종류 이론과 기획·자료수집·레퍼런스 분석",
          "제작 스케치(레이아웃) 및 데이터 시각화 본 작업",
        ],
      },
      {
        step: "STEP 02",
        tag: "브랜딩 · 편집 시안",
        title: "리플렛·브랜딩 & 포트폴리오 컨펌",
        goal: "목표: 실무 목업 제작과 포트폴리오 레이아웃을 최종 컨펌받습니다.",
        topics: [
          "리플렛 디자인 분석, 컨셉 설정 및 편집 디자인 시안",
          "최종 목업 제작, 포트폴리오 레이아웃 정리 및 최종 컨펌",
        ],
      },
    ],
  },
  {
    slug: "web-123",
    title: "웹 1·2·3 비대면 커리큘럼",
    trackId: "design",
    badge: "웹퍼블리싱",
    summary: "웹 아키텍처와 UI 구조 이해부터 웹 1·2·3 단계별 웹 페이지 실전 구현까지 이어집니다.",
    duration: "웹 1·2·3 단계",
    tools: ["HTML/CSS", "JavaScript", "VSCode"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "웹 1 · 2",
        title: "웹 아키텍처 & UI 레이아웃 구현",
        goal: "목표: 웹 표준 구조와 CSS 레이아웃 원리를 익혀 화면을 구성합니다.",
        topics: ["웹 아키텍처와 UI 구조 이해", "웹 1·2단계 교안 기반 시멘틱 마크업·스타일링"],
      },
      {
        step: "STEP 02",
        tag: "웹 3",
        title: "동적 웹 페이지 실습 & 마무리",
        goal: "목표: 반응형 웹과 인터랙션을 적용한 완성 웹 페이지를 구현합니다.",
        topics: ["웹 3단계 교안 기반 반응형·인터랙션 실습", "웹 페이지 최종 점검"],
      },
    ],
  },
  {
    slug: "uxui-design",
    title: "UX/UI 커리큘럼",
    trackId: "design",
    badge: "IT 서비스 취업",
    summary: "사용자 중심 디자인 개념부터 UX 프로젝트 기획, UI 화면 설계, 최종 산출물까지 완성합니다.",
    duration: "UX/UI 1·2 정규",
    tools: ["Figma", "Photoshop", "Illustrator"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "UX/UI 1",
        title: "UX/UI 개념 & 프로젝트 기획",
        goal: "목표: 사용자 중심 디자인 원리를 이해하고 서비스 UX를 기획합니다.",
        topics: ["UX/UI 개념 & 사용자 중심 디자인", "사용자 리서치 기반 UX 프로젝트 기획"],
      },
      {
        step: "STEP 02",
        tag: "UX/UI 2",
        title: "UI 화면 설계 & 최종 산출물",
        goal: "목표: 일관된 UI 화면 설계와 포트폴리오용 최종 산출물을 마무리합니다.",
        topics: ["와이어프레임 및 UI 화면 설계", "최종 산출물 프로토타입 마무리"],
      },
    ],
  },
  {
    slug: "figma-ai-landingpage",
    title: "FigmaAI 활용 랜딩페이지 디자인 실무",
    trackId: "design",
    badge: "실전 랜딩",
    summary: "브랜드 기획부터 브랜드 가이드, 와이어프레임, 홈페이지 및 서브페이지 2종까지 FigmaAI로 제작합니다.",
    duration: "실무 프로젝트 과정",
    tools: ["Figma", "Figma AI", "Auto Layout"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "가이드 · 와이어프레임",
        title: "브랜드 가이드 & 와이어프레임 설계",
        goal: "목표: 브랜드 가이드와 화면 스타일을 일치시키고 정보 흐름을 잡습니다.",
        topics: ["브랜드 콘셉트 및 스타일 가이드 정의", "와이어프레임 및 전체 페이지 정보 흐름 설계"],
      },
      {
        step: "STEP 02",
        tag: "실제 페이지 완성",
        title: "홈페이지 & 서브페이지 2종 디자인",
        goal: "목표: 오토 레이아웃과 재사용 UI 요소로 3페이지 웹사이트 디자인을 완성합니다.",
        topics: ["오토 레이아웃·컴포넌트 기반 재사용 UI 구축", "홈페이지 및 서브페이지 2종 디자인 통일성 마감"],
      },
    ],
  },
  {
    slug: "artwork-12days-a",
    title: "드로잉아트웍·게임원화 12단계 (인체·해부학)",
    trackId: "design",
    badge: "12단계 집중",
    summary: "기본 도형 소묘와 빛의 개념부터 전신 비율, 손·팔·발·다리 해부학, 데포르메 컬러링까지 체계적으로 배웁니다.",
    duration: "12단계 커리큘럼",
    tools: ["Clip Studio", "Photoshop"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "아트웍 1~2",
        title: "기초 도형 소묘 · 빛 · 전신 비율",
        goal: "목표: 선긋기·양감 표현과 남녀 전신 비율 및 인체 패턴을 익힙니다.",
        topics: [
          "육면체·구·원기둥 소묘, 빛의 개념 및 도형 양감 컬러링",
          "개인 면담 기반 방향성 설정 및 남녀 전신 드로잉",
        ],
      },
      {
        step: "STEP 02",
        tag: "아트웍 3 · 게임원화",
        title: "손·팔·발·다리 해부학 & 캐릭터 원화",
        goal: "목표: 투시와 해부학을 바탕으로 모작과 게임 캐릭터 원화를 완성합니다.",
        topics: [
          "손·팔·발·다리 해부학 및 투시에 따른 형태·컬러링",
          "구도·러프·선화 모작 및 데포르메 컬러링·캐릭터 원화",
        ],
      },
    ],
  },
  {
    slug: "artwork-12days-b",
    title: "드로잉아트웍·게임원화 12단계 (캐릭터·창작)",
    trackId: "design",
    badge: "12단계 집중",
    summary: "SD 캐릭터와 8등신 인체 삼면도, 콘트라포스토, 얼굴 각도별 비율, 나만의 캐릭터 창작까지 다룹니다.",
    duration: "12단계 커리큘럼",
    tools: ["Photoshop", "Clip Studio"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "아트웍 1~2",
        title: "SD 캐릭터 · 8등신 삼면도 · 콘트라포스토",
        goal: "목표: 인체 기본 비율과 정면·측면·45도 각도, 자연스러운 포즈를 익힙니다.",
        topics: [
          "포토샵 기본 인터페이스 및 SD 캐릭터 단순화 표현",
          "남성·여성 8등신 삼면도 및 콘트라포스토 포즈 창작",
        ],
      },
      {
        step: "STEP 02",
        tag: "아트웍 3 · 캐릭터",
        title: "얼굴 각도별 비율 · 데포르메 창작",
        goal: "목표: 얼굴·손·발 데포르메와 빛의 원리를 적용해 개성 있는 캐릭터를 창작합니다.",
        topics: [
          "얼굴 정면·45도·옆모습 비율 비교 및 스타일 창작",
          "손·발 구조 단순화 변형, 빛의 원리 및 캐릭터 드로잉 완성",
        ],
      },
    ],
  },
  {
    slug: "webtoon",
    title: "웹툰 주차별 커리큘럼 (6개월)",
    trackId: "design",
    badge: "웹툰 데뷔",
    summary: "클립스튜디오 기초와 캐릭터 전신·동세·시트부터 퍼스자 배경, 스케치업 배경 활용까지 6개월 과정으로 배웁니다.",
    duration: "6개월 정규 과정",
    tools: ["Clip Studio", "SketchUp", "Photoshop"],
    syllabus: [
      {
        step: "MONTH 01~03",
        tag: "캐릭터 · 동세",
        title: "클립스튜디오 & 캐릭터 시트 완성",
        goal: "목표: 남녀 머리·전신·다양한 동세를 익혀 웹툰용 캐릭터 시트를 만듭니다.",
        topics: [
          "클립스튜디오 기본 사용 흐름 및 남녀 머리·전신 드로잉",
          "비율·실루엣 정리 및 다양한 동세·포즈 표현",
          "웹툰 제작용 남녀 캐릭터 시트 정리",
        ],
      },
      {
        step: "MONTH 04~06",
        tag: "배경 · 스케치업",
        title: "퍼스자 배경 & 스케치업 배경 적용",
        goal: "목표: 공간감 있는 배경 위에 인물을 자연스럽게 배치해 웹툰 원고를 완성합니다.",
        topics: [
          "퍼스자를 이용한 배경 작화 및 자연물·공간감 표현",
          "스케치업 기본 사용법 및 공간 레퍼런스 정리",
          "스케치업 배경 위 인물 배치와 스케일 맞추기",
        ],
      },
    ],
  },

  // 04. Arch, Mech, Semiconductor (4)
  {
    slug: "interior-design",
    title: "인테리어학과 커리큘럼",
    trackId: "arch",
    badge: "취업 · 자격증",
    summary: "AutoCAD 2D 도면부터 인테리어 3D(SketchUp·V-ray), 실내건축 자격증 2D도면·투시도까지 한 번에 준비합니다.",
    duration: "정규 · 자격증 과정",
    tools: ["AutoCAD", "SketchUp", "V-ray", "실내건축기사"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "캐드 1 · 2",
        title: "AutoCAD 도면 설계 및 평면도 작도",
        goal: "목표: 좌표계·보조도구·편집 명령어를 숙달해 인테리어 평면도를 작도합니다.",
        topics: [
          "CAD 인터페이스, 좌표계, Osnap·Ortho·Dynamic Input",
          "Move·Copy·Offset·Trim·Fillet·Array·Layer 편집",
          "Dimension·Hatch·Group·Block·Plot 및 인테리어 평면도 작도",
        ],
      },
      {
        step: "STEP 02",
        tag: "3D · 실내건축 자격증",
        title: "인테리어 3D (V-ray) & 자격증 실기",
        goal: "목표: SketchUp·V-ray 투시도 제작과 실내건축 자격증 기출문제에 대비합니다.",
        topics: [
          "SketchUp 모델링 및 V-ray 재질(Material)·빛(Light) 작업",
          "실내건축 자격증 2D 도면 & 투시도 기출문제 실습 및 최종 크리틱",
        ],
      },
    ],
  },
  {
    slug: "revit-bim",
    title: "Revit 8일 커리큘럼",
    trackId: "arch",
    badge: "8일 BIM 실무",
    summary: "건축 BIM 표준 툴 Revit으로 그리드·패밀리·벽체·커튼월부터 지형·렌더링·시트 배치·매스 모델링까지 배웁니다.",
    duration: "8일 완성",
    tools: ["Revit", "AutoCAD"],
    syllabus: [
      {
        step: "DAY 01~04",
        tag: "Revit 1",
        title: "건축 요소 모델링 & 도면 기반 작업",
        goal: "목표: 기둥·벽체·바닥·커튼월·계단 등 건축 BIM 기본 구조를 세웁니다.",
        topics: [
          "Revit 인터페이스, 높이·그리드 개념, 기둥 패밀리 로드·수정",
          "벽체·바닥·멀리언·커튼월·창문·난간·지붕·샤프트·계단 설치",
          "도면을 이용한 Revit 모델링 심화",
        ],
      },
      {
        step: "DAY 05~08",
        tag: "Revit 2",
        title: "대지 · 렌더링 · 시트 배치 · 매스",
        goal: "목표: 지형·렌더링·시트 구성과 건폐율·용적률 매스 모델링을 마칩니다.",
        topics: [
          "대지 생성 및 건축 모델·지형 통합 구성",
          "Revit 렌더링(재료·시점·출력) 및 도면 시트 배치",
          "매스 모델링을 이용한 건폐율·용적률 및 근린생활시설 실습",
        ],
      },
    ],
  },
  {
    slug: "mechanical-design",
    title: "기계제도학과 주말 커리큘럼",
    trackId: "arch",
    badge: "주말반 · 자격증",
    summary: "캐드 1·2부터 3D 인벤터, 전산응용기계제도기능사·전산응용건축제도기능사 대비까지 주말 집중 과정으로 진행합니다.",
    duration: "주말 정규 과정",
    tools: ["AutoCAD", "Inventor", "기계/건축제도기능사"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "캐드 1 · 2",
        title: "기계제도 2D CAD 명령어 & 도면 출력",
        goal: "목표: 좌표·스냅·편집·치수·해치·블록·Plot까지 기계도면 표준을 익힙니다.",
        topics: [
          "절대·상대 극좌표, Osnap·Ortho, 다중선·일반선 편집",
          "Offset·Trim·Extend·Fillet·Chamfer·Array·Layer",
          "Dimension Style, Hatch, Group/Block, Dtext/Mtext, Plot 설정",
        ],
      },
      {
        step: "STEP 02",
        tag: "인벤터 · 기능사",
        title: "3D 인벤터 & 제도기능사 실기 대비",
        goal: "목표: 3D 입체 모델링과 전산응용기계·건축제도기능사 실기를 완성합니다.",
        topics: [
          "인벤터 3D 부품 모델링 및 조립 도면",
          "전산응용기계제도기능사·건축제도기능사 실전 도면 작성",
        ],
      },
    ],
  },
  {
    slug: "semiconductor-engineer",
    title: "반도체 엔지니어 프로젝트 과정",
    trackId: "arch",
    badge: "삼성전자 현직자",
    summary: "삼성전자 현직자가 직접 알려주는 반도체 8대 공정·불량 분석 4대 프로젝트 + 자기소개서·맞춤형 취업 컨설팅 과정입니다.",
    duration: "4대 프로젝트 + 취업컨설팅",
    tools: ["8대 공정", "Split Test", "Defect Trend", "Wafer Map"],
    syllabus: [
      {
        step: "PROJECT 01~02",
        tag: "공정 설계 · 설비",
        title: "8대 공정 STI 설계 & 불량 설비 탐색",
        goal: "목표: 반도체 Value Chain과 공정·설비 직무를 이해하고 Split Test를 설계합니다.",
        topics: [
          "반도체 8대 공정 기초 및 STI Process Flow 개인 프로젝트·발표",
          "공정기술 vs 설비기술 직무 비교, Lot·Dummy Wafer 이해",
          "불량 설비 탐색 및 Split Test Plan 설계",
        ],
      },
      {
        step: "PROJECT 03~04",
        tag: "불량 분석",
        title: "Trend 분석 & Wafer Map 이미지 분석",
        goal: "목표: 현업 계측·검사 데이터를 바탕으로 불량 원인을 탐색하고 조치합니다.",
        topics: [
          "계측·검사 Step 이해 및 Defect Trend 기반 불량 원인 탐색",
          "Wafer Map 불량 유형 분석 및 Defect Image 원인 탐색",
        ],
      },
      {
        step: "CAREER",
        tag: "자소서 · 면접",
        title: "프로젝트 기반 자소서 & 취업 컨설팅",
        goal: "목표: 4개 프로젝트 경험을 기업·직무별 자소서와 기술/인성 면접으로 연결합니다.",
        topics: [
          "기업·직무별 JD 분석 및 프로젝트 경험 정리",
          "자기소개서 작성·피드백 보완 및 기술·인성 면접 대비",
        ],
      },
    ],
  },

  // 05. Biz & Freelancer (4)
  {
    slug: "startup-master",
    title: "창업 실전 마스터 · 스타트업",
    trackId: "biz",
    badge: "스타트업 · 지원사업",
    summary: "아이템과 시장 검증부터 사업 모델·지원사업, 사업계획서 첨삭, 피칭 리허설까지 한 묶음으로 완성합니다.",
    duration: "실전 마스터 과정",
    tools: ["시장 검증", "사업계획서", "IR 피칭"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "검증 · 지원사업",
        title: "아이템 시장 검증 & 사업 모델·지원사업",
        goal: "목표: 대상 고객과 제공 가치를 명확히 하고 비용·자금 계획 근거를 세웁니다.",
        topics: ["아이템과 시장 검증", "사업 모델 설계 및 정부지원사업 매칭"],
      },
      {
        step: "STEP 02",
        tag: "문서 · 피칭",
        title: "문서 완성·첨삭 & 피칭 리허설",
        goal: "목표: 실행 일정이 일관된 사업계획서를 완성하고 실전 피칭을 점검합니다.",
        topics: ["사업계획서 문서 완성 및 1:1 첨삭", "IR 피칭과 리허설 최종 점검"],
      },
    ],
  },
  {
    slug: "small-business-master",
    title: "창업 실전 마스터 · 소상공인",
    trackId: "biz",
    badge: "소상공인 실전",
    summary: "판매 채널 방향 설정부터 행정·손익 구조, 자금·고객 확보, 매장 운영 점검까지 소상공인 실전에 맞췄습니다.",
    duration: "실전 마스터 과정",
    tools: ["판매 채널", "손익 구조", "고객 확보"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "채널 · 손익",
        title: "방향과 판매 채널 & 행정·손익 구조",
        goal: "목표: 타깃 고객과 비용·가격·자금 계획의 근거를 명확히 잡습니다.",
        topics: ["타깃 방향과 온·오프라인 판매 채널 설계", "창업 행정 및 손익 구조 계산"],
      },
      {
        step: "STEP 02",
        tag: "자금 · 운영",
        title: "자금·고객 확보 & 운영 실행 점검",
        goal: "목표: 바로 실행 가능한 자금 조달과 고객 유입 일정을 세팅합니다.",
        topics: ["소상공인 자금 활용과 초기 고객 확보", "실제 운영 및 후속 행동 실행 점검"],
      },
    ],
  },
  {
    slug: "freelancer-master",
    title: "프리랜서 실전 마스터 (1인 사업)",
    trackId: "biz",
    badge: "N잡 · 1인 사업",
    summary: "내 기술을 의뢰 가능한 서비스로 바꾸고, 가격·포트폴리오·일감·계약·소득/고객 관리까지 체계화합니다.",
    duration: "실전 마스터 과정",
    tools: ["서비스 기획", "단가·계약", "고객 관리"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "서비스 · 가격",
        title: "활동 방향·서비스 & 가격·포트폴리오",
        goal: "목표: 내 기술을 고객이 구매할 수 있는 명확한 서비스와 단가로 패키징합니다.",
        topics: ["활동 방향과 제공 서비스 정의", "가격 산정 근거 및 포트폴리오 구성"],
      },
      {
        step: "STEP 02",
        tag: "계약 · 관리",
        title: "일감·계약 & 소득·고객 관리",
        goal: "목표: 지속 가능한 1인 사업 운영 및 계약·세무 관리 흐름을 잡습니다.",
        topics: ["일감 수주와 계약·수정 범위 기준", "소득 정산과 장기 고객 관리"],
      },
    ],
  },
  {
    slug: "ai-blog-monetization",
    title: "AI 블로그 수익화",
    trackId: "biz",
    badge: "콘텐츠 수익",
    summary: "블로그 브랜딩·프로필 이미지부터 개인 말투를 살린 맞춤형 글 작성, 실제 게시물 발행까지 완성합니다.",
    duration: "단기 실전 과정",
    tools: ["ChatGPT", "Claude", "네이버 블로그"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "브랜딩 · 글쓰기",
        title: "블로그 브랜딩 & AI 맞춤형 원고 작성",
        goal: "목표: 내 말투와 콘셉트에 맞는 글쓰기·이미지 제작 공식을 익힙니다.",
        topics: ["블로그 콘셉트·프로필 이미지 브랜딩", "제목·본문·이미지 정확성과 개인 말투 유지 프롬프트"],
      },
      {
        step: "STEP 02",
        tag: "발행 · 수익화",
        title: "실제 게시물 발행 & 운영 점검",
        goal: "목표: 편집 상태와 노출 흐름을 점검하며 실제 수익화 게시물을 발행합니다.",
        topics: ["실제 게시물 편집 및 발행 실습", "노출 키워드·연결성 점검"],
      },
    ],
  },

  // 06. Cert & OA (4)
  {
    slug: "computer-basic-1-2",
    title: "컴퓨터기초 1·2 커리큘럼",
    trackId: "cert",
    badge: "왕초보 · 기초",
    summary: "컴퓨터가 막연히 어렵다는 불안감을 줄이고 파일 관리, 타자, 인터넷·블로그, 한글·워드 기초까지 익힙니다.",
    duration: "컴퓨터기초 1 · 2단계",
    tools: ["Windows", "한글/Word", "Chrome", "블로그"],
    syllabus: [
      {
        step: "PART 01",
        tag: "컴퓨터기초 1",
        title: "컴퓨터와 친해지기 & 파일·폴더 관리",
        goal: "목표: 바탕화면, 파일 복사·이동·압축, 타자 속도와 단축키 기본기를 익힙니다.",
        topics: [
          "바탕화면 구성 및 파일·폴더·USB 자료 관리, 압축하기/풀기",
          "윈도우 기본 앱 활용 및 한/영 타자 연습·기본 단축키",
        ],
      },
      {
        step: "PART 02",
        tag: "컴퓨터기초 2",
        title: "크롬 · 이메일 · 블로그 · 기초 문서",
        goal: "목표: 생활과 업무에서 바로 쓰는 인터넷 활용과 기초 오피스 문서를 작성합니다.",
        topics: [
          "크롬 브라우저, 이메일·웹하드 사용 및 블로그 사진 첨부·글 작성",
          "한글·워드 등 기초 오피스 프로그램 글자 입력·저장·불러오기",
        ],
      },
    ],
  },
  {
    slug: "practical-excel",
    title: "실무엑셀 커리큘럼",
    trackId: "cert",
    badge: "직장인 실무",
    summary: "엑셀 2021 기초·서식부터 실무 함수, 차트, 데이터 유효성, 부분합, 피벗 테이블, 매크로까지 압축했습니다.",
    duration: "실무 집중 과정",
    tools: ["Excel 2021", "피벗 테이블", "매크로"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "기초 · 서식",
        title: "엑셀 2021 기본 조작 & 조건부 서식",
        goal: "목표: 깔끔한 업무 보고서 양식을 만들고 인쇄·서식 규칙을 익힙니다.",
        topics: [
          "데이터 입력·변환, 워크시트 관리, 셀 서식 및 조건부 서식",
          "머리글/바닥글 인쇄 설정 및 상대주소·절대주소 이해",
        ],
      },
      {
        step: "STEP 02",
        tag: "함수 · 데이터 분석",
        title: "실무 함수 · 차트 · 피벗 테이블 · 매크로",
        goal: "목표: 데이터를 빠르게 요약·분석하고 반복 작업을 매크로로 줄입니다.",
        topics: [
          "실무 필수 함수, 차트 제작 및 데이터 유효성 검사",
          "정렬·부분합·자동/고급 필터, 피벗 테이블 응용, 목표값 찾기·매크로",
        ],
      },
    ],
  },
  {
    slug: "certificate-regular",
    title: "자격증학과 커리큘럼 (ITQ/MOS/컴활)",
    trackId: "cert",
    badge: "취업 스펙업",
    summary: "ITQ, MOS 365, 컴활 2급·1급까지 실기 과제와 모의고사 중심으로 단기 합격을 준비합니다.",
    duration: "자격증별 단기 완성",
    tools: ["PowerPoint", "Word", "Excel", "Access"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "ITQ · MOS 365",
        title: "파워포인트 · 워드 · 엑셀 기본 실기",
        goal: "목표: 슬라이드 마스터, 워드 스타일·수식, 엑셀 기본 함수·차트를 익힙니다.",
        topics: [
          "PowerPoint 슬라이드 마스터, 표지 디자인, 표·차트·애니메이션",
          "Word 스타일·수식 편집기·머리글·각주·문단 번호",
        ],
      },
      {
        step: "STEP 02",
        tag: "컴활 2급 · 1급",
        title: "고급 함수 · 피벗 테이블 & 실전 모의고사",
        goal: "목표: IF·VLOOKUP·고급필터·외부데이터와 실전 모의고사로 합격선을 넘깁니다.",
        topics: [
          "Excel 조건부 서식, 고급필터, IF·VLOOKUP·RANK·CHOOSE, 피벗 테이블",
          "3과목 통합 최종 모의고사 및 실전 테스트",
        ],
      },
    ],
  },
  {
    slug: "accounting-tax",
    title: "회계/세무/ERP 커리큘럼",
    trackId: "cert",
    badge: "회계 · 인사 취업",
    summary: "ERP 인사/회계 실무부터 전산회계 1급, 전산세무 2급 기출문제 풀이까지 경리·총무 사무 취업을 준비합니다.",
    duration: "정규 자격·실무 과정",
    tools: ["ERP 인사/회계", "KcLep", "전산회계·세무"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "ERP 인사/회계",
        title: "재무제표 기초 & ERP 인사·급여·연말정산",
        goal: "목표: 더존/ERP 기초정보관리, 급여·근태·연말정산 실기 프로세스를 익힙니다.",
        topics: [
          "회계 기초이론·재무제표 및 기초정보관리·장부조회 실기",
          "ERP 인사·급여·일용직·연말정산 실무 및 기출문제 풀이",
        ],
      },
      {
        step: "STEP 02",
        tag: "전산회계 1급 · 세무 2급",
        title: "회계 전표·결산 & 세무 처리 실전",
        goal: "목표: 계정과목·일반분개·감가상각·결산수정분개와 세무 실기를 마스터합니다.",
        topics: [
          "계정과목, 회계순환과정, 일반분개 및 당좌·재고·투자·유형자산",
          "부채·자본·수익·비용 및 결산수정분개·세무 처리 실전",
        ],
      },
    ],
  },
];

const fullSyllabi = fullSyllabiData as Record<
  string,
  { totalHours: number; modules: SyllabusModule[] }
>;

export const COURSES: CourseItem[] = SEEDS.map((seed) => {
  const fetched = fullSyllabi[seed.slug];
  const hasFull = fetched && fetched.modules && fetched.modules.length > 0;
  const syllabus = hasFull ? fetched.modules : seed.syllabus;
  const totalHours = hasFull ? fetched.totalHours : seed.syllabus.length * 3;

  return {
    ...seed,
    duration: hasFull
      ? `총 ${syllabus.length}단계 (STEP 01~${String(syllabus.length).padStart(2, "0")})`
      : seed.duration,
    totalHours,
    syllabus,
    trackLabel: TRACK_LABELS[seed.trackId],
    image: TRACK_IMAGES[seed.trackId],
    targetAudience: [
      `${seed.title}을 기초부터 체계적으로 배우고 싶은 비전공자·입문자`,
      "혼자 독학하다가 실무 적용이나 결과물 마감이 막힌 분",
      "청주 지점에서 1:1 진로·시간표·국비지원 안내를 함께 받고 싶은 분",
    ],
    outcomes: [
      {
        title: "실무 중심 핵심 결과물",
        desc: `${seed.tools.slice(0, 2).join(", ")} 기반의 완성도 높은 실습 포트폴리오를 직접 제작합니다.`,
        image: TRACK_IMAGES[seed.trackId],
      },
      {
        title: "1:1 멘토링 & 피드백",
        desc: "진도만 나가는 수업이 아니라 목표(취업/자격증/실무)에 맞춰 방향을 함께 잡습니다.",
        image: "/images/hero-studio.jpg",
      },
      {
        title: "수료 후 바로 쓰는 역량",
        desc: "현업에서 통하는 파일 정리, 단축키, 제작 노하우까지 함께 가져갑니다.",
        image: "/images/result-ui-ai.jpg",
      },
    ],
  };
});

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function getCoursesByTrack(trackId: TrackId): CourseItem[] {
  return COURSES.filter((c) => c.trackId === trackId);
}
