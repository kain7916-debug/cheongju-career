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
      "프리미어 프로, 애프터 이펙트, 시네마4D(C4D), AI 유튜브, 크몽 영상 프리랜서, CG/마야.",
    pills: ["Premiere Pro", "After Effects", "Cinema 4D", "AI 유튜브", "CG/Maya"],
  },
  {
    id: "design",
    num: "03 · DESIGN · WEB · ARTWORK",
    title: "디자인 · 웹 · UI/UX · 웹툰",
    selectLabel: "디자인 · 웹 · UI/UX",
    description:
      "포토샵, 일러스트, 포토웍스, 디일러, 시각·편집 디자인, 피그마, 웹1·2·3, UX/UI, 드로잉·웹툰.",
    pills: ["포토샵", "일러스트", "피그마", "UX/UI", "웹툰"],
  },
  {
    id: "arch",
    num: "04 · ARCH · MECH · SEMICONDUCTOR",
    title: "건축 · 인테리어 · 기계 · 반도체",
    selectLabel: "건축 · 기계 · 반도체",
    description:
      "오토캐드, 인테리어 3D, 실내건축 자격증, Revit BIM, 기계제도 CAD, 인벤터, 반도체 엔지니어.",
    pills: ["AutoCAD", "인테리어 3D", "Revit", "인벤터", "반도체"],
  },
  {
    id: "biz",
    num: "05 · STARTUP & FREELANCER",
    title: "창업 · 프리랜서 · 소상공인 · 수익화",
    selectLabel: "창업 · 프리랜서 · 소상공인",
    description:
      "창업 마스터(스타트업/소상공인), 프리랜서 실전 마스터, AI 블로그 수익화 과정.",
    pills: ["창업 마스터", "소상공인", "프리랜서", "블로그 수익화"],
  },
  {
    id: "cert",
    num: "06 · OA & CERTIFICATION",
    title: "자격증 · 실무 엑셀 · 세무회계",
    selectLabel: "자격증 · OA · 회계",
    description:
      "컴퓨터기초, 실무엑셀, ITQ, MOS 365, 컴활 1·2급, ERP 인사·회계, 전산회계 1급, 전산세무 2급.",
    pills: ["컴활 1·2급", "ITQ · MOS", "전산회계·세무", "ERP"],
  },
];

type CourseSeed = {
  slug: string;
  title: string;
  trackId: TrackId;
  badge: string;
  summary: string;
  tools: string[];
  syllabus?: SyllabusModule[];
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
  ai: "/images/works/edu_eduAi.jpg",
  video: "/images/works/edu_eduCg.jpg",
  design: "/images/works/portfolio002.jpg",
  arch: "/images/works/portfolio007.jpg",
  biz: "/images/works/edu_aimaster.jpg",
  cert: "/images/works/edu_eduCertificate.jpg",
};

