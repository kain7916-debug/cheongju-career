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
      "포토샵·일러스트, DTP 시각편집, 피그마 AI 랜딩페이지, 웹1·2·3, UX/UI, 아트웍·웹툰.",
    pills: ["포토·일러", "DTP", "피그마", "UX/UI", "웹툰"],
  },
  {
    id: "arch",
    num: "04 · ARCH · MECH · SEMICONDUCTOR",
    title: "건축 · 인테리어 · 기계 · 반도체",
    selectLabel: "건축 · 기계 · 반도체",
    description:
      "인테리어 정규, Revit BIM, 기계·제품 설계, 반도체 엔지니어 프로젝트 실무.",
    pills: ["인테리어", "Revit", "기계설계", "반도체"],
  },
  {
    id: "biz",
    num: "05 · STARTUP & FREELANCER",
    title: "창업 · 프리랜서 · 소상공인 · 수익화",
    selectLabel: "창업 · 프리랜서 · 소상공인",
    description:
      "1인 창업 마스터, 소상공인 실전 마케팅, 프리랜서 마스터, AI 블로그 수익화 과정.",
    pills: ["창업 마스터", "소상공인", "프리랜서", "블로그 수익화"],
  },
  {
    id: "cert",
    num: "06 · OA & CERTIFICATION",
    title: "자격증 · 실무 엑셀 · 세무회계",
    selectLabel: "자격증 · OA · 회계",
    description:
      "컴퓨터활용능력 1·2급, 실무 엑셀, 자격증 정규반, 전산세무·회계 단기 완성.",
    pills: ["컴활 1·2급", "실무 엑셀", "전산세무회계"],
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

const SEEDS: CourseSeed[] = [
  // 01. AI (10)
  { slug: "ai-basic", title: "AI 기초 마스터", trackId: "ai", badge: "입문 · 비전공 OK", summary: "생성형 AI의 원리부터 ChatGPT·클로드 실무 활용법까지 처음 시작하는 분을 위한 입문 과정입니다.", duration: "4주 완성", tools: ["ChatGPT", "Claude", "Gamma", "Canva"] },
  { slug: "ai-agent", title: "AI 에이전트 실무", trackId: "ai", badge: "업무 자동화", summary: "반복 업무를 대신 처리하는 나만의 AI 에이전트 워크플로우를 설계하고 구축합니다.", duration: "4주 완성", tools: ["Claude", "GPTs", "Make", "Notion"] },
  { slug: "claude-vibe-coding-counseling", title: "클로드 AI 바이브코딩 (집중반)", trackId: "ai", badge: "단기 프로젝트", summary: "코딩 경험이 없어도 클로드 AI와 함께 실제 동작하는 웹 페이지를 빠르게 구현합니다.", duration: "4주 완성", tools: ["Claude Code", "VSCode", "React", "Netlify"] },
  { slug: "claude-vibe-coding", title: "클로드 AI 활용 실전 바이브코딩", trackId: "ai", badge: "4주 실전", summary: "환경구축과 React 포트폴리오부터 Supabase DB 연동, 모바일 SNS 구현, Netlify 실제 배포까지 완성합니다.", duration: "4주 완성 (4 Topics)", tools: ["Claude Code", "VSCode", "React", "Supabase", "Netlify"] },
  { slug: "notion-ai-automation", title: "노션 AI 업무 자동화", trackId: "ai", badge: "직장인 추천", summary: "노션 데이터베이스와 AI 기능을 결합해 일정·프로젝트·문서 관리를 자동화합니다.", duration: "4주 완성", tools: ["Notion", "Notion AI", "ChatGPT"] },
  { slug: "canva-ai-sns", title: "캔바 AI SNS 콘텐츠 제작", trackId: "ai", badge: "SNS · 마케팅", summary: "디자인 툴이 낯선 분도 캔바와 AI로 카드뉴스·배너·숏폼 썸네일을 빠르게 제작합니다.", duration: "4주 완성", tools: ["Canva", "ChatGPT", "Midjourney"] },
  { slug: "ai-marketing-design", title: "AI 마케팅 디자인 실무", trackId: "ai", badge: "실무 특화", summary: "상세페이지·광고 소재 기획부터 AI 이미지 생성·카피라이팅까지 한 번에 연결합니다.", duration: "4~6주 완성", tools: ["Midjourney", "Photoshop", "ChatGPT"] },
  { slug: "ai-branding-design", title: "AI 브랜딩 디자인 실무", trackId: "ai", badge: "포트폴리오", summary: "로고·컬러 시스템·브랜드 무드보드를 AI와 디자인 툴로 체계적으로 완성합니다.", duration: "4~6주 완성", tools: ["Midjourney", "Illustrator", "Figma"] },
  { slug: "comfyui-ai-artwork", title: "ComfyUI AI 아트워크", trackId: "ai", badge: "노드 기반 생성", summary: "ComfyUI 노드 워크플로우를 이해하고 원하는 화풍과 일관된 캐릭터·아트워크를 제어합니다.", duration: "4주 완성", tools: ["ComfyUI", "Stable Diffusion", "Photoshop"] },
  { slug: "aice-associate", title: "AICE Associate 자격증 대비", trackId: "ai", badge: "국가공인 자격", summary: "KT AICE Associate 시험에 맞춘 데이터 분석·머신러닝·파이썬 핵심 유형을 집중 공략합니다.", duration: "4~6주 완성", tools: ["Python", "Pandas", "Scikit-learn"] },

  // 02. Video (7)
  { slug: "premiere-ae", title: "프리미어 & 애프터이펙트 정규", trackId: "video", badge: "영상 핵심", summary: "컷편집·자막·사운드부터 모션그래픽·합성까지 영상 제작의 표준 파이프라인을 익힙니다.", duration: "2~3개월", tools: ["Premiere Pro", "After Effects"] },
  { slug: "c4d-3months", title: "시네마4D (C4D) 3개월 과정", trackId: "video", badge: "3D 모션", summary: "모델링·재질·라이팅·모그라프 애니메이션까지 방송/광고급 3D 모션그래픽을 제작합니다.", duration: "3개월 완성", tools: ["Cinema 4D", "Octane", "After Effects"] },
  { slug: "ai-motion-graphics", title: "AI 모션그래픽 실무", trackId: "video", badge: "최신 트렌드", summary: "생성형 AI 영상 툴과 애프터이펙트를 결합해 감각적인 모션 아트워크를 제작합니다.", duration: "4~6주 완성", tools: ["After Effects", "Runway", "Midjourney"] },
  { slug: "ai-youtube-master", title: "AI 유튜브 마스터 과정", trackId: "video", badge: "채널 운영", summary: "채널 기획·대본 작성·AI 보이스·편집·썸네일까지 유튜브 운영 전 과정을 다룹니다.", duration: "4~6주 완성", tools: ["Premiere Pro", "ChatGPT", "Photoshop"] },
  { slug: "ai-youtube-allinone", title: "AI 유튜브 숏폼·롱폼 올인원", trackId: "video", badge: "숏폼 + 롱폼", summary: "알고리즘에 맞는 숏폼 후킹 편집과 롱폼 스토리텔링 편집을 한 번에 마스터합니다.", duration: "4~6주 완성", tools: ["Premiere Pro", "CapCut", "AI Tools"] },
  { slug: "kmong-ai-video", title: "크몽 AI 영상 프리랜서", trackId: "video", badge: "부업 · 수익화", summary: "외주 플랫폼에서 바로 수주할 수 있는 AI 영상 제작 포트폴리오와 견적/납품 노하우를 배웁니다.", duration: "4주 완성", tools: ["Premiere Pro", "AI Video", "After Effects"] },
  { slug: "cg-maya", title: "CG / 마야(Maya) 정규 과정", trackId: "video", badge: "취업 포트폴리오", summary: "Maya 3D 모델링·리깅·애니메이션·VFX 합성까지 게임/영화/영상 업계 취업을 준비합니다.", duration: "4~6개월", tools: ["Maya", "ZBrush", "Substance", "Nuke"] },

  // 03. Design & Web (9)
  { slug: "photoshop-illustrator-mix", title: "포토샵 · 일러스트 믹스 과정", trackId: "design", badge: "디자인 필수", summary: "그래픽 디자인의 양대 툴인 포토샵과 일러스트레이터 핵심 기능을 실무 예제로 한 번에 익힙니다.", duration: "1~2개월", tools: ["Photoshop", "Illustrator"] },
  { slug: "dtp-basic", title: "시각편집 디자인 (DTP 기초)", trackId: "design", badge: "편집 기초", summary: "타이포그래피, 그리드, 인디자인 레이아웃 기초를 익혀 인쇄·출판 디자인의 기본기를 다집니다.", duration: "1~2개월", tools: ["InDesign", "Illustrator", "Photoshop"] },
  { slug: "dtp-advanced", title: "시각편집 디자인 (DTP 심화)", trackId: "design", badge: "포트폴리오", summary: "브로슈어·패키지·매거진 등 실무 수준의 편집 디자인 포트폴리오를 완성합니다.", duration: "2~3개월", tools: ["InDesign", "Illustrator", "Photoshop"] },
  { slug: "web-123", title: "웹 디자인 1·2·3 정규", trackId: "design", badge: "웹퍼블리싱", summary: "HTML/CSS 기초부터 반응형 웹 구현, 자바스크립트 인터랙션까지 단계별로 완성합니다.", duration: "3~4개월", tools: ["HTML/CSS", "JavaScript", "VSCode"] },
  { slug: "uxui-design", title: "UX/UI 디자인 정규", trackId: "design", badge: "IT 취업", summary: "사용자 리서치, 와이어프레임, 디자인 시스템 구축 및 앱/웹 UX/UI 포트폴리오를 제작합니다.", duration: "3~4개월", tools: ["Figma", "Photoshop", "Illustrator"] },
  { slug: "figma-ai-landingpage", title: "피그마 AI 랜딩페이지 실무", trackId: "design", badge: "실전 랜딩", summary: "피그마 오토레이아웃과 AI 도구를 활용해 전환율 높은 랜딩페이지를 빠르게 기획·디자인합니다.", duration: "4주 완성", tools: ["Figma", "ChatGPT", "Midjourney"] },
  { slug: "artwork-12days-a", title: "아트웍 12일 완성 (드림 트랙)", trackId: "design", badge: "단기 드로잉", summary: "디지털 드로잉 기초 인체·색채·명암을 12일 집중 커리큘럼으로 빠르게 정리합니다.", duration: "12일 완성", tools: ["Clip Studio", "Photoshop"] },
  { slug: "artwork-12days-b", title: "아트웍 12일 완성 (컨셉 트랙)", trackId: "design", badge: "단기 컨셉", summary: "캐릭터·배경 컨셉 스케치와 디지털 채색 기법을 단기간에 끌어올립니다.", duration: "12일 완성", tools: ["Clip Studio", "Photoshop"] },
  { slug: "webtoon", title: "웹툰 제작 정규 과정", trackId: "design", badge: "웹툰 데뷔", summary: "스토리 콘티·작화·배경 스케치업 활용·채색까지 웹툰 1화 완성 및 연재 포트폴리오를 제작합니다.", duration: "3~6개월", tools: ["Clip Studio", "SketchUp", "Photoshop"] },

  // 04. Arch, Mech, Semiconductor (4)
  { slug: "interior-design", title: "인테리어 디자인 정규", trackId: "arch", badge: "취업 · 자격증", summary: "AutoCAD 평면도·입면도부터 스케치업·엔스케이프 3D 투시도 및 실내건축 자격증까지 연결합니다.", duration: "3~5개월", tools: ["AutoCAD", "SketchUp", "Enscape", "Photoshop"] },
  { slug: "revit-bim", title: "레빗 (Revit) BIM 과정", trackId: "arch", badge: "BIM 실무", summary: "건축 3D 정보 모델링(BIM) 표준 툴인 Revit으로 도면·물량 산출·협업 모델링을 익힙니다.", duration: "2개월 완성", tools: ["Revit", "AutoCAD"] },
  { slug: "mechanical-design", title: "기계 · 제품 설계 과정", trackId: "arch", badge: "기계 설계", summary: "2D CAD 도면 해독 및 3D 모델링(인벤터/솔리드웍스/라이노 등) 기반 기계·제품 설계 실무를 다룹니다.", duration: "2~4개월", tools: ["AutoCAD", "3D CAD", "Rhino"] },
  { slug: "semiconductor-engineer", title: "반도체 엔지니어 프로젝트", trackId: "arch", badge: "충북 · 청주 취업", summary: "반도체 공정·설계 기초와 실무 프로젝트를 통해 지역 반도체 기업 취업을 체계적으로 준비합니다.", duration: "프로젝트 과정", tools: ["공정 실무", "데이터 분석", "프로젝트"] },

  // 05. Biz & Freelancer (4)
  { slug: "startup-master", title: "창업 마스터 과정", trackId: "biz", badge: "1인 창업", summary: "아이템 기획부터 브랜드 구축, 랜딩페이지 제작, AI 마케팅 자동화까지 초기 창업 실무를 다룹니다.", duration: "4~6주 완성", tools: ["Figma", "Canva", "AI Tools"] },
  { slug: "small-business-master", title: "소상공인 마스터 과정", trackId: "biz", badge: "매출 직결", summary: "네이버 플레이스·블로그·인스타 릴스·홍보물 제작을 직접 해결할 수 있는 소상공인 맞춤 과정입니다.", duration: "4주 완성", tools: ["Canva", "CapCut", "ChatGPT"] },
  { slug: "freelancer-master", title: "프리랜서 마스터 과정", trackId: "biz", badge: "N잡 · 외주", summary: "디자인·영상·웹 실무 스킬을 상품화하고 크몽·숨고 등에서 첫 수익을 내는 구조를 설계합니다.", duration: "4~6주 완성", tools: ["Portfolio", "AI Workflow", "Marketing"] },
  { slug: "ai-blog-monetization", title: "AI 블로그 수익화 과정", trackId: "biz", badge: "콘텐츠 수익", summary: "검색 상위 노출 키워드 선정과 AI 글쓰기·이미지 제작을 결합해 수익형 블로그를 운영합니다.", duration: "4주 완성", tools: ["ChatGPT", "Claude", "SEO"] },

  // 06. Cert & OA (4)
  { slug: "computer-basic-1-2", title: "컴퓨터활용능력 1·2급", trackId: "cert", badge: "취업 필수", summary: "필기 핵심 이론과 엑셀·액세스 실기 기출 유형을 반복 학습해 단기 합격을 목표로 합니다.", duration: "1~2개월", tools: ["Excel", "Access"] },
  { slug: "practical-excel", title: "실무 엑셀 집중 과정", trackId: "cert", badge: "직장인 실무", summary: "피벗테이블, VLOOKUP/XLOOKUP, 보고서 자동화 등 회사에서 바로 쓰는 엑셀 실무만 압축했습니다.", duration: "4주 완성", tools: ["Excel", "AI 수식 활용"] },
  { slug: "certificate-regular", title: "디자인·IT 자격증 정규", trackId: "cert", badge: "단기 취득", summary: "GTQ, 웹디자인기능사, 컴퓨터그래픽스운용기능사 등 목표 자격증에 맞춰 1:1 실기 대비를 진행합니다.", duration: "1~2개월", tools: ["Photoshop", "Illustrator", "HTML/CSS"] },
  { slug: "accounting-tax", title: "전산세무 · 회계 과정", trackId: "cert", badge: "회계 취업", summary: "회계원리 기초부터 KcLep·더존 프로그램을 활용한 전산회계 1급·전산세무 2급 자격을 취득합니다.", duration: "2~3개월", tools: ["KcLep", "더존 iCUBE"] },
];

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

function buildDefaultSyllabus(seed: CourseSeed): SyllabusModule[] {
  return [
    {
      step: "STEP 01",
      tag: "기초 다지기",
      title: `${seed.tools[0] || "핵심 툴"} 환경 설정 및 기본기`,
      goal: `목표: ${seed.title}에 필요한 작업 환경과 기초 원리를 비전공자 눈높이로 익힙니다.`,
      topics: [
        "프로그램 설치 및 작업 효율을 높이는 초기 세팅",
        "실무에서 가장 많이 쓰는 핵심 기능·단축키 익히기",
        "기초 예제를 통한 기능별 원리 이해",
      ],
    },
    {
      step: "STEP 02",
      tag: "실무 응용",
      title: "실전 예제 제작 및 워크플로우",
      goal: "목표: 배운 기능을 조합해 실제 업무/프로젝트 수준의 결과물을 제작합니다.",
      topics: [
        `${seed.tools.slice(0, 2).join(" · ")} 연계 실무 제작 실습`,
        "자주 발생하는 오류 해결 및 피드백 교정",
        "작업 속도를 높이는 실무 템플릿 활용법",
      ],
    },
    {
      step: "STEP 03",
      tag: "포트폴리오 · 완성",
      title: "개인 결과물 완성 및 활용 전략",
      goal: "목표: 취업·이직·수익화에 바로 쓸 수 있는 최종 결과물을 마감합니다.",
      topics: [
        "개인 목표(취업/자격증/실무) 맞춤 최종 프로젝트 제작",
        "전담 멘토·강사 1:1 피드백 및 디테일 보완",
        "수료 후 활용 로드맵 및 다음 단계 연계 안내",
      ],
    },
  ];
}

export const COURSES: CourseItem[] = SEEDS.map((seed) => {
  const isVibe = seed.slug === "claude-vibe-coding";
  return {
    ...seed,
    trackLabel: TRACK_LABELS[seed.trackId],
    image: TRACK_IMAGES[seed.trackId],
    targetAudience: [
      `${seed.title}을 기초부터 체계적으로 배우고 싶은 비전공자·입문자`,
      "혼자 독학하다가 실무 적용이나 결과물 마감이 막힌 분",
      "청주 지점에서 1:1 진로·시간표·국비지원 안내를 함께 받고 싶은 분",
    ],
    syllabus: isVibe ? VIBE_CODING_SYLLABUS : buildDefaultSyllabus(seed),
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
