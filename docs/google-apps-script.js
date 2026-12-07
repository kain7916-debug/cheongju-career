/**
 * [청주 1-1팀 공용 Google Sheets + 이메일 즉시 알림 스크립트]
 *
 * 사용 방법:
 * 1. Google Sheets 새 스프레드시트를 만듭니다.
 * 2. 상단 메뉴 [확장 프로그램] -> [Apps Script]를 엽니다.
 * 3. 아래 코드를 붙여넣고 TEAM_EMAILS에 알림 받을 팀 이메일을 입력합니다.
 * 4. [배포] -> [새 배포] -> 유형: [웹 앱] -> 액세스 권한: [모든 사용자]로 배포합니다.
 * 5. 생성된 웹 앱 URL을 .env.local의 NEXT_PUBLIC_GOOGLE_SCRIPT_URL에 넣습니다.
 */

const TEAM_EMAILS = "team-leader@example.com,mentor1@example.com"; // 쉼표로 여러 명 지정 가능

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // 첫 행(헤더)이 비어 있으면 자동 생성
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "접수일시",
        "상담유형",
        "관심분야",
        "세부과정",
        "이름",
        "연락처",
        "현재신분",
        "희망시간대",
        "진단선택",
        "열람툴",
        "유입경로(UTM)",
        "캠페인(UTM)",
        "접수페이지",
        "담당멘토(선점)",
        "진행상태",
        "메모",
      ]);
    }

    sheet.appendRow([
      data.submittedAt || new Date().toLocaleString("ko-KR"),
      data.mode || "",
      data.interest || "",
      data.selectedCourse || "",
      data.name || "",
      data.phone || "",
      data.status || "-",
      data.preferredTime || "-",
      data.diagContext || "-",
      data.viewedTool || "-",
      data.utmSource || "직접 유입",
      data.utmCampaign || "-",
      data.sourcePage || "",
      "", // 담당멘토 (팀원이 직접 입력)
      "신규", // 초기 진행상태
      "", // 메모
    ]);

    // 1-1팀 이메일 즉시 알림 발송
    const subject = `[청주 1-1팀 신규 DB] ${data.name}님 (${data.interest})`;
    const body = [
      "새로운 수강료/상담 조회가 접수되었습니다.",
      "",
      `• 이름: ${data.name}`,
      `• 연락처: ${data.phone}`,
      `• 상담유형: ${data.mode}`,
      `• 관심분야: ${data.interest}`,
      `• 세부과정: ${data.selectedCourse}`,
      `• 신분/희망시간: ${data.status} / ${data.preferredTime}`,
      `• 30초 진단: ${data.diagContext}`,
      `• 열람한 툴 가이드: ${data.viewedTool}`,
      `• 유입경로: ${data.utmSource} (${data.sourcePage})`,
      `• 접수일시: ${data.submittedAt}`,
      "",
      "※ 1-1팀 공용 시트에서 담당자 선점 후 사내시스템에 등록해 주세요.",
    ].join("\n");

    MailApp.sendEmail({
      to: TEAM_EMAILS,
      subject: subject,
      body: body,
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
