import { TrackId } from "./courses";

export interface ToolGuideItem {
  slug: string;
  toolName: string;
  subtitle: string;
  tag: string;
  title: string;
  installGuide: string[];
  shortcuts: [string, string][];
  relatedTrack: TrackId;
  relatedTrackLabel: string;
}

export const TOOL_GUIDES: ToolGuideItem[] = [
  {
    slug: "photoshop",
    toolName: "포토샵 (Photoshop)",
    subtitle: "필수 단축키 12선 + 7일 무료 체험판",
    tag: "DESIGN · PHOTOSHOP",
    title: "포토샵 필수 단축키 & 공식 설치 가이드",
    installGuide: [
      "Adobe Creative Cloud 공식 홈페이지에서 무료 계정 생성 후 7일 무료 체험판을 설치할 수 있습니다.",
      "대학생·교직원 인증 시 Creative Cloud 전체 앱을 학생 할인 요금으로 이용할 수 있습니다.",
      "설치 후 [편집 > 환경설정 > 성능]에서 RAM 할당량을 70% 내외로 맞추면 작업 속도가 빨라집니다.",
    ],
    shortcuts: [
      ["실행 취소 (여러 단계)", "Ctrl + Z"],
      ["자유 변형 (크기/회전)", "Ctrl + T"],
      ["새 레이어 만들기", "Ctrl + Shift + N"],
      ["선택 영역 해제", "Ctrl + D"],
      ["브러시 크기 조절", "[  /  ]"],
      ["화면 확대 / 축소", "Ctrl + + / -"],
      ["레이어 복제", "Ctrl + J"],
      ["색상 채우기 (전경색)", "Alt + Delete"],
    ],
    relatedTrack: "design",
    relatedTrackLabel: "디자인 · 웹 · UI/UX",
  },
  {
    slug: "premiere",
    toolName: "프리미어 프로 (Premiere)",
    subtitle: "컷편집 단축키 + 렌더링 세팅 팁",
    tag: "VIDEO · PREMIERE PRO",
    title: "프리미어 프로 컷편집 단축키 & 설치 가이드",
    installGuide: [
      "Adobe Creative Cloud 공식 사이트에서 7일 무료 체험판 설치가 가능합니다.",
      "프로젝트 생성 시 렌더러를 [Mercury Playback Engine GPU 가속]으로 설정하면 프리뷰 끊김이 줄어듭니다.",
      "유튜브/숏폼용은 1080×1920(세로) 또는 1920×1080(가로), 프레임 30fps 또는 60fps로 세팅하세요.",
    ],
    shortcuts: [
      ["클립 자르기 (컷)", "Ctrl + K"],
      ["앞부분 자르고 당기기", "Q"],
      ["뒷부분 자르고 당기기", "W"],
      ["재생 / 일시정지", "Space 또는 J / K / L"],
      ["선택 툴 / 자르기 툴", "V / C"],
      ["시퀀스 내보내기", "Ctrl + M"],
      ["클립 속도 조절", "Ctrl + R"],
      ["전체 화면 미리보기", "` (백틱)"],
    ],
    relatedTrack: "video",
    relatedTrackLabel: "영상편집 · 유튜브 · 모션",
  },
  {
    slug: "autocad",
    toolName: "오토캐드 (AutoCAD)",
    subtitle: "대학생·교육용 1년 무료 설치법 + 명령어",
    tag: "ARCH · AUTOCAD",
    title: "오토캐드 학생용 무료 설치 & 필수 명령어",
    installGuide: [
      "Autodesk Education 공식 포털에서 학생증/재학증명서 인증 시 1년 무료 교육용 라이선스(갱신 가능)를 제공합니다.",
      "일반 사용자는 Autodesk 공식 사이트에서 30일 무료 체험판을 먼저 사용해 볼 수 있습니다.",
      "설치 후 명령어 창에 OP(옵션)를 입력해 자동 저장 간격을 10분으로 설정해 두면 안전합니다.",
    ],
    shortcuts: [
      ["선 그리기 (Line)", "L + Enter"],
      ["복사 (Copy) / 이동 (Move)", "CO / M"],
      ["자르기 (Trim)", "TR + Enter"],
      ["간격 띄우기 (Offset)", "O + Enter"],
      ["치수 기입 (Dimlinear)", "DLI + Enter"],
      ["직교 모드 켜기/끄기", "F8"],
      ["객체 스냅(Osnap) 켜기/끄기", "F3"],
      ["전체 화면 맞추기 (Zoom All)", "Z + Enter + A"],
    ],
    relatedTrack: "arch",
    relatedTrackLabel: "건축 · 기계 · 반도체",
  },
  {
    slug: "blender",
    toolName: "블렌더 (Blender)",
    subtitle: "완전 무료 설치 + 뷰포트 단축키",
    tag: "3D · BLENDER",
    title: "블렌더 완전 무료 설치 & 뷰포트 단축키",
    installGuide: [
      "blender.org 공식 홈페이지에서 평생 100% 무료 오픈소스로 다운로드 가능합니다 (별도 크랙이나 결제가 필요 없습니다).",
      "Windows, macOS(Apple Silicon 지원), Linux 모두 지원하며 Steam에서도 자동 업데이트 버전으로 설치할 수 있습니다.",
      "노트북 사용 시 [Edit > Preferences > Input > Emulate Numpad]를 켜면 숫자패드 없이도 시점 전환이 편합니다.",
    ],
    shortcuts: [
      ["이동 / 회전 / 크기", "G / R / S"],
      ["추가 메뉴 (오브젝트 생성)", "Shift + A"],
      ["오브젝트 / 에디트 모드 전환", "Tab"],
      ["화면 회전 / 이동", "마우스 휠 / Shift + 휠"],
      ["카메라 뷰 전환", "Numpad 0"],
      ["렌더링 실행", "F12"],
      ["면 돌출 (Extrude)", "E"],
      ["루프 컷 (Loop Cut)", "Ctrl + R"],
    ],
    relatedTrack: "video",
    relatedTrackLabel: "영상편집 · 유튜브 · 모션",
  },
  {
    slug: "figma",
    toolName: "피그마 (Figma)",
    subtitle: "무료 시작하기 + 오토레이아웃 단축키",
    tag: "UI/UX · FIGMA",
    title: "피그마 무료 시작하기 & 오토레이아웃 단축키",
    installGuide: [
      "figma.com에서 구글 계정으로 가입하면 웹 브라우저에서 설치 없이 즉시 무료로 시작할 수 있습니다.",
      "로컬 폰트를 쓰려면 공식 데스크톱 앱(Windows/Mac 무료)을 설치하는 것을 권장합니다.",
      "학생/교육자 인증(Figma Education) 시 프로페셔널 기능을 무료로 사용할 수 있습니다.",
    ],
    shortcuts: [
      ["프레임 생성", "F"],
      ["오토 레이아웃 적용", "Shift + A"],
      ["컴포넌트 만들기", "Ctrl + Alt + K"],
      ["요소 복제", "Ctrl + D"],
      ["여백(간격) 측정", "Alt 누른 채 마우스 이동"],
      ["전체 화면 보기", "Shift + 1"],
      ["선택 영역 확대", "Shift + 2"],
      ["UI 숨기기/보이기", "Ctrl + \\"],
    ],
    relatedTrack: "design",
    relatedTrackLabel: "디자인 · 웹 · UI/UX",
  },
  {
    slug: "ai",
    toolName: "ChatGPT · 클로드",
    subtitle: "실무 프롬프트 공식 & 단축키 모음",
    tag: "AI WORKFLOW · GPT & CLAUDE",
    title: "ChatGPT · 클로드 실무 프롬프트 & 단축키",
    installGuide: [
      "chatgpt.com 및 claude.ai 웹에서 무료 플랜으로 바로 사용 가능하며, 공식 데스크톱 앱도 무료로 제공됩니다.",
      "실무에서는 [역할 부여 + 현재 상황(맥락) + 원하는 출력 형식] 3단 구조로 질문하면 정확도가 크게 올라갑니다.",
      "반복 사용하는 프롬프트는 메모장이나 노션에 템플릿으로 저장해 두고 변수만 바꿔 쓰세요.",
    ],
    shortcuts: [
      ["새 대화 열기", "Ctrl + Shift + O"],
      ["줄바꿈 (전송 없이)", "Shift + Enter"],
      ["빠른 런처 열기 (앱)", "Alt + Space"],
      ["사이드바 토글", "Ctrl + Shift + S"],
      ["마지막 응답 복사", "Ctrl + Shift + C"],
      ["프롬프트 핵심 공식", "역할 + 맥락 + 출력형식"],
    ],
    relatedTrack: "ai",
    relatedTrackLabel: "AI 실무 · 바이브코딩",
  },
];

export function getToolGuideBySlug(slug: string): ToolGuideItem | undefined {
  return TOOL_GUIDES.find((g) => g.slug === slug);
}