const SEEDS: CourseSeed[] = [
  // 01. AI (10)
  {
    slug: "ai-basic",
    title: "AI 기초",
    trackId: "ai",
    badge: "입문 · 비전공 OK",
    summary: "프롬프트 설계부터 업무 문서·엑셀·구글 워크스페이스 활용, AI 콘텐츠 제작까지 처음 시작하는 분을 위한 입문 과목입니다.",
    tools: ["ChatGPT", "Gemini", "Google Workspace", "Canva"],
  },
  {
    slug: "ai-agent",
    title: "AI에이전트 실무",
    trackId: "ai",
    badge: "업무 자동화",
    summary: "코드보다 먼저 우리 업무를 설명하고, Claude Code와 표준 산출물 8종으로 통합 업무 도구를 구축합니다.",
    tools: ["Claude Web", "Claude Code", "GitHub", "CSV/DB"],
  },
  {
    slug: "claude-vibe-coding",
    title: "클로드AI 활용 실전 바이브코딩",
    trackId: "ai",
    badge: "웹 서비스 제작",
    summary: "아이디어를 작동하는 웹으로! 환경구축과 React 포트폴리오부터 Supabase DB 연동, SNS 구현, Netlify 배포까지 완성합니다.",
    tools: ["Claude Code", "VSCode", "React", "Supabase", "Netlify"],
  },
  {
    slug: "claude-vibe-coding-counseling",
    title: "클로드AI 바이브코딩 실전 프로젝트",
    trackId: "ai",
    badge: "집중 프로젝트",
    summary: "네 단계 스텝으로 환경구축부터 React 포트폴리오, Supabase 연동, 실제 배포까지 완성합니다.",
    tools: ["Claude Code", "VSCode", "React", "Supabase", "Netlify"],
  },
  {
    slug: "notion-ai-automation",
    title: "Notion AI 업무 자동화",
    trackId: "ai",
    badge: "직장인 추천",
    summary: "업무 공간을 만들고 Notion AI와 Make 자동화 흐름을 연결해 반복 업무를 줄입니다.",
    tools: ["Notion", "Notion AI", "Make"],
  },
  {
    slug: "canva-ai-sns",
    title: "Canva AI SNS콘텐츠 제작",
    trackId: "ai",
    badge: "SNS · 마케팅",
    summary: "브랜드 로고부터 카드뉴스, 피드, 스토리, 릴스 영상까지 한 번에 제작하는 실무 과목입니다.",
    tools: ["Canva", "Canva AI", "Reels/Shorts"],
  },
  {
    slug: "ai-marketing-design",
    title: "AI 마케팅 디자인",
    trackId: "ai",
    badge: "실무 특화",
    summary: "AI 광고 기획부터 SNS 광고·카드뉴스·상세페이지와 디자인 포트폴리오까지 완성합니다.",
    tools: ["Midjourney", "Photoshop", "ChatGPT"],
  },
  {
    slug: "ai-branding-design",
    title: "AI 브랜딩 디자인",
    trackId: "ai",
    badge: "키비주얼 · 제안서",
    summary: "콘셉트 보드와 무드보드부터 키비주얼, 카드뉴스, Gamma·Canva 최종 제안서 발표까지 완성합니다.",
    tools: ["ChatGPT", "Midjourney Alpha", "Runway", "Photoshop", "Gamma"],
  },
  {
    slug: "comfyui-ai-artwork",
    title: "ComfyUI AI아트웍",
    trackId: "ai",
    badge: "노드 기반 제어",
    summary: "RunDiffusion 클라우드와 ComfyUI 노드 워크플로우를 통해 포즈·얼굴·스타일을 정밀 제어합니다.",
    tools: ["ComfyUI", "RunDiffusion", "ControlNet", "IP-Adapter"],
  },
  {
    slug: "aice-associate",
    title: "AICE Associate",
    trackId: "ai",
    badge: "실무 · 자격 대비",
    summary: "Python 데이터 분석·EDA·ML/DL 모델링 및 AICE Associate 실전 시험에 대비합니다.",
    tools: ["Python", "Pandas", "Scikit-learn", "TensorFlow"],
  },

  // 02. Video (8)
  {
    slug: "premiere-pro",
    title: "프리미어 프로",
    trackId: "video",
    badge: "영상 편집 핵심",
    summary: "시퀀스 셋팅과 빠른 단축키 컷편집, 예능자막, Track Matte 합성, 컬러 그레이딩까지 완성합니다.",
    tools: ["Premiere Pro"],
  },
  {
    slug: "after-effects",
    title: "애프터 이펙트",
    trackId: "video",
    badge: "모션그래픽",
    summary: "트랜스폼·키프레임 애니메이션부터 심화 모션 연출과 Morphing 합성 기법까지 다룹니다.",
    tools: ["After Effects"],
  },
  {
    slug: "c4d",
    title: "시네마4D (C4D)",
    trackId: "video",
    badge: "3D 모션",
    summary: "C4D 인터페이스부터 Mograph 원리, Octane PBR 렌더링, 3D 모션 포트폴리오까지 완성합니다.",
    tools: ["Cinema 4D", "Octane Render", "After Effects"],
  },
  {
    slug: "ai-motion-graphics",
    title: "AI모션그래픽 실무",
    trackId: "video",
    badge: "최신 AI 영상",
    summary: "After Effects·Premiere·C4D와 Runway Gen-4·Sora를 결합해 하이브리드 모션그래픽 광고를 제작합니다.",
    tools: ["After Effects", "Premiere Pro", "Runway Gen-4", "Cinema 4D"],
  },
  {
    slug: "ai-youtube-master",
    title: "AI 유튜브 마스터",
    trackId: "video",
    badge: "채널 · 음원 · 영상",
    summary: "Suno 채널 음악, Adobe Firefly 모션, 채널 브랜딩까지 뮤직비디오 본편과 쇼츠를 완성합니다.",
    tools: ["Suno", "Adobe Firefly", "Premiere Pro"],
  },
  {
    slug: "ai-youtube-allinone",
    title: "AI 유튜브 숏폼·롱폼 올인원",
    trackId: "video",
    badge: "숏폼 + 롱폼",
    summary: "ChatGPT·CapCut·Vrew로 숏폼 광고부터 롱폼 브이로그, 썸네일·업로드까지 올인원으로 제작합니다.",
    tools: ["ChatGPT", "CapCut", "Vrew", "AI Avatar"],
  },
  {
    slug: "kmong-ai-video",
    title: "크몽 AI 영상 프리랜서",
    trackId: "video",
    badge: "수익화 · 외주",
    summary: "광고 영상 제작부터 크몽 서비스 상세페이지, 견적 구조까지 외주 실전을 완성합니다.",
    tools: ["Premiere Pro", "AI Video", "상세페이지"],
  },
  {
    slug: "cg-maya",
    title: "CG · 마야(Maya)",
    trackId: "video",
    badge: "3D · VFX 포트폴리오",
    summary: "3D Workflow 기초부터 Modeling, Rendering, Rigging & Animation, VFX 포트폴리오까지 이수합니다.",
    tools: ["Maya", "Rendering", "Rigging", "VFX"],
  },

  // 03. Design & Web (13)
  {
    slug: "photoshop-basic",
    title: "포토샵 (기초)",
    trackId: "design",
    badge: "디자인 입문",
    summary: "인터페이스, 레이어, 선택 도구, 브러시·펜툴, 마스크, 보정, 합성까지 포토샵 기본기를 탄탄히 다집니다.",
    tools: ["Photoshop"],
  },
  {
    slug: "photoworks",
    title: "포토웍스 (포토샵 심화)",
    trackId: "design",
    badge: "심화 합성 · 보정",
    summary: "이중 노출, 아이소메트릭, 질감 추출, 실무 합성 및 아트워크 예제로 포토샵 활용도를 끌어올립니다.",
    tools: ["Photoshop"],
  },
  {
    slug: "illustrator-basic",
    title: "일러스트 (기초)",
    trackId: "design",
    badge: "벡터 그래픽",
    summary: "펜툴·패스파인더·도형·타이포그래피 등 벡터 그래픽의 핵심 원리와 로고·캐릭터 기초를 익힙니다.",
    tools: ["Illustrator"],
  },
  {
    slug: "di-illust",
    title: "디일러 (일러스트 심화)",
    trackId: "design",
    badge: "심화 일러스트",
    summary: "입체 그래픽, 심화 패스 연출, 그래픽 디자인 실전 예제를 통해 완성도 높은 벡터 아트워크를 만듭니다.",
    tools: ["Illustrator"],
  },
  {
    slug: "photoshop-illustrator-mix",
    title: "포토믹스 · 일러믹스",
    trackId: "design",
    badge: "압축 마스터",
    summary: "포토샵 합성·보정과 일러스트레이터 벡터 그래픽의 핵심만 압축해 빠르게 익히는 통합 과목입니다.",
    tools: ["Photoshop", "Illustrator"],
  },
  {
    slug: "editorial-design",
    title: "시각·편집 디자인 (DTP 심화)",
    trackId: "design",
    badge: "인포그래픽 · 편집",
    summary: "인포그래픽, 어드밴스 디자인, 브랜딩, 리플렛·편집 디자인 시안까지 취업 포트폴리오를 완성합니다.",
    tools: ["InDesign", "Illustrator", "Photoshop"],
  },
  {
    slug: "web-123",
    title: "웹 1·2·3 (웹퍼블리싱)",
    trackId: "design",
    badge: "웹 표준 · 반응형",
    summary: "웹 아키텍처와 HTML/CSS 레이아웃부터 반응형 웹과 인터랙션 구현까지 단계별로 익힙니다.",
    tools: ["HTML/CSS", "JavaScript", "VSCode"],
    syllabus: [
      {
        step: "STEP 01",
        tag: "웹 1 · 웹 표준",
        title: "웹 아키텍처 & HTML/CSS 기초 구조",
        goal: "목표: 웹 표준 시멘틱 마크업과 기본 레이아웃 구조를 익힙니다.",
        topics: ["웹 아키텍처와 UI 구조 이해", "HTML5 시멘틱 태그 및 CSS 선택자·박스모델"],
      },
      {
        step: "STEP 02",
        tag: "웹 2 · 레이아웃",
        title: "Flexbox · Grid 및 실전 웹 페이지 제작",
        goal: "목표: 다양한 화면 비율에 대응하는 레이아웃과 스타일링을 구현합니다.",
        topics: ["Flexbox·Grid 배치 및 포지셔닝", "서브페이지 및 컴포넌트 스타일링"],
      },
      {
        step: "STEP 03",
        tag: "웹 3 · 인터랙션",
        title: "반응형 웹 & 자바스크립트 인터랙션",
        goal: "목표: 모바일 반응형 미디어쿼리와 동적 UI 동작을 완성합니다.",
        topics: ["미디어쿼리 기반 모바일 반응형 구현", "자바스크립트 이벤트·모달·슬라이드 실습"],
      },
    ],
  },
  {
    slug: "uxui-design",
    title: "UX/UI 디자인",
    trackId: "design",
    badge: "IT 서비스 취업",
    summary: "사용자 중심 디자인 개념부터 UX 프로젝트 기획, UI 화면 설계, 최종 산출물까지 완성합니다.",
    tools: ["Figma", "Photoshop", "Illustrator"],
  },
  {
    slug: "figma-ai-landingpage",
    title: "FigmaAI 랜딩페이지 디자인",
    trackId: "design",
    badge: "실전 랜딩",
    summary: "브랜드 기획부터 브랜드 가이드, 와이어프레임, 홈페이지 및 서브페이지까지 FigmaAI로 제작합니다.",
    tools: ["Figma", "Figma AI", "Auto Layout"],
  },
  {
    slug: "artwork-12days-a",
    title: "드로잉 아트웍 (인체·해부학)",
    trackId: "design",
    badge: "기초 · 해부학",
    summary: "기본 도형 소묘와 빛의 개념부터 전신 비율, 손·팔·발·다리 해부학, 데포르메 컬러링까지 배웁니다.",
    tools: ["Clip Studio", "Photoshop"],
  },
  {
    slug: "artwork-12days-b",
    title: "드로잉 아트웍 (캐릭터·창작)",
    trackId: "design",
    badge: "캐릭터 · 원화",
    summary: "SD 캐릭터와 8등신 인체 삼면도, 콘트라포스토, 얼굴 각도별 비율, 나만의 캐릭터 창작까지 다룹니다.",
    tools: ["Photoshop", "Clip Studio"],
  },
  {
    slug: "webtoon",
    title: "웹툰 제작",
    trackId: "design",
    badge: "웹툰 데뷔",
    summary: "클립스튜디오 기초와 캐릭터 전신·동세·시트부터 퍼스자 배경, 스케치업 배경 활용까지 배웁니다.",
    tools: ["Clip Studio", "SketchUp", "Photoshop"],
  },

  // 04. Arch, Mech, Semiconductor (7)
  {
    slug: "autocad-arch",
    title: "오토캐드 (건축·인테리어)",
    trackId: "arch",
    badge: "도면 설계 기본",
    summary: "좌표계·보조도구·편집 명령어를 숙달해 건축 및 인테리어 실무 평면도를 직접 작도합니다.",
    tools: ["AutoCAD"],
  },
  {
    slug: "interior-3d",
    title: "인테리어 3D (스케치업 · V-ray)",
    trackId: "arch",
    badge: "3D 투시도",
    summary: "SketchUp 공간 모델링과 V-ray 재질(Material)·라이팅을 통해 실사급 3D 투시도를 제작합니다.",
    tools: ["SketchUp", "V-ray"],
  },
  {
    slug: "interior-cert",
    title: "실내건축 자격증 (2D도면 · 투시도)",
    trackId: "arch",
    badge: "자격증 실기",
    summary: "실내건축기사·산업기사·기능사 실기 시험에 맞춘 2D 도면 및 투시도 기출문제를 집중 훈련합니다.",
    tools: ["실내건축 자격증", "2D 도면", "투시도"],
  },
  {
    slug: "revit-bim",
    title: "레빗 (Revit BIM)",
    trackId: "arch",
    badge: "BIM 실무",
    summary: "건축 BIM 표준 툴 Revit으로 그리드·패밀리·벽체·커튼월부터 지형·렌더링·시트 배치까지 배웁니다.",
    tools: ["Revit", "AutoCAD"],
  },
  {
    slug: "mechanical-cad",
    title: "기계제도 CAD",
    trackId: "arch",
    badge: "기계 도면",
    summary: "절대·상대 극좌표, 치수, 해치, 블록, Plot 설정까지 기계·제품 도면 표준을 익힙니다.",
    tools: ["AutoCAD"],
  },
  {
    slug: "inventor-cert",
    title: "3D 인벤터 & 제도기능사",
    trackId: "arch",
    badge: "3D · 기능사 실기",
    summary: "3D 인벤터 부품·조립 모델링과 전산응용기계제도기능사·건축제도기능사 실기에 대비합니다.",
    tools: ["Inventor", "AutoCAD", "제도기능사"],
  },
  {
    slug: "semiconductor-engineer",
    title: "반도체 엔지니어 프로젝트",
    trackId: "arch",
    badge: "삼성전자 현직자",
    summary: "삼성전자 현직자가 알려주는 반도체 8대 공정·불량 분석 4대 프로젝트 + 자소서·맞춤형 취업 컨설팅 과목입니다.",
    tools: ["8대 공정", "Split Test", "Defect Trend", "Wafer Map"],
  },

  // 05. Biz & Freelancer (4)
  {
    slug: "startup-master",
    title: "창업 실전 마스터 · 스타트업",
    trackId: "biz",
    badge: "스타트업 · 지원사업",
    summary: "아이템과 시장 검증부터 사업 모델·지원사업, 사업계획서 첨삭, 피칭 리허설까지 완성합니다.",
    tools: ["시장 검증", "사업계획서", "IR 피칭"],
  },
  {
    slug: "small-business-master",
    title: "창업 실전 마스터 · 소상공인",
    trackId: "biz",
    badge: "소상공인 실전",
    summary: "판매 채널 방향 설정부터 행정·손익 구조, 자금·고객 확보, 매장 운영 점검까지 실전에 맞췄습니다.",
    tools: ["판매 채널", "손익 구조", "고객 확보"],
  },
  {
    slug: "freelancer-master",
    title: "프리랜서 실전 마스터",
    trackId: "biz",
    badge: "N잡 · 1인 사업",
    summary: "내 기술을 의뢰 가능한 서비스로 바꾸고, 가격·포트폴리오·일감·계약·고객 관리까지 체계화합니다.",
    tools: ["서비스 기획", "단가·계약", "고객 관리"],
  },
  {
    slug: "ai-blog-monetization",
    title: "AI 블로그 수익화",
    trackId: "biz",
    badge: "콘텐츠 수익",
    summary: "블로그 브랜딩·프로필 이미지부터 개인 말투를 살린 맞춤형 글 작성, 실제 게시물 발행까지 완성합니다.",
    tools: ["ChatGPT", "Claude", "네이버 블로그"],
  },

  // 06. Cert & OA (9)
  {
    slug: "computer-basic-1-2",
    title: "컴퓨터 기초",
    trackId: "cert",
    badge: "왕초보 · 기초",
    summary: "파일 관리, 타자, 인터넷·이메일·블로그, 한글·워드 기초까지 컴퓨터 기본기를 익힙니다.",
    tools: ["Windows", "한글/Word", "Chrome"],
  },
  {
    slug: "practical-excel",
    title: "실무 엑셀",
    trackId: "cert",
    badge: "직장인 실무",
    summary: "엑셀 2021 기초·서식부터 실무 함수, 차트, 데이터 유효성, 부분합, 피벗 테이블, 매크로까지 압축했습니다.",
    tools: ["Excel 2021", "피벗 테이블", "매크로"],
  },
  {
    slug: "itq-cert",
    title: "ITQ 자격증",
    trackId: "cert",
    badge: "OA 기초 자격",
    summary: "파워포인트·한글/워드·엑셀 실기 출제 유형에 맞춰 ITQ A등급 취득을 목표로 합니다.",
    tools: ["PowerPoint", "Word/한글", "Excel"],
  },
  {
    slug: "mos-cert",
    title: "MOS 365 자격증",
    trackId: "cert",
    badge: "국제 OA 자격",
    summary: "Microsoft Office 365 기반 Word·Excel·PowerPoint 실무 기능과 국제 자격 시험에 대비합니다.",
    tools: ["MOS Word", "MOS Excel", "MOS PPT"],
  },
  {
    slug: "comhwal-2",
    title: "컴퓨터활용능력 2급",
    trackId: "cert",
    badge: "취업 기본 자격",
    summary: "엑셀 기본 함수, 조건부 서식, 차트, 데이터 관리 및 컴활 2급 실기 기출문제를 집중 대비합니다.",
    tools: ["Excel", "컴활 2급"],
  },
  {
    slug: "comhwal-1",
    title: "컴퓨터활용능력 1급",
    trackId: "cert",
    badge: "공기업 · 취업 필수",
    summary: "엑셀 고급 함수·매크로·프로시저와 액세스 DB 쿼리·폼·보고서 통합 실기를 완성합니다.",
    tools: ["Excel", "Access", "컴활 1급"],
  },
  {
    slug: "erp-hr-acc",
    title: "ERP 인사 · 회계",
    trackId: "cert",
    badge: "인사 · 총무 실무",
    summary: "더존/ERP 기초정보관리부터 인사·급여·근태·연말정산·세무프로세스 실기를 익힙니다.",
    tools: ["ERP 회계", "ERP 인사"],
  },
  {
    slug: "accounting-1",
    title: "전산회계 1급",
    trackId: "cert",
    badge: "회계 자격",
    summary: "계정과목·일반분개·결산수정분개와 KcLep 실기 프로그램 입력까지 전산회계 1급을 대비합니다.",
    tools: ["KcLep", "전산회계 1급"],
  },
  {
    slug: "tax-2",
    title: "전산세무 2급",
    trackId: "cert",
    badge: "세무 실무 자격",
    summary: "부가가치세·원천징수·연말정산 및 재무회계 실무까지 전산세무 2급 합격을 준비합니다.",
    tools: ["KcLep", "전산세무 2급"],
  },
];

