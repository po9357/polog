---
title: "[2026-12-09] AI가 찾은 .NET 'NemesIIS'와 Copilot Fusion"
description: "AI 보조 연구로 발견된 .NET Framework 원격 코드 실행 취약점(CVSS 9.8)과 SQL Server 12월 대규모 패치, GitHub Copilot Fusion GA, Claude Code 2.1.340 권한 변경을 정리합니다."
pubDate: 2026-12-09
tags: ["AI", "데일리브리핑", "보안", "DotNet", "Copilot", "ClaudeCode"]
---

> **브리핑 기준일:** 2026년 12월 9일(KST) · AI 보조 취약점 발견('NemesIIS'), Microsoft 12월 정기 보안 업데이트, Copilot Fusion 정식 출시, Claude Code 2.1.340 권한 변경

## 1. 오늘의 AI 핵심 요약

`.NET Framework` ASP.NET을 IIS에서 운영 중이라면 오늘 AI 소식보다 **12월 8일 보안 업데이트 설치와 서버 재시작**을 최우선으로 진행해야 합니다.

1. **AI 보조 연구로 발견한 `.NET Framework` 원격 코드 실행 'NemesIIS' (긴급·상, 12/8)** — [CVE-2026-142748](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748)(CVSS 9.8)은 인증 없는 요청 하나로 서버에서 코드를 실행할 수 있는 취약점입니다. [Searchlight Cyber](https://www.slcyber.io/research/nemesiis)가 OpenAI 모델의 도움으로 발견했으며, Microsoft는 악용 가능성을 "More Likely"로 평가했습니다(공개 시점 기준 실제 악용은 미확인).
2. **SQL Server 12월 보안 업데이트 대량 배포 (상, 12/8)** — MSRC 조회 기준 12월 SQL Server 계열 CVE는 104건이며 그중 원격 코드 실행이 26건입니다. 예를 들어 [CVE-2026-67640](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-67640)(CVSS 8.8)은 낮은 권한으로 접속한 계정이 서버에서 코드를 실행할 수 있어, DB 접속 권한을 가진 에이전트나 MCP 서버가 있다면 함께 점검해야 합니다.
3. **Claude Code 2.1.340 권한 동작 변경 및 회귀 수정 (상, 12/8)** — `accept edits` 모드가 모든 `mv` 명령 전에 확인을 묻도록 바뀌었고([v2.1.340 릴리스 노트](https://github.com/anthropics/claude-code/releases/tag/v2.1.340)), 2.1.339의 주요 회귀 버그가 수정되었습니다. 해당 모드로 돌리는 headless·예약 작업이 멈추거나 실패할 수 있습니다.
4. **GitHub Copilot Fusion 정식 출시 (중, 12/8)** — 모델을 직접 고르지 않고 effort(Standard/High/Max)만 지정하면 턴마다 모델과 워크플로를 자동 선택합니다([GitHub 블로그](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)). 경쟁 단위가 단일 모델에서 모델 조합과 하네스(harness)로 옮겨가는 흐름을 보여 줍니다.
5. **Anthropic, 암호 해독 연구에 Claude 사용 금지 (중, 12/8)** — Claude로 널리 쓰이는 암호를 깨는 새로운 방법을 개발하는 행위가 [금지](https://claude.com/changelog/cyber-safeguards-cryptanalysis)되었습니다. 일반 암호화 구현과 결함 수정은 대상이 아니지만 Anthropic도 오탐 가능성을 인정하고 있습니다.

## 2. AI 산업 및 모델·보안 동향

### 2-1. NemesIIS 대응 (공식 발표 기준)

- **영향 범위:** MSRC 설명은 "런타임 컴파일(runtime compilation)을 허용하는 `.NET Framework` ASP.NET 애플리케이션"입니다. 다만 연구팀은 **직접 만든 사이트가 없는 기본 IIS + ASP.NET 설치에서도 취약점을 확인**했다고 밝혔으므로, 앱 구성을 근거로 패치를 미루지 않는 것이 안전합니다.
- **영향 없음:** `.NET 5` 이상, `.NET Core`(MSRC FAQ 기준)
- **조치 방법:** 해당 CVE의 `.NET Framework` 업데이트를 영향받는 모든 Windows 서버에 설치하고 **재시작**합니다.
- **완화 조치:** 연구팀은 Cloudflare·Akamai에 완화 방법을 전달했으나, WAF는 1차 방어일 뿐 패치를 대체하지 못합니다. 아직 비공개인 상세 기술 문서가 공개되면 공격 시도가 늘어날 수 있습니다.

| 서버 OS | `.NET Framework` | KB |
|---|---|---|
| Windows Server 2025 | 3.5, 4.8.1 | 5137282 |
| Windows Server 2022 | 4.8 / 4.8.1 | 5137287 / 5137284 |
| Windows Server 2019 | 4.7.2 / 4.8 | 5137290 / 5137289 |
| Windows Server 2016 | 4.6.2–4.7.2 / 4.8 | 5134786 / 5137295 |

출처는 [December 2026 cumulative update](https://learn.microsoft.com/en-us/dotnet/framework/release-notes/2026/12-08-december-cumulative-update)입니다. 연구팀은 영향 범위를 Windows Server 2012–2025로 표기했으나 MSRC 영향 제품 목록에는 2012/2012 R2가 포함되어 있지 않으므로, 해당 버전을 운영 중이라면 별도 확인이 필요합니다.

### 2-2. 같은 날 배포된 Microsoft 주요 패치

| 대상 | 내용 |
|---|---|
| SQL Server | CVE-2026-67640 기준 KB(CU / GDR): 2017 `5136062`/`5136063`, 2019 `5136060`/`5136061`, 2022 `5133578`/`5136059`, 2025 `5133577`/`5136058` (CVE마다 대상 버전 상이) |
| SQL Server ODBC 드라이버 | [CVE-2026-142744](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142744)(CVSS 8.8): **악성 서버에 접속한 클라이언트**에서 코드 실행. Windows 업데이트로 배포 |
| Copilot CLI (Windows) | [CVE-2026-132567](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132567)(CVSS 7.8): 1.0.60에서 수정. 구버전 고정 사용 여부 확인 |
| `.NET 10`·`11` | [서비스 업데이트](https://devblogs.microsoft.com/dotnet/dotnet-and-dotnet-framework-december-2026-servicing-updates/)(10.0.16 / 11.0.1). **`.NET 8`·`9`는 11/10 지원 종료** |
| Exchange Server | [CVE-2026-145693](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693): 실제 악용 확인. 자체 운영 중이면 즉시 확인 |

### 2-3. 그 밖의 산업 변화

| 중요도 | 내용 | 개발자 관점 |
|---|---|---|
| 중 | **Anthropic 암호 해독 제한** (12/8, 공식): Opus 5.5, Fable 5.2, Mythos 5.2에 적용. Opus 세션의 0.006% 미만에 영향 예상 | 보안·암호 라이브러리를 다루다 거절되면 `/feedback`으로 오탐 신고 |
| 중 | **[Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) GA** (12/8, 공식): `gemini-nano-banana-3`, 투명 PNG, 레이어 분리, 마스크 편집, 최대 8K([변경 이력](https://aistudio.google.com/docs/changelog)). 무료 티어 없음 | 앱 에셋 후처리를 줄일 수 있는 기능. 요금은 [가격표](https://aistudio.google.com/docs/pricing) 확인, 2.1 유지 |
| 중 | **[OpenRouter State of AI](https://openrouter.ai/state-of-ai/2026)** (공식 보고서): 에이전트로 분류된 API 키의 토큰 비중 79%(11월), 에이전트 요청 평균 86,200 토큰 vs 사람 약 3,500 토큰(10월). 비캐시 입력은 캐시 입력의 약 8배 가격 | 단일 플랫폼 자료이지만 **비용은 모델 단가보다 캐시 적중률**을 먼저 봐야 할 근거 |
| 하 | **Claude Managed Agents** [workload authorization grants](https://platform.claude.com/docs/en/release-notes/overview) 베타 (12/8, 공식): 에이전트가 시크릿 없이 자체 신원으로 OAuth MCP 서버 호출(신청제) | 에이전트 전용 신원(identity)으로의 전환 방향 |
| 하 | **국내:** 과기정통부·NIA 'AI 에이전트 마켓플레이스' 공개 (12/4, [전자신문 보도](https://www.etnews.com/20261204000248)) | MCP 도구·스킬 유통 경로로 주시할 만함 |

암호 해독 제한과 관련해 미시간대의 Paul Grubbs는 12월 8일 [에세이](https://web.eecs.umich.edu/~paulgrub/essay.html)에서 안전 우려는 정당하지만 논의 중인 제한이 공개 암호 연구에 "재앙(catastrophe)"이 될 수 있다고 반론을 제기했습니다. 일반 학술 연구가 거절된다는 동료 사례도 함께 언급했으나 이는 별도로 검증되지 않은 개인 증언입니다.

## 3. AI 개발 기술 트렌드

### 3-1. AI가 오래된 플랫폼의 취약점을 찾기 시작 (상)

애플리케이션 코드가 아니라 IIS·ASP.NET처럼 오래된 기반 소프트웨어의 논리 결함이 AI 보조 연구로 발견되었습니다. [OpenAI](https://openai.com/index/vulnerability-response-with-ai) 역시 이런 발견이 늘어날 것으로 전망하고 있습니다.

이제 "오래 써서 안전하다"는 가정이 약해졌으며, 패치 적용까지 걸리는 시간이 더욱 중요해졌습니다. 당장 IIS 서버 목록, OS·프레임워크 버전, 담당자, 재시작 가능 시간을 한 장으로 정리해 두는 것이 좋습니다.

### 3-2. 도구 설명을 필요할 때만 불러오기 (중)

MCP 도구와 스킬 설명이 컨텍스트를 상시 차지하지 않도록 필요 시점에만 로드하는 흐름이 확산되고 있습니다(공식 문서 기준).

- [IntelliJ IDEA router mode](https://www.jetbrains.com/help/idea/agentic-debugging.html)(2026.2+): `execute_tool` 하나만 노출하고 나머지는 스킬로 안내
- [Antigravity CLI 1.5.26](https://github.com/google-antigravity/antigravity-cli/releases/tag/v1.5.26): `agy acp`에서 클라이언트가 설정한 MCP 도구의 지연 로드(lazy load)를 기본값으로 적용
- [Copilot CLI 1.0.123](https://github.com/github/copilot-cli/releases/tag/v1.0.123): 스킬 정보가 예산을 넘어 잘리면 경고 표시(`SKILL_CHAR_BUDGET`)

실무에서는 서버를 많이 붙일수록 유리하지 않습니다. 지연 로드 환경에서는 도구 이름과 설명이 모호하면 아예 선택되지 않을 수 있으므로 메타데이터 품질이 중요합니다.

### 3-3. MCP에도 OpenTelemetry 지원 (중, TypeScript)

[MCP TypeScript SDK 2.5.0](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0)(12/8, 공식)은 `openTelemetry: true` 옵션으로 MCP 요청의 span과 소요 시간 메트릭을 내보냅니다(기본값 off).

```typescript
const server = new McpServer(
  { name: 'orders', version: '1.0.0' },
  { openTelemetry: true }, // 별도로 OpenTelemetry SDK 등록 필요
);
```

- **정보 유출 주의:** `NodeSDK` 기본 propagator는 **baggage를 제3자 MCP 서버에도 전송**합니다. trace context만 보내려면 `W3CTraceContextPropagator`만 등록해야 합니다.
- 도구 인자와 결과는 span에 남지 않지만 **오류 메시지와 resource URI는 기록**됩니다.
- `structuredContent`만 반환하던 도구에는 text block이 자동 추가됩니다. 기존 동작을 유지하려면 `content: []`를 명시합니다.

### 3-4. Agent Framework .NET 1.29.0 (중)

[Agent Framework .NET 1.29.0 릴리스 노트](https://github.com/microsoft/agent-framework/releases/tag/dotnet-1.29.0)의 주요 변경 사항은 다음과 같습니다.

- **Breaking Change:** `net8.0`·`net9.0` 에셋이 제거되었습니다. 기존에 지원하던 패키지의 `netstandard2.0`·`net472`는 유지됩니다.
- **A2A Agent RC 진입:** [A2A Agent for .NET](https://devblogs.microsoft.com/agent-framework/a2a-agent-for-net-reaches-release-candidate/)이 Release Candidate에 도달했으며, 원격 에이전트 접속 시 허용 호스트를 지정할 수 있습니다.

```csharp
var allowedHosts = new[] { "contract-review.contoso.com" }; // C# 7.3 호환 표기
AIAgent agent = await agentCardResolver.GetAIAgentAsync(allowedHosts);
```

- GitHub Copilot 연동 패키지가 `Microsoft.Agents.AI.Copilot`으로 교체되었습니다. `.NET Framework` 프로젝트는 사용하는 패키지별 타깃을 NuGet에서 확인해야 합니다.

## 4. AI 개발 도구 업데이트

| 도구 | 변화 | 실무 영향 | 중요도 |
|---|---|---|---|
| [Claude Code 2.1.340](https://github.com/anthropics/claude-code/releases/tag/v2.1.340) (12/8) | ① `accept edits`가 모든 `mv` 전에 확인 ② auto 모드는 안전 검사에 걸린 브라우저·시뮬레이터 MCP 동작을 **allow 규칙이 있어도 차단** ③ Windows Bash의 백슬래시 처리를 Git 방식으로 변경 | Windows 경로를 쓰는 스크립트·훅 확인 필요 | 상 |
| Claude Code 2.1.340 수정 사항 | 2.1.339에서 일부 플러그인이 꺼지던 회귀, 훅이 바꾼 동작을 auto 모드가 거절하던 문제, **중단된 `grep`·`diff`가 "결과 없음"으로 보고되던 문제**, Windows Python MCP 서버 멈춤 수정 | 2.1.339 사용자는 업데이트 권장. 대형 저장소의 "없음" 판정은 재확인 | 상 |
| [Copilot Fusion](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) GA (12/8) | Single / Cascade(저가 모델 → 판정 → 강한 모델 보정) / Critique(다른 계열 모델 비평). 전 요금제 지원, 관리자 모델 제한 가능 | 아래 5장 논쟁 2 참고 | 중 |
| [Copilot CLI 1.0.123](https://github.com/github/copilot-cli/releases/tag/v1.0.123) | `/settings`에서 programmatic tool calling 선택(기본 off, 재시작 필요), 스킬 잘림 경고 | 스킬이 많으면 경고 확인 | 중 |
| [OpenCode 2.4.6](https://github.com/anomalyco/opencode/releases/tag/v2.4.6) | 원격 접속·페어링·터널을 조직 정책(`experimental.server.pair`)으로 차단 | 사내 배포 시 검토 | 하 |
| [Gemini CLI 0.73.0](https://github.com/google-gemini/gemini-cli/releases) | 확장 설치 동의에 전체 내용 포함, MCP OAuth origin 검사 | 보안 수정 위주 | 하 |

> **React Native·모바일 개발자 주의:** [`@mobilenext/mobile-mcp` 0.0.51 미만](https://github.com/advisories/GHSA-7fcv-4hr6-54fw) 버전은 `--port`(SSE) 실행 시 **같은 네트워크의 누구나 인증 없이** 연결된 기기의 화면 캡처, 앱 설치, 입력 주입이 가능했습니다. 기본 `stdio` 모드는 영향이 없습니다.

**커뮤니티 제보 이슈 (미검증):**
- Windows Defender가 `%USERPROFILE%\.claude`의 세션 기록을 검사하면서 CPU를 과도하게 사용한다는 [제보](https://github.com/anthropics/claude-code/issues/115046)가 올라왔습니다. 원인 확인 전에 Defender 예외를 등록하는 것은 권장되지 않습니다.
- Codex 0.174.0의 긴 세션에서 프롬프트 캐시가 반복해서 빗나간다는 [제보](https://github.com/openai/codex/issues/66208)가 있습니다. 사용량이 급증했다면 `cached_tokens`를 확인해 보세요.

한편 Codex 0.175·0.176은 알파 빌드만 공개되었고, Aider·Continue는 새 릴리스가 없었습니다.

## 5. 개발자 실무 경험 및 커뮤니티 논쟁

### 논쟁 1. "로컬 모델로 충분한가" — 실측 사례 추가 (중)

[Klabbet 블로그 글](https://blog.klabbet.com/2026/12/07/local-llm-development-is-here/)(12/7, [HN](https://news.ycombinator.com/item?id=50806994) 195점·댓글 227)은 프론트엔드와 백엔드가 포함된 단일 작업을 로컬 모델과 클라우드 모델로 비교했습니다.

| 항목 | Qwen4 35B A3B (로컬) | GPT Terra 6.1 |
|---|---|---|
| 계획 | 4분 30초 | 5분 |
| 구현 | 89분 | 58분 |
| 재지시 | 10회 | 4회 |
| 리뷰 지적 | 2건(보안) | 0건 |
| 직접 비용 | 약 $6,000 노트북 | 약 $2 |

- **작성자 해석:** 단순 코드 생성보다 **요구사항의 빈칸을 채우는 능력**에서 차이가 컸습니다. 계획은 상위 모델, 구현은 로컬 모델로 분리하는 대안을 제시했으나 분리 방식의 효과는 직접 측정하지 않았습니다.
- **커뮤니티 반론:** 단색 이미지로 테스트해 "180도 회전해도 같다"고 결론 낸 실패 사례, 인건비를 고려하면 약한 모델이 오히려 손해라는 의견, TDD·lint 게이트가 있다면 쓸 만하다는 의견이 엇갈렸습니다. 리뷰 도구가 GPT 기반이라 편향 가능성이 있다는 점은 작성자도 인정했습니다.
- **실무 판단:** 코드 반출이 금지된 환경이라면 시험할 가치가 있습니다. 비용 절감이 목적이라면 재지시에 드는 시간까지 함께 계산해야 합니다.

### 논쟁 2. "모델 선택을 라우터에 맡길 것인가" (중)

GitHub가 Copilot Fusion 출시와 함께 인용한 Artificial Analysis Coding Agent Index v2.1(12/4) 수치를 두고 [HN](https://news.ycombinator.com/item?id=50811663)(132점·댓글 91)에서 논의가 이어졌습니다.

| 에이전트 | 점수 | 작업당 비용 | 시간 |
|---|---|---|---|
| Copilot Fusion Max | 60 | $4.13 | 30분 |
| Antigravity CLI, Gemini 4 Neon (xhigh) | 59 | $6.86 | 31분 |
| Claude Code, Fable 5.2 (xhigh) | 58 | $15.47 | 53분 |
| Claude Code, Opus 5.5 (max) | 58 | $12.61 | 66분 |

- **주목할 설계 교훈 (GitHub 발표):** 중간에 모델을 바꾸면 대화 기록이 다시 과금되므로 루트 모델 하나를 유지하고, 판정·비평 모델은 읽기 전용으로만 활용합니다. 또한 여러 턴의 대화형 작업에서는 어떤 다중 모델 워크플로도 최고 단일 모델을 넘지 못했다고 밝혔습니다.
- **커뮤니티 반응:** 어떤 모델이 쓰였는지 불투명하고 작업을 끝까지 완수하지 않는다는 불만과, 모델 선택 부담이 사라져 편하다는 호평이 공존합니다. effort를 낮춘 단일 모델이 더 저렴하다는 지적도 나왔습니다.
- **실무 판단:** 점수 차이는 1–2점에 불과하며 비교 대상 대부분이 최고 effort 설정입니다. 일상 작업의 비용과 품질을 그대로 대변하지 않으므로, 같은 작업 5개를 고정 모델과 Fusion으로 직접 돌려 비교해 보는 편이 정확합니다.

### 논쟁 3. "만들 수 있는 게 늘었는데 더 지친다" (하–중)

[Ask HN: I'm burned out](https://news.ycombinator.com/item?id=50808749)(528점·댓글 288)에서는 에이전트 덕분에 아이디어를 쉽게 구현할 수 있게 되었지만 빠른 변화를 따라가기 어렵고 주의가 흩어진다는 호소가 큰 공감을 얻었습니다. 댓글에서는 관심 주제를 2–3개로 줄이기, 업무 시간 제한, 화면 없는 하루 보내기, 증상이 심할 경우 전문가 상담 등이 대처법으로 제시되었습니다. 팀 차원에서는 동시에 돌리는 에이전트 수를 **사람이 직접 검토할 수 있는 수준**으로 제한하는 기준이 필요합니다.

## 6. 개발자 추천 · Skills / Plugins / MCP

### [IntelliJ IDEA agent debugger + `ij-debugger` skill](https://www.jetbrains.com/help/idea/agentic-debugging.html) (공식, Java/JVM)

에이전트가 소스와 로그만 보고 실행 중 변수 값을 추측하는 문제를 줄여 주는 도구입니다. 중단점(breakpoint)·로그포인트(logpoint) 설정, 스텝 실행, 스택·변수·스레드 덤프 확인, 식 평가를 지원합니다.

- **지원 환경:** Claude, Codex, Junie 등 MCP 클라이언트. 디버거 도구는 **2026.1.3+**, 라우터 모드는 **2026.2+**
- **설정 방법:**
  1. `Debugger MCP Toolset` 플러그인 활성화 확인(번들, 기본 켜짐)
  2. IDE의 MCP Server를 켜고 클라이언트 연결 후 재시작
  3. `Settings | AI | Skills` → Bundled skills의 `ij-debugger` → `Claude Agent (Global)` 또는 `Codex (Global)`로 설치(AI Assistant 플러그인 필요)
- **사용 예시:** `/ij-debugger 대소문자만 다른 이름이 중복으로 걸리지 않아. Owner.getPet()에 breakpoint를 걸고 원인을 찾아. 코드는 수정하지 마` (Codex에서는 `$ij-debugger`)
- **장단점 및 난이도:** `System.out` 추가 후 재빌드하는 반복 작업이 줄어들지만, IDE가 켜져 있어야 하므로 CI에서는 활용하기 어렵습니다. 난이도는 하–중이며, IDE 및 플러그인 요금 조건은 별도 확인이 필요합니다.
- **보안 주의:** 에이전트가 **변수 값을 바꾸고 식을 실행**하며 로컬 프로세스에 연결(attach)할 수 있습니다. 운영 데이터나 실제 자격 증명이 포함된 프로세스에는 연결하지 마세요. 변수 값이 모델 제공사로 전송될 수 있습니다.

## 7. 오늘의 AI 개발 꿀팁

### 팁 1. 업데이트 후 멈춘 headless 작업: `mv`만 명시적으로 허용 (Claude Code)

GitLab CI나 예약 실행에서 `accept edits` 모드를 사용했다면 2.1.340부터 `mv` 명령에 allow 규칙이 필요합니다([릴리스 노트](https://github.com/anthropics/claude-code/releases/tag/v2.1.340), [CLI 레퍼런스](https://code.claude.com/docs/en/cli-reference)). 공식 문서 기준 예시이며 환경에 따라 옵션 확인이 필요합니다.

```bash
claude -p "src 폴더의 파일 이름을 규칙에 맞게 정리해" \
  --permission-mode acceptEdits \
  --allowedTools "Bash(mv *)"
```

- `Bash(mv *)`는 **어떤 경로의 파일이든** 옮길 수 있으므로 일회용 runner나 컨테이너에서만 사용하세요.
- 파일 이동이 필요 없는 job에는 추가하지 말고, 잠긴 CI 환경에서는 [`dontAsk` 모드](https://code.claude.com/docs/en/permission-modes)도 검토할 만합니다.
- Windows PowerShell 도구에서는 규칙 형식이 다를 수 있으므로 별도 확인이 필요합니다.

### 팁 2. 패치 영향 목록을 에이전트로 만들기 (읽기 전용)

```text
이 저장소들에서 IIS에 배포되는 .NET Framework ASP.NET 프로젝트를 찾아.
.csproj의 TargetFrameworkVersion, web.config, .gitlab-ci.yml의 배포 대상 서버를 근거로
표(프로젝트 | Framework 버전 | 배포 서버 | 근거 파일:줄)를 만들어.
파일은 수정하지 마. 확인하지 못한 항목은 "미확인"으로 남겨.
```

저장소에 없는 서버(수동 배포, 사내 설치 제품)는 누락되므로 **서버 목록의 최종 기준은 인프라 인벤토리**여야 합니다. 또한 취약점이 플랫폼 레벨에 있으므로 "대상 아님" 판정만으로 패치를 건너뛰어서는 안 됩니다.

## 8. 주목할 AI 개발 워크플로

### "가설 → 실행 증거 → 회귀 테스트" 디버깅 (Java, 난이도 중)

1. 에이전트가 원인 가설 2–3개를 제시
2. `ij-debugger`로 **로그포인트·중단점을 걸어 실제 값으로 가설을 탈락**
3. 원인을 재현하는 **실패하는 JUnit 테스트**를 먼저 작성
4. 수정 후 테스트 통과 확인
5. GitLab CI에서 Maven/Gradle 테스트가 최종 판정, 사람이 diff 승인

그럴듯한 설명 대신 실제 실행 값이 근거가 된다는 점이 핵심입니다. 보완 도구로 JetBrains의 [Hibernate Debugger](https://blog.jetbrains.com/idea/2026/12/stop-grepping-sql-logs-ask-the-hibernate-debugger-instead/)(Ultimate 2026.3 플러그인, 12/7)를 함께 쓰면 캡처한 쿼리 정보로 에이전트의 제안을 검증할 수 있습니다. 공개된 정량 측정치는 없으나 추측성 수정과 재빌드 감소가 기대됩니다. `.NET Framework` 팀이라면 "증거 → 실패 테스트 → 수정" 순서만 가져오고 값은 Visual Studio에서 직접 확인해 전달하면 됩니다.

## 9. 오늘 바로 시도해 볼 것 (5–15분): NemesIIS 패치 확인

개발 PC 또는 점검 권한이 있는 서버에서 Windows PowerShell 5.1을 열어 읽기 전용으로 패치 여부를 확인합니다.

1. 설치된 업데이트 조회

```powershell
Get-HotFix | Where-Object HotFixID -in 'KB5137282','KB5137284','KB5137285','KB5137286','KB5137287','KB5137288','KB5137289','KB5137290','KB5137295','KB5137297','KB5137299','KB5134786','KB5138063' | Format-Table HotFixID, InstalledOn
```

2. 마지막 부팅 시각 확인

```powershell
(Get-CimInstance Win32_OperatingSystem).LastBootUpTime
```

3. [공식 KB 표](https://learn.microsoft.com/en-us/dotnet/framework/release-notes/2026/12-08-december-cumulative-update)에서 내 OS와 프레임워크 버전에 맞는 KB인지 대조합니다.

해당 KB와 설치일이 표시되고, 부팅 시각이 설치 이후여야 정상 적용된 상태입니다. 결과가 비어 있으면 Windows Update 기록도 함께 확인하세요(표에 있는 OS 단위 KB, 예: 5139776은 `Get-HotFix` 목록에 나타나지 않는 것이 정상입니다). 실제 설치는 변경 관리 절차를 따르고 검증 서버에서 먼저 확인하는 것을 권장합니다.

## 10. 앞으로 주목할 이슈

| 일정 | 내용 | 구분 |
|---|---|---|
| **12/11** | OpenAI `gpt-5`·`o3` 계열 종료([deprecations](https://developers.openai.com/api/docs/deprecations)) | 확정 |
| 12/14 | GitHub Copilot [일부 모델 제거](https://github.blog/changelog/2026-11-13-upcoming-deprecation-of-selected-github-copilot-models-in-december/) | 확정 |
| 12/15 | '모두의 AI' 출시, `gemini-4-argon` 자동 라우팅 | 확정 |
| 12/15–16 | QCon AI New York | 확정 |
| 12/17 | Claude Desktop이 게이트웨이 설정 4개(`chatTabEnabled` 등)를 더 이상 받지 않음([v2.1.340](https://github.com/anthropics/claude-code/releases/tag/v2.1.340)) | 확정 |
| 12/30 | Copilot 리뷰 과금 기본값 변경 | 확정 |
| 미정 | NemesIIS 상세 기술 문서 공개 | 예고 |
| 12월 중 | AI기본법 개정안 공청회 | 예상 |
| 2027-01-22 | Claude Opus 4.5 API 종료 | 확정 |

계속 추적할 항목으로는 NemesIIS 실제 악용 여부, 암호 연구 제한을 둘러싼 정부 논의, Copilot CLI의 [Windows 플러그인 훅 버그](https://github.com/github/copilot-cli/issues/5621)(12/9 기준 미해결)가 있습니다.

---

**오늘 개발자가 가장 주목해야 할 변화:** AI가 결함을 찾는 속도가 우리가 오래 믿어 온 기반 소프트웨어까지 닿았습니다. 오늘은 새 모델을 비교하기보다 ① IIS에서 `.NET Framework`를 돌리는 서버를 모두 찾아 업데이트하고 재시작하고 ② SQL Server와 ODBC 클라이언트의 12월 패치 일정을 잡고 ③ 에이전트와 MCP 서버가 어떤 계정으로 DB와 기기에 접속하는지 확인하는 것이 우선입니다. 도구 쪽에서는 Claude Code를 2.1.340으로 올리되 `mv` 권한 변경으로 자동화가 멈추지 않는지 한 번 점검해 두면 충분합니다.
