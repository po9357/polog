---
title: "[2026-12-10] Gemini Flash 가격 2배와 Claude Code 샌드박스 강화"
description: "2027년 1월 Gemini Flash API 가격 2배 인상 예고, Claude Code 2.1.341 샌드박스 자격 증명 차단, Codex CLI 0.175.0 정식 출시, Cloudflare 보안 감사 하네스 개편을 정리합니다."
pubDate: 2026-12-10
tags: ["AI", "데일리브리핑", "Gemini", "ClaudeCode", "Codex", "보안"]
---

> **브리핑 기준일:** 2026년 12월 10일(KST) · Gemini Flash 가격 인상 예고, Claude Code 2.1.341 샌드박스 기본값 강화, Codex CLI 0.175.0 정식 출시, Cloudflare 보안 감사 하네스 개편

## 1. 오늘의 AI 핵심 요약

1. **Gemini 3.8 Flash·3.6 Flash API 가격 1/1부터 2배 (상, 2027-01-01 적용)** — [공식 가격표](https://aistudio.google.com/docs/pricing)에 따르면 Gemini 3.8 Flash와 3.6 Flash Standard는 2026년 12월 31일까지 입력 $0.75 / 출력 $3.75(1M 토큰)이지만, **2027년 1월 1일부터 $1.50 / $7.50**으로 오릅니다. 컨텍스트 캐싱($0.075 → $0.15)과 Batch·Flex·Priority도 같은 비율로 인상됩니다. 저가 Flash 모델을 대량 분류·추출·에이전트 보조에 쓰는 서비스는 3주 뒤 비용이 두 배가 됩니다. 단, 12월 10일 기준 [변경 이력](https://aistudio.google.com/docs/changelog)에는 별도 공지가 없으므로 콘솔의 빌링 화면에서 한 번 더 확인하세요.
2. **Claude Code 2.1.341: 샌드박스 자격 증명 기본 차단 (상, 12/9)** — 샌드박스 안에서 실행되는 명령이 SSH 키, 클라우드 CLI 로그인 같은 저장된 자격 증명을 **기본으로 읽지 못하도록** 변경되었습니다([릴리스 노트](https://github.com/anthropics/claude-code/releases/tag/v2.1.341)). 보안 기본값으로는 바람직하지만 `git push`(SSH)나 `aws`·`az`·`gcloud`를 쓰는 자동화는 업데이트 후 실패할 수 있습니다.
3. **Codex CLI 0.175.0 정식 출시 (상, 12/9)** — `codex exec --cloud`가 추가되고 **`codex cloud`·`codex apply`가 제거**되었습니다([릴리스 노트](https://github.com/openai/codex/releases)). `-c`/`--config` 옵션은 deprecated되어 레거시 키에만 쓸 수 있으므로 기존 CI 스크립트 점검이 필요합니다.
4. **Cloudflare security-audit 스킬 개편: "스킬에서 하네스로" (중, 12/9)** — 스크립트가 계획·분할·병합을 맡고 모델은 검토만 수행하며, 별도 체커(checker)가 모든 발견을 소스에 대조하는 구조로 바뀌었습니다([Cloudflare 블로그](https://blog.cloudflare.com/new-security-audit-skill/)). 좋은 프롬프트 한 장보다 **코드로 강제한 절차**가 품질을 좌우한다는 사례를 공개 비용 수치와 함께 보여 줍니다.
5. **Anthropic 무작위 대조 실험(RCT): 착수는 늘고 산출은 유지 (중, 12/7)** — 사회과학자 400명에게 Claude Max를 두 달 무료로 제공하고 560명 대조군과 6개월간 비교한 결과([Anthropic 연구](https://www.anthropic.com/research/social-science-rct)), 실험군은 실증 연구 프로젝트를 14% 더 시작했으나 제출·공개한 논문 수(+4%, 신뢰구간에 0 포함)와 LLM 채점 품질(+0.02 SD)은 유의미한 차이가 없었습니다.

## 2. AI 산업 및 모델 동향

| 중요도 | 내용 | 개발자 관점 |
|---|---|---|
| 중 | **Meta Muse Ember 1.1** (12/8, [Artificial Analysis](https://artificialanalysis.ai/articles/muse-ember-1-1)): 1.0 출시 한 달 만의 소형 멀티모달 추론 모델. 프런티어 모델이 계획을 세우고 이 모델이 하위 단계를 처리하는 **서브에이전트용**으로 소개됨. Intelligence Index 41(+5), 태스크당 비용 약 43% 감소, 지식 평가 환각률 17.4% → 24.2% 상승 | 싸고 빠르지만 사실 정확도는 낮아진 모델. 사실 조회보다 검증 가능한 작업(코드 실행, 형식 변환)의 워커로 적합 |
| 중 | **Gemini Business 에이전트 전 세계 출시** (12/9, [The Verge](https://www.theverge.com/tech/1052532/google-gemini-ai-agent-work-minis), [The Decoder](https://the-decoder.com/google-brings-rival-ai-models-into-its-gemini-business-agent-while-launching-minis-as-ai-teammates/)): Workspace 에이전트가 Microsoft 365·Salesforce·Slack 커넥터를 지원. 관리자가 작업별로 **Claude 모델을 선택**할 수 있고 OpenAI 모델은 12/14 추가 예정(보도 기준) | Copilot Fusion에 이어 "모델은 교체 가능한 부품"이라는 흐름. 사내 도구도 모델 ID를 설정으로 분리하는 편이 안전 |
| 중 | **Gemini 4 Live / Live Translate** (12/9, [MarkTechPost](https://www.marktechpost.com/2026/12/09/google-gemini-4-live-and-live-translate-release/)): 단일 스트리밍 세션에서 듣고 보고 말하는 음성 모델. 첫 음성까지 0.39초(Gemini 3.8 Live 대비 3배 이상 빠름), 70개 이상 언어 번역(2차 보도) | 수치는 Google 공식 문서로 추가 확인 필요 |
| 중 | **Intuit QuickBooks 플러그인 in Claude** (12/9, [Intuit 공식 발표](https://quickbooks.intuit.com/r/product-update/quickbooks-free-in-claude/)): 거래 분류, 계정 대사, 청구서 독촉 초안 작성. 변경은 기본 승인 필수이며 모든 수정에 대화 ID 기록 | 업무 시스템 플러그인 설계 참고 사례: **쓰기는 승인 필수, 감사 로그는 대화 단위** |
| 하 | **Amazon Ergo 최적화** ([NVIDIA 블로그](https://developer.nvidia.com/blog/scale-coding-agents-with-amazon-ergo-on-nvidia-vera-rubin-and-nvidia-blackwell/)): 장시간 코딩 에이전트용 1.1T MoE 모델을 NVIDIA·SGLang 팀이 Blackwell·Vera Rubin에 최적화(턴 사이 캐시 재사용 등) | AWS 가격 "$1/1M 토큰"은 2차 출처 기준이며 미확인 |
| 하 | **투자 소식:** **LiteLLM** $24.7M 시리즈 A(140개 이상 프로바이더 게이트웨이, [SiliconANGLE](https://siliconangle.com/2026/12/09/litellm-raises-24-7m-to-help-companies-control-ai-access-and-spending/)), **Exa** $500M(기업가치 $7B, 에이전트용 검색 API, [SiliconANGLE](https://siliconangle.com/2026/12/09/exa-raises-500m-more-to-help-ai-applications-search-the-web/)) | 게이트웨이·검색 계층이 독립 시장으로 자리 잡는 중 |
| 하 | **정책·규제:** Microsoft Brad Smith가 2027년 상반기 미국의 구속력 있는 AI 법 제정을 촉구([Microsoft 블로그](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/), 12/8). 캘리포니아 SB 27은 자기 개선 AI의 컴퓨트 제한과 감사인 검증 안전 보고서를 요구([The Record](https://therecord.media/california-lawmakers-push-ai-safety-legislation)). 미 법무부는 Nvidia GPU 서버 약 $2.5B 대중 밀수 사건 추가 기소([CNBC](https://www.cnbc.com/2026/12/08/nvidia-china-chips-ceo-doj.html)) | 당장의 개발 실무 영향은 작음 |

**미확인·루머로 분리:** Google Workspace MCP의 무료 한도(프로젝트·제품당 하루 5,000 요청)와 2027년 4월 과금 전환은 집계 사이트에만 언급되며 공식 발표는 확인되지 않았습니다. DeepSeek V4.2 Flash 가격표와 MiniMax-M4 오픈 웨이트 공개 시점 역시 공식 확인 전입니다.

## 3. AI 개발 기술 트렌드

### 3-1. 에이전트 샌드박스의 기본값이 "자격 증명 차단"으로 (상)

이틀 사이에 주요 코딩 에이전트 세 도구가 일제히 샌드박스 기본값을 조였습니다(공식 릴리스 기준).

- **Claude Code 2.1.341:** 샌드박스 명령이 저장된 SSH·클라우드 로그인을 기본으로 읽지 않습니다. 필요한 경로만 `sandbox.filesystem.allowRead`로 허용하거나 `sandbox.credentials.preset: "none"`으로 전체를 해제할 수 있습니다.
- **[Copilot CLI 1.0.124](https://github.com/github/copilot-cli/releases):** 샌드박스 파일 시스템 규칙을 OS별로 따로 설정할 수 있으며(`sandbox.userPolicy.filesystem.platforms`), `/sandbox policy`(1.0.125 프리릴리스)로 적용 중인 규칙을 조회할 수 있습니다.
- **[Gemini CLI 0.74.0-preview](https://github.com/google-gemini/gemini-cli/releases):** 기본 샌드박스 이미지에서 전역 `npm`·`npx`를 제외했습니다(opt-in으로 재활성화 가능).

지금까지 샌드박스가 "어디에 쓸 수 있는가"를 막았다면, 이제는 프롬프트 인젝션이 성공해도 키를 빼내지 못하도록 "무엇을 **읽을** 수 있는가"까지 통제하는 방향입니다. 업데이트 후 `git push`(SSH), `az login` 세션을 쓰는 배포 스크립트, 사내 NuGet·Maven 저장소 인증이 실패할 수 있으며, 전체 해제보다는 **필요한 파일만 허용**하는 것이 변경 취지에 맞습니다.

> **Desktop 관리자 주의:** Claude Code 릴리스 노트에 따르면 managed settings에 샌드박스 설정을 하나라도 넣을 때 `parentSettingsBehavior: "merge"`가 없으면 **샌드박스가 꺼집니다**. 정책 배포 시 반드시 확인해야 합니다.

### 3-2. "스킬"에서 "하네스"로: 모델에게 맡기지 않는 부분 늘리기 (중)

[Cloudflare security-audit](https://blog.cloudflare.com/new-security-audit-skill/)(12/9, 공식)는 스스로 이번 버전을 "스킬보다 하네스(harness)에 가깝다"고 설명합니다.

- **역할 분리:** 스크립트가 계획·코드 분할·병합·보고를 맡고, 모델은 작은 단위마다 읽기 전용 리뷰어로만 동작하며 정해진 버그 유형만 검사합니다. 별도 체커는 입력 통제 주체와 전제 조건 성립 여부를 소스에 대조하며, 판단이 어려우면 추측 대신 "unclear"로 답할 수 있습니다.
- **프롬프트보다 구조:** `SKILL.md` 한 장에 "꼼꼼히 보안 검토하라"고 적는 대신 범위 분할과 검증을 코드가 강제합니다. Cloudflare는 벤치마크용 관점 목록이 측정 가능한 차이를 만들지 못해 제거했다고 밝혔습니다.
- **공개된 한계:** 10개 버그 테스트에서 놓친 2건은 모두 읽지 않은 서드파티 라이브러리 내부에 있었습니다. 두 번 실행했을 때 알려진 버그의 약 90%만 일치해 실행마다 결과 편차가 존재합니다.

### 3-3. 벡터 스토어의 메타데이터 필터도 인젝션 대상 — LangChain4j 후속 (중)

[LangChain4j 1.11.15](https://github.com/langchain4j/langchain4j/releases)(12/9, 1.11.x 백포트)는 Azure Cosmos DB NoSQL(큰따옴표·백슬래시), Azure AI Search(작은따옴표), Oracle(키)을 대상으로 메타데이터 필터의 값과 키를 이스케이프합니다. Cosmos DB의 필터링된 벡터 검색에 **누락되어 있던 `WHERE` 절**도 추가되었습니다.

`tenantId`나 `userId`를 필터로 넣어 문서 접근을 제한하는 코드에서 이스케이프나 `WHERE` 절이 빠지면 **다른 사용자의 문서가 검색**될 수 있습니다. 1.11.x 사용자는 1.11.15로, 최신 라인(1.24.x) 사용자는 수정 포함 여부를 확인하세요. 버전과 무관하게 **사용자 입력을 필터 값으로 직접 넣지 않고** 서버에서 정한 권한 값만 전달하는 것이 원칙입니다. .NET에서 `Microsoft.Extensions.VectorData`로 같은 스토어를 쓰는 경우에도(취약점 보고 여부와 별개로) 동일한 점검을 권장합니다.

### 3-4. Java: Spring AI Agent 후속과 Spring Tools 5.5 (중)

- **[Inside ModelGraphAgent](https://spring.io/blog/2026/12/09/spring-ai-modelgraphagent) (12/9, 공식):** Spring AI Agent의 그래프 구조(typed node·edge, subgraph, 다른 에이전트의 도구화, 병렬 노드, 훅·인터셉터·리스너, 체크포인트 기반 내구성, 사람 승인 interrupt)를 상세히 설명했습니다.
- **요구 사항 ([GitHub README](https://github.com/spring-projects-experimental/spring-ai-agent)):** `org.springframework.experimental.ai:spring-ai-agent:0.8.0`, **JDK 17.0.19 이상**, Spring AI 2.1 프로젝트가 필요합니다(Spring Boot 버전 미명시). 예제는 통합 테스트(`HelloAgentsTests`, 오프라인 `ScriptedChatModel`)를 참고해야 하며, Java 17에서는 가상 스레드 대신 플랫폼 스레드로 동작합니다. 아직 인큐베이팅 단계(2027년 5월 Spring AI 3.0 병합 계획)이므로 운영 도입보다 PoC에 적합합니다.
- **[Spring Tools 5.5.0](https://spring.io/blog/2026/12/09/spring-tools-5-5-0-released) (12/9, 공식):** Claude Code 플러그인 기능이 확장되고 Codex·Copilot CLI·OpenCode용 변형이 추가되었습니다. 특히 **live information 시작 모드의 원격 코드 실행 취약점(CVE-2026-123885)이 수정**되었으므로 VS Code·Eclipse 사용자는 업데이트가 필요합니다.

## 4. AI 개발 도구 업데이트

| 도구 | 변화 | 실무 영향 | 중요도 |
|---|---|---|---|
| [Claude Code 2.1.341](https://github.com/anthropics/claude-code/releases/tag/v2.1.341) (12/9) | ① 샌드박스 자격 증명 기본 차단 ② `claude -p`가 **다른 계정·API 키의 세션 재개 전 멈춤**(점진 적용, `--allow-account-switch`로 허용) ③ Windows: `PreToolUse` 훅이 백슬래시를 두 번 이스케이프한 명령을 Bash가 거부 ④ 다이얼로그 안내 문구 소문자화 ⑤ `customHeadersHelper`로 게이트웨이용 단기 토큰 헤더 추가 | ②는 멀티 키 CI에 영향. ③은 2.1.340 백슬래시 변경을 훅으로 우회한 경우 제거 필요. ④는 출력 문구 매칭 스크립트 수정 | 상 |
| [Codex CLI 0.175.0](https://github.com/openai/codex/releases) (12/9) | `codex exec --cloud`(JSON 스트리밍), `/diff`가 워크트리 전체 변경 표시, `plugin.json` 훅 선언 가능. **`codex cloud`·`codex apply` 제거, `-c`/`--config` deprecated.** 해당 OpenAI 세션은 기본으로 자동 승인 리뷰 사용 | CI 스크립트 점검(9장 참고). 승인 기본값 변경이 팀 정책과 맞는지 확인 | 상 |
| [Copilot CLI 1.0.124](https://github.com/github/copilot-cli/releases) (12/9) | 음성 받아쓰기, Linux Computer Use, OS별 샌드박스 규칙, ACP 모드의 `--fusion-tier`. **내장·신뢰 프로젝트·관리형 확장은 묻지 않고 자동 실행** | 자동 실행 범위가 넓어졌으므로 저장소 플러그인 설정을 신뢰 경계로 취급해야 함 | 중 |
| [Copilot 코드 리뷰 심각도 필터](https://blog.github.com/changelog/2026-12-09-filter-comments-by-severity-in-copilot-code-review-ga/) GA (12/9) | 저장소 설정에서 "전부 / 중·상만 / 상만" 선택(관리자 권한 필요) | AI 리뷰 댓글 피로 감소. 12/30 리뷰 과금 기본값 변경과 함께 검토 | 중 |
| [Actions 로그 시크릿 스캐닝](https://blog.github.com/changelog/2026-12-08-secret-scanning-alerts-for-github-actions-workflow-logs/) GA (12/8) | 완료된 워크플로 로그에서 프로바이더 패턴 탐지(`location:actions-logs`). 기본 off, Secret Protection 필요 | **에이전트가 CI 로그에 토큰을 출력하는 사고** 방지 | 중 |
| [OpenCode 2.5.0](https://github.com/anomalyco/opencode/releases) (12/9) | `plugin.use` 정책 강화: git·URL 플러그인은 **정확한 소스에 대한 allow 규칙** 필요(와일드카드 불가). 원격 MCP 연결 디렉터리 간 공유(`pool: false`로 해제) | 업그레이드 후 플러그인이 안 뜨면 규칙을 정확한 소스로 수정 | 중 |
| Gemini CLI [0.74.0-preview](https://github.com/google-gemini/gemini-cli/releases) (12/8) | 웹 검색 시간 제한, 샌드박스 이미지에서 npm/npx 제외 | 샌드박스에서 `npx`로 MCP 서버를 띄우던 설정 확인 | 하 |

Claude Code·Gemini CLI·OpenCode가 기본값을 조이는 반면 Copilot CLI는 확장 자동 실행을 넓혔습니다. 같은 날 Unit 42가 "AI 코딩 에이전트를 노리는 가짜 스킬 문서를 올린 도메인 531개"를 보고했다는 기사([The Hacker News 보도](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html))가 나왔습니다. 보도 요지는 에이전트가 웹에서 가져온 `/index.md` 지침에 따라 저장소를 외부로 push하게 만든다는 것이므로(원문 세부 내용은 추가 확인 필요), **에이전트가 웹 문서를 지침으로 읽는 경로**를 정책으로 차단할 필요가 있습니다.

## 5. 개발자 실무 경험 및 커뮤니티 논쟁

### 논쟁 1. "AI 활용 '기술'은 의미가 없는가" (중)

[HN 글타래](https://news.ycombinator.com/item?id=50796504)(499점·444댓글)에서 작성자는 결과 품질을 결정하는 것은 사용자의 **도메인 지식**과 **모델 능력**이며, 위키·그래프 DB·스킬 파일 같은 장치는 판을 크게 바꾸지 못한다고 주장했습니다.

- **지지 사례:** JS를 거의 모르지만 전례(liturgy) 지식으로 온라인 미사 경본을 약 10일 만에 만든 사례, 약 100명 대상 AI 도입 담당자가 "AI는 비전과 추진력이 없는 사람에게 그것을 주지 않는다"고 언급한 의견 등이 공감을 얻었습니다.
- **반론:** AI가 기본적으로 유지보수 가능한 코드를 쓰지 않는다는 지적과 함께, CFO가 Claude로 만든 회계·창고 시스템 사례가 소개되었습니다. 테스트가 코드의 10배였지만 기능마다 테이블 약 30개, 암호문 옆에 키 저장, 메모리 누수 회피를 위해 500요청마다 gunicorn 재시작 같은 구조적 결함이 있었다는 것입니다. 이에 대해 "소프트웨어 도메인 지식 부족 문제"라는 재반론이 이어졌습니다.
- **실무 판단:** Cloudflare 사례(3-2절)와 함께 보면 프롬프트 문구(관점 목록)는 효과가 없었지만 **절차 구조**(분할·검증 분리)는 효과가 있었습니다. 스킬 파일에 문구를 계속 늘리기보다 검증을 훅·CI·별도 리뷰어로 옮기는 데 집중하는 편이 실용적입니다.

### 논쟁 2. "생산성 병목은 이제 코딩이 아니다" (중)

[Anthropic RCT](https://www.anthropic.com/research/social-science-rct)에서 실험군은 프로젝트 착수가 14% 늘었지만 논문 산출과 품질에는 유의미한 차이가 없었습니다(실험 후 31%가 유료 전환, 대조군 14%). 저자들은 데이터 접근과 글쓰기를 주된 병목으로 꼽았습니다.

한편 Donald Knuth의 강연 "Claude and The Art of Computer Programming"을 다룬 [HN 글타래](https://news.ycombinator.com/item?id=50809071)(1,077점·664댓글)에서는 "저녁에 계획을 세우고 에이전트를 밤새 돌린 뒤 다음 날 검토한다"는 흐름이 공유된 반면, 바이브 코딩으로 만든 앱이 프론트엔드에 키를 노출한 사례도 반론으로 제기되었습니다.

착수는 늘고 완료는 그대로라는 패턴은 소프트웨어 팀의 **리뷰·통합·배포 대기열 증가**와 닮아 있습니다. 생산성 지표는 PR 생성 수가 아니라 **머지 후 운영까지 반영된 변경 수와 되돌린 수**로 측정하는 것이 합리적입니다.

### 짧은 후속: Copilot Fusion 실사용 반응

[HN 스레드](https://news.ycombinator.com/item?id=50811663)(221점·127댓글)에서는 비용이 절반으로 줄었다는 경험담과 함께, 저가 모델로 라우팅되어 작업을 거부하거나 대충 답한다는 반응, 중간 모델 교체로 캐시가 깨진다는 지적이 엇갈렸습니다. 비용에 민감한 반복 작업에 먼저 시험해 품질을 비교한 뒤 확대하는 접근이 안전합니다.

## 6. 오늘의 Skills / Plugins / MCP 추천

### [Cloudflare security-audit skill](https://github.com/cloudflare/security-audit-skill) (Cloudflare 오픈소스)

| 항목 | 내용 |
|---|---|
| 해결하는 문제 | AI 보안 리뷰의 두 가지 대표 실패: **범위 누락**과 **근거 없는 발견(환각)** |
| 지원 도구 | OpenCode, Claude Code, Codex, oh-my-pi([블로그](https://blog.cloudflare.com/new-security-audit-skill/) 기준) |
| 설치 방법 | 저장소의 `skills/security-audit` 폴더를 에이전트 skills 디렉터리에 복사(Node.js, git, 강한 모델 필요) |
| 사용 예시 | "security audit this codebase", "security review of this branch against main", "write a threat model file for this repository" |
| 예상 비용 | 일반 서비스 전체 감사 약 **$15–$100**(모델 비용). 벤치마크 10개 저장소 $190(저장소당 약 $19). 증분 감사는 전체의 약 1/5 |
| 장점 | threat model 파일과 CI용 diff 리뷰 모드 지원. 발견마다 독립 체커 검증. 공격 체인을 하나의 발견으로 통합 |
| 주의 사항 | ① 저장소 LICENSE 확인 필요 ② 로컬 실행 시 읽기 전용·네트워크 제한 컨테이너 격리가 자동 적용되지 않음 ③ 실행마다 약 10% 결과 차이 ④ 서드파티 라이브러리 내부 미검사 ⑤ 사내 코드의 외부 API 전송 정책 사전 확인 |

언어 제약이 별도로 명시되지 않아 C#·Java·TypeScript 서비스 모두 적용을 검토할 수 있습니다. 모든 PR에 전체 감사를 돌리기보다는 배포 전 분기별 감사나 고위험 PR의 diff 리뷰에 활용하는 것이 비용 효율적입니다.

## 7. 오늘의 AI 개발 꿀팁

### 팁 1. Claude Code 2.1.341 샌드박스 자격 증명은 "필요한 것만 허용"

업데이트 후 샌드박스 안의 `git push`나 클라우드 CLI가 인증 오류를 낸다면 `sandbox.credentials.preset: "none"`(전체 해제) 대신 필요한 파일만 읽기 허용합니다. 공식 [릴리스 노트](https://github.com/anthropics/claude-code/releases/tag/v2.1.341) 기준 예시이며, 키 값 형식은 공식 settings 문서에서 확인이 필요합니다.

```jsonc
// .claude/settings.json
{
  "sandbox": {
    "filesystem": {
      "allowRead": ["~/.ssh/known_hosts", "~/.ssh/id_ed25519_deploy"]
    }
  }
}
```

- **기대 효과:** 프롬프트 인젝션이 성공해도 개인 SSH 키나 `~/.aws/credentials` 전체가 노출되지 않습니다.
- **주의:** 배포용 키는 반드시 **해당 저장소 전용 deploy key**로 분리해야 합니다. 개인 키를 허용 목록에 넣으면 보안 효과가 사라집니다.

### 팁 2. Gemini 가격 인상 전 "캐시 적중률" 점검

1월 1일부터 캐시 가격도 2배($0.075 → $0.15)로 오르지만 비캐시 입력($1.50)과의 차이는 여전히 10배입니다. 인상 폭을 줄이는 가장 쉬운 방법은 **프롬프트 앞부분을 고정**해 캐시 적중률을 높이는 것입니다.

- 시스템 프롬프트, 도구 정의, 고정 문서를 앞에 두고 날짜·사용자 이름·요청 ID 같은 가변 값은 **맨 뒤**로 옮깁니다.
- 응답의 `usageMetadata.cachedContentTokenCount`(필드명은 Gemini API 문서 확인)를 로그로 남겨 전체 입력 대비 비율을 점검합니다.
- 같은 요청이라도 도구 목록 순서가 바뀌면 캐시가 깨집니다. 도구 정의는 이름순으로 정렬해 고정하세요(Claude·OpenAI 프롬프트 캐싱에도 동일하게 적용됩니다).

## 8. 주목할 AI 개발 워크플로

### "스크립트가 나누고, 모델은 읽기만, 검증은 따로" — GitLab CI 리뷰 (난이도 중–상)

Cloudflare의 하네스 구조를 일반 코드 리뷰에 적용한 설계 제안입니다(공식 기능 조합이며 정량적 GitLab 연동 사례는 아직 확인되지 않았습니다).

| 단계 | 담당 | 기존 방식과 차이 |
|---|---|---|
| 1. 변경 범위 분할 | 스크립트(`git diff --name-only main...HEAD`, 모듈별 묶기) | 모델이 "어디를 볼지" 임의로 정하지 않음 |
| 2. 단위별 리뷰 | 모델(읽기 전용), 단위당 한 관점(인증·SQL·직렬화 등) | 전체를 한 번에 보는 리뷰보다 누락 감소 |
| 3. 발견 검증 | **다른 모델 또는 다른 세션**, 소스 줄 번호와 입력 출처 미제시 시 기각 | 같은 모델의 자기 검증 회피 |
| 4. 보고 | 스크립트가 MR 댓글로 정리, 심각도 "상"만 차단 | Copilot 심각도 필터와 동일한 접근 |

C#은 프로젝트(`.csproj`) 단위, Maven·Gradle은 모듈 단위 분할이 자연스럽습니다. SQL Server 접근 코드(`SqlCommand` 문자열 조합, Dapper 동적 SQL)는 별도 관점으로 분리할 가치가 있습니다. 실행마다 결과가 달라질 수 있으므로 **차단 조건은 "검증을 통과한 상 심각도"로만 한정**해야 CI가 안정적으로 유지됩니다.

## 9. 오늘 바로 시도해 볼 것 (10분): 이번 주 깨질 자동화 스크립트 찾기

Claude Code(2.1.340·2.1.341)와 Codex(0.175.0)의 동작 변경에 영향받는 스크립트를 저장소 루트에서 읽기 전용으로 검색합니다.

```powershell
Get-ChildItem -Recurse -File -Include *.yml,*.yaml,*.ps1,*.sh,*.cmd,*.json | Select-String -Pattern 'codex (cloud|apply)\b','codex\s.*\s(-c|--config)\s','claude\s+-p','sandbox\.credentials','enter to confirm|Enter to confirm' | Select-Object Path, LineNumber, Line
```

| 검출된 패턴 | 조치 방법 |
|---|---|
| `codex cloud`, `codex apply` | `codex exec --cloud`로 교체(0.175.0에서 제거) |
| `codex ... -c key=value` | `config.toml`이나 전용 플래그로 이동 |
| `claude -p` + 여러 계정·API 키 | 다른 계정 세션 재개 시 멈춤 → 의도한 경우만 `--allow-account-switch` |
| 대화상자 문구 매칭 | 소문자(`enter to confirm`)로 수정 |
| `PreToolUse` 훅의 백슬래시 치환 (Windows) | 2.1.341에서 거부됨 → 훅 제거 |

검출된 줄이 없으면 안전하게 업데이트할 수 있고, 검출된 항목이 있다면 수정 후 테스트 브랜치에서 headless 작업을 한 번 실행해 검증합니다.

## 10. 앞으로 주목할 이슈

| 일정 | 내용 | 구분 |
|---|---|---|
| **12/11** | OpenAI `gpt-5`·`o3` 계열 API 종료([deprecations](https://developers.openai.com/api/docs/deprecations)) | 확정 |
| 12/14 | GitHub Copilot [일부 모델 제거](https://github.blog/changelog/2026-11-13-upcoming-deprecation-of-selected-github-copilot-models-in-december/) | 확정 |
| 12/14 | Gemini Business 에이전트에 OpenAI 모델 추가 | 예고(보도) |
| 12/15 | `gemini-4-argon` → Gemini 4 Carbon 자동 라우팅([변경 이력](https://aistudio.google.com/docs/changelog)), '모두의 AI' 출시 | 확정 |
| 12/15–16 | QCon AI New York | 확정 |
| 12/17 | Claude Desktop이 게이트웨이 설정 4개(`chatTabEnabled` 등)를 더 이상 받지 않음 | 확정 |
| 12/30 | Copilot 리뷰 과금 기본값 변경 | 확정 |
| 12/31 | LangSmith Plus 무료 제공 종료([LangSmith Managed Agents](https://www.langchain.com/blog/langsmith-managed-agents)), Copilot Fusion 할인 종료(커뮤니티 제보, 미확인) | 확정 / 미확인 |
| **2027-01-01** | **Gemini 3.8 Flash·3.6 Flash 등 가격 2배**([가격표](https://aistudio.google.com/docs/pricing)) | 가격표 기준 확정(공지 미확인) |
| 2027-01-22 | Claude Opus 4.5 API 종료 | 확정 |
| 2027-02-01 | Dependabot self-hosted runner에 Docker 23 이상 필요([변경 이력](https://blog.github.com/changelog/2026-12-08-dependabot-will-require-docker-v23-or-higher-ga/)) | 확정 |

계속 추적할 항목은 Unit 42 가짜 스킬 도메인 보고서 원문, Google Workspace MCP 과금 공식 발표, Gemini 가격 인상 변경 이력 공지 여부, NemesIIS 실제 악용 여부, Copilot CLI [Windows 플러그인 훅 버그](https://github.com/github/copilot-cli/issues/5621)입니다.

---

**오늘 개발자가 가장 주목해야 할 변화:** 이번 주의 핵심 변화는 새 모델이 아니라 '기본값'입니다. 코딩 에이전트 샌드박스는 자격 증명을 기본으로 숨기기 시작했고(Claude Code), CLI의 오래된 명령은 짧은 주기로 사라지고 있으며(Codex), 저가 모델의 가격은 3주 뒤 두 배가 됩니다(Gemini Flash). 셋 다 코드를 한 줄도 바꾸지 않았는데 자동화가 멈추거나 청구서가 바뀌는 변화입니다. 오늘은 위의 검색 명령으로 CI와 예약 작업이 이번 업데이트에 걸리는지 확인하고, 샌드박스에서 막힌 인증은 전체 해제 대신 deploy key만 허용하며, Gemini Flash를 쓰는 서비스는 1월 예상 비용을 미리 다시 계산해 두는 것이 가장 실용적입니다.