const fullSyllabi = fullSyllabiData as Record<
  string,
  { totalHours: number; modules: SyllabusModule[] }
>;

export const COURSES: CourseItem[] = SEEDS.map((seed) => {
  const fetched = fullSyllabi[seed.slug];
  const hasFull = fetched && fetched.modules && fetched.modules.length > 0;
  const syllabus = hasFull ? fetched.modules : seed.syllabus || [];
  const totalHours = hasFull ? fetched.totalHours : syllabus.length * 3;

  return {
    ...seed,
    duration: `총 ${syllabus.length}단계 (STEP 01~${String(syllabus.length).padStart(2, "0")})`,
    totalHours,
    syllabus,
    trackLabel: TRACK_LABELS[seed.trackId],
    image: TRACK_IMAGES[seed.trackId],
    targetAudience: [
      `${seed.title}을 기초부터 체계적으로 배우고 싶은 비전공자·입문자`,
      "혼자 독학하다가 실무 적용이나 결과물 마감이 막힌 분",
      "청주 컴퓨터학원 커리어랩에서 1:1 진로·시간표·국비지원 안내를 함께 받고 싶은 분",
    ],
    outcomes: [
      {
        title: "실무 중심 핵심 결과물",
        desc: `${seed.tools.slice(0, 2).join(", ")} 기반의 완성도 높은 실습 포트폴리오를 직접 제작합니다.`,
        image: "/images/space/lab-03.jpg",
      },
      {
        title: "1:1 멘토링 & 피드백",
        desc: "진도만 나가는 수업이 아니라 목표(취업/자격증/실무)에 맞춰 방향을 함께 잡습니다.",
        image: "/images/space/class-04.jpg",
      },
      {
        title: "수료 후 바로 쓰는 역량",
        desc: "현업에서 통하는 파일 정리, 단축키, 제작 노하우까지 함께 가져갑니다.",
        image: "/images/space/detail-02.jpg",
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
