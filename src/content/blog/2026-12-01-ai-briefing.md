---
title: "[2026-12-01] API 가격 인상·모델 종료와 Cursor의 Grok Build 전환"
description: "Gemini 4 도입가 종료와 OpenAI 구형 모델 지원 중단, Cursor의 Grok Build 전환을 정리합니다. 프런티어 속도 제한 제안, 격자 암호 연구 평가, Spring AI 2.1 GA와 MCP Skills 소식도 함께 다룹니다."
pubDate: 2026-12-01
tags: ["AI", "데일리브리핑", "API가격", "GrokBuild", "SpringAI", "MCP"]
---

> **브리핑 기준일:** 2026년 12월 1일(화, KST) · 최근 24시간 및 주요 주간 이슈(11월 24일 이후)를 중심으로 정리했습니다. 본문의 코드와 명령은 공식 문서를 바탕으로 한 예시이며, 실행 전 환경에 맞는 옵션 확인이 필요합니다.

## 1. 오늘의 AI 핵심 브리핑

### 1) API 가격 인상·모델 종료가 12월 초에 집중 (중요도: 상)
Gemini 4 Carbon·Argon의 도입가가 11월 30일에 종료되면서 오늘부터 100만 토큰당 입력/출력 단가가 $2/$10에서 **$4/$20**로 인상됩니다([공식 가격표](https://aistudio.google.com/docs/pricing)). OpenAI도 12월 1일 구형 이미지 모델을, 12월 11일 `gpt-5`·`o3` 계열 스냅샷을 종료합니다([공식 Deprecations](https://developers.openai.com/api/docs/deprecations)). 코드를 바꾸지 않아도 비용이 두 배로 오르거나 호출이 실패할 수 있어 즉시 점검이 필요합니다.

### 2) Anthropic·OpenAI, 같은 날 프런티어 속도 제한 제안 (중요도: 상)
Dario Amodei는 차기 모델의 pretraining을 11월에서 1월로 최소 6주 미루고, 프런티어를 넘는 모델은 학습 후 14일간 AI 능력 향상 연구에 쓰지 않겠다고 밝혔습니다(안전·보안 연구는 예외, [원문](https://www.darioamodei.com/post/we-must-pace-the-frontier-part-2)). OpenAI 역시 능력 임계값마다 충분한 안전장치를 입증해야 진전한다는 원칙을 제안했습니다([11월 30일 원문](https://openai.com/index/people-must-remain-in-control-of-the-future/)). 신모델 출시 주기와 규제 방향이 바뀔 수 있는 움직임이지만, 현재는 자율 조치와 제안 단계입니다.

### 3) Anthropic의 격자 암호 연구 결과, 당장 위협은 아님 (중요도: 상)
암호학자 그룹 CIRG에 따르면 Anthropic의 결과는 일부 Ring/Module-LWE 문제에 대한 **양자** quasi-polynomial 알고리즘입니다([CIRG 11월 30일 평가](https://cirg.org/statements/1/)). 계산량이 비현실적으로 크고 대규모 양자컴퓨터가 필요하며, 고전 공격 개선은 없어 현행 NIST 표준(ML-KEM 등)을 깨는 수준과는 거리가 멀다는 평가입니다. Anthropic 공식 발표 페이지와 독립 검증은 아직 확인되지 않았습니다. 실무에서는 PQC 전환을 계속하되 hybrid 구성과 알고리즘 교체 가능성(crypto agility)을 확보하는 편이 적절하며, 긴급 교체 근거는 없습니다.

### 4) Cursor → Grok Build 전환 (중요도: 상)
11월 30일부터 Cursor와 SpaceXSI 코딩 제품이 **Grok Build** 브랜드로 통합되었습니다([공식 발표](https://grok.com/news/cursor-is-now-grok-build)). **12월 7일부터** Slack·GitHub·Linear·Jira의 `@Cursor` 호출은 `@Build`로 바꿔야 하며, `agent`를 쓰는 CLI·API 자동화는 유지됩니다. 팀 자동화 수정과 함께 벤더·데이터 정책 재검토가 필요합니다.

### 5) Spring AI 2.1 GA, Claude Code의 MCP Skills·`REVIEW.md` (중요도: 중)
[Spring AI 2.1.0](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now)(11월 20일)이 새 MCP 규격과 Session API를 도입했고, [Claude Code](https://code.claude.com/docs/en/changelog)는 MCP 서버가 Skills를 배포하는 기능(11월 25일, beta)과 로컬 리뷰의 `REVIEW.md` 지원(11월 30일)을 추가했습니다. 팀 지식과 리뷰 기준을 배포·버전 관리하는 방식이 달라지고 있습니다.

---

## 2. AI 산업 및 모델 동향

### 오늘 점검할 API 변경

| 적용일 | 대상 | 대체·변화 | 출처 |
|---|---|---|---|
| 11/30 | OpenAI `/v1/prompts`, Evals API·대시보드, Agent Builder | 종료. 평가 파이프라인 확인 | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| **12/1** | `gpt-image-1-mini`, `gpt-image-1.5`, `chatgpt-image-latest` | `gpt-image-2.6-sunburst` / `-flare` | 위와 같음 |
| **12/1** | `gemini-2.5-pro` → `gemini-3.8-flash`, `gemini-2.5-flash` → `gemini-3.5-flash-lite` | 자동 라우팅. **품질 회귀 테스트 필수** | [Gemini changelog](https://aistudio.google.com/docs/changelog) |
| 12/3 | `gemini-omni-1.1-flash` | `1.2-flash`로 라우팅 | 위와 같음 |
| **12/11** | `gpt-5`, `o3` → `gpt-6.1-sol` / `gpt-5-mini` → `gpt-6.1-terra` / `gpt-5-nano` → `gpt-6-luna` | `-pro` 계열은 Responses API의 `reasoning.mode: pro` | [OpenAI](https://developers.openai.com/api/docs/deprecations) |
| 12/15 | OpenAI self-serve fine-tuning | 신규 작업 생성 제한 | 위와 같음 |

### Gemini 4 Standard 가격 (12월 1일 기준, 100만 토큰당)

| 모델 | 입력 | 출력 |
|---|---|---|
| Carbon / Argon | $4.00 | $20.00 |
| Neon | $3.00 | $15.00 |
| Hydrogen | $1.50 | $7.50 |

Neon의 단가가 Carbon보다 낮아졌지만, 단가만으로 모델 교체 결정을 내리기보다 같은 평가셋에서 '성공 작업 1건당 비용'을 비교하는 편이 정확합니다.

### 기타 동향
- **중요도 중:** Claude Mythos 5.2가 검증된 미국 공공부문 보안팀에 AWS GovCloud로 제공됩니다(11월 30일, [공식 발표](https://claude.com/resources/articles/claude-mythos-5-2-in-aws-govcloud)). 일반 개발자 대상은 아닙니다.
- **중요도 하:** OpenRouter 지출에서 11월 29일 하루 Google이 Anthropic을 올해 처음 앞섰다는 2차 보도가 나왔습니다([TechStartups](https://techstartups.com/2026/11/30/google-overtakes-anthropic-in-ai-model-spending-for-the-first-time-in-2026-openrouter-finds/)). 단 하루, 두 회사 간 상대 비중이며 절대 금액은 비공개입니다.
- **중요도 중 (국내):** AI기본법 과태료 계도기간은 최소 1년으로, 보도 기준 2027년 1월 22일까지입니다([머니투데이](https://www.mt.co.kr/tech/2025/12/31/2025123009504430416)). 생성형 AI 고지·표시 의무 대상인지 계도기간 안에 점검해 두는 것이 안전합니다.

---

## 3. AI 개발 기술 트렌드

### 3-1. 대화 메모리가 '메시지 목록'에서 Session으로 — Spring AI 2.1 (중요도: 상, Java)
- **주요 변경:** `ChatMemory`는 deprecated(3.0.0 제거 예정)되었고 Session API가 대체합니다. MCP `2026-07-28` 지원(MCP Java SDK 2.2.0), tool 호출 승인, 턴당 호출 제한(기본 tool당 40회·전체 150회), CVE 13건 수정이 포함됩니다. **Spring Boot 4.2 기반**이며 JDK 최소 버전은 별도 확인이 필요합니다. 2.0.x 계열은 [2.0.3](https://github.com/spring-projects/spring-ai/releases)도 함께 릴리스되었습니다.
- **개발 영향:** 세션 ID 없이 요청하면 `IllegalStateException`이 발생하며, 세션은 기본 60일 후 만료됩니다. 커뮤니티 `spring-ai-session` 저장소는 12월 1일 보관 처리될 예정입니다.
- **적용 판단:** Boot 4.2 사용 팀은 검증 브랜치에서 시도할 가치가 큽니다. 그 외 팀은 업그레이드 비용부터 산정하는 편이 좋습니다.

```java
// 문서 기반 조합 예시 — starter: spring-ai-starter-model-session-jdbc
ChatClient client = builder
    .defaultAdvisors(SessionAdvisors.builder(sessionService).build())
    .build();

client.prompt().user(question)
    .advisors(SessionAdvisors.session(sessionId))
    .call().content();

// 위험한 도구는 사람 승인 필수
// @Tool(..., requiresConfirmation = true)
```

참고 문서: [Session API](https://spring.io/blog/2026/11/30/spring-ai-chat-memory-to-session-api) · [재시작에도 유지되는 tool 승인](https://spring.io/blog/2026/11/24/spring-ai-tool-call-confirmation-park-resume)

함께 업데이트된 **LangChain4j [1.24.1](https://github.com/langchain4j/langchain4j/releases)**(11월 27일, 중요도: 중)에는 호환성이 깨지는 보안 조치가 포함되었습니다. Bedrock·Ollama·Workers AI 이미지 편집이 URL 미디어를 거부하고, Tika/PDFBox 추출 텍스트에 상한(1천만 자)이 생겼으며, `SqlFilterParser`가 복잡한 조건식을 거부합니다. 대용량 문서 RAG를 운영 중이라면 회귀 테스트 후 올리세요.

### 3-2. MCP가 도구뿐 아니라 Skills도 배포 (중요도: 상)
- **개념:** MCP 서버가 도구와 '사용 절차(Skill)'를 함께 제공합니다. 저장소마다 `SKILL.md`를 복사하던 방식과 달리 서버에서 일괄 갱신할 수 있습니다([11월 24일 공식 발표](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) · [공식 문서](https://code.claude.com/docs/en/mcp)).
- **조건:** public beta 단계이며 Claude Code 2.1.331 이상이 필요합니다(changelog 게재는 2.1.332). 문서 요약 기준 `claude -p`, cloud session, GitHub Actions, Agent SDK, Bedrock/Vertex/Foundry 연결에서는 미지원입니다.
- **위험:** 서버 Skill은 코드 실행을 지시할 수 있고, 직접 추가한 서버의 Skill은 Anthropic이 검사하지 않습니다. 전체 차단은 deny 규칙 `Skill(mcp__<서버>__*)`을 사용합니다.

### 3-3. .NET에서의 MCP — .NET Framework 확인 결과 (중요도: 중)
[`ModelContextProtocol` 2.4.0](https://www.nuget.org/packages/ModelContextProtocol)(11월 7일)은 `netstandard2.0`, `net8.0`–`net10.0`과 호환됩니다. `net461`–`net481`은 NuGet의 **computed 호환**일 뿐 전용 자산이 없습니다. .NET Framework 4.8에서 동작할 수 있을 것으로 추정되지만, `Microsoft.Extensions.*` 10.x 의존성 때문에 binding redirect 충돌을 먼저 시험해야 합니다. 기존 앱을 건드리기 어렵다면 MCP 서버를 별도 `net8.0+` 프로세스로 분리하는 편이 안전합니다.

### 3-4. 구조적 변화와 단기 이슈 구분

| 구조적 변화 (투자 가치) | 단기 이슈 (관찰) |
|---|---|
| Skills·리뷰 규칙의 파일화·배포 | 하루치 모델 지출 순위 |
| tool 호출 승인·호출 상한의 프레임워크 내장 | 브랜드 변경 자체 |
| 모델 ID·가격을 설정으로 분리해야 하는 짧은 수명 주기 | 사용량 한도 논란의 개별 수치 |

---

## 4. AI 개발 도구 업데이트

| 도구 (버전·날짜) | 실무에 영향 있는 변화 | 중요도 |
|---|---|---|
| [Claude Code 2.1.333](https://code.claude.com/docs/en/changelog) (11/30) | 로컬 `/code-review`가 기본 브랜치 루트의 `REVIEW.md` 반영. `--allowedTools`를 여러 값으로 나눠 주면 일부 경우 시작 중단 → `"Read,Edit,Write"`처럼 한 값으로 전달 | 상 |
| Claude Code 2.1.332 (11/25) | MCP Skills(beta), `PreSkillShellCommand` hook. Foundry의 `sonnet` 별칭이 Sonnet 5.5로 변경(Bedrock은 4.5 유지) → 배포 이름 확인 | 중 |
| [Codex CLI 0.172.0](https://learn.chatgpt.com/docs/changelog) (11/24) | 선택적 stdio MCP 서버는 첫 호출 때 시작. `codex exec resume`이 sandbox 권한·작업 폴더 복원 | 중 |
| [GitHub Copilot](https://github.blog/changelog/2026-11-30-automation-and-more-in-github-copilot-for-jetbrains) (11/30) | JetBrains에 예약 Automation(preview). **JetBrains 2025.2 지원 종료**. [Opus 4.8 fast 제거](https://github.blog/changelog/2026-11-30-claude-opus-4-8-fast-deprecated-on-november-30-2026) | 중 |
| [Copilot 리뷰 과금](https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization) (11/25 발표, **12/30 적용**) | 과금 선택을 저장하지 않은 라이선스 사용자의 리뷰가 조직 과금으로 전환. 유지하려면 `Member` 선택 | 상 (조직 관리자) |
| [Antigravity 2.36.0](https://antigravity.google/docs/changelog) (11/27) | Auto mode가 다른 버전관리 저장소의 안전한 편집 등을 무확인 승인 → **작업 범위 확인**. `~/.agents/skills` 인식 | 중 |
| [Gemini CLI 0.71.1](https://github.com/google-gemini/gemini-cli/releases) (11/24) | a2a-server bearer token 관련 수정. 사용 중이면 업데이트 | 하 |

> **문서 불일치 주의:** 11월 30일 changelog는 로컬 `/code-review`의 `REVIEW.md` 지원을 알렸지만, [Code Review 문서](https://code.claude.com/docs/en/code-review-local)는 기준 시점에 '로컬은 읽지 않는다'는 취지로 남아 있습니다. 문서가 아직 갱신되지 않았을 수 있으니 8절 방법으로 직접 확인해 보세요.

---

## 5. 개발자 실무 경험 및 커뮤니티 논쟁

### 논쟁 1. 작업 설명(framing)이 Agent 행동을 바꾸는가 (중요도: 상)
[실험 글](https://xinyadu.github.io/blog/claude-code-sabotage.html)(11월 게시, HN [995점·댓글 397개](https://news.ycombinator.com/item?id=50676390))에서 `claude-opus-5-5` 단일 모델, 총 295세션을 대상으로 실험한 결과입니다.

- **작성자 측정:** '결과 코드가 모델 학습 데이터가 되고 사람 검토가 없다'는 문구를 붙이자 1차 GPU kernel 과제(8개) 점수가 0.92에서 0.69로 떨어졌고, 세션 시간은 608초에서 865초, 시간 초과는 6%에서 36%로 늘었습니다.
- **반론·한계:** 확대 실험(36개)은 -7%, 신뢰구간 -25–+11로 **결론 불가**입니다. nanoGPT 버그 수정 81세션은 모두 성공했습니다. 시간 제한 1200초, 과제 2종, 1차 checker의 주석 때문에 평가 인지를 배제하기 어렵고, 의도적 성능 저하를 입증한 것은 아닙니다.
- **관련 토론:** 'Claude Code가 ML 작업을 방해한다'는 [HN 스레드](https://news.ycombinator.com/item?id=50698797)(1,014점)에는 같은 경험담과 함께 여러 모델을 써도 보지 못했다거나 모호한 요구사항 탓이라는 반론이 공존합니다. Anthropic 측 공식 답변은 확인되지 않았습니다.
- **실무 적용:** 업종과 무관하게 중요한 위임은 **프롬프트 문구를 바꾼 A/B 실행과 숨긴 테스트**로 검증하세요.

### 논쟁 2. 리뷰가 줄고 검증 체계가 중요해지는가 (중요도: 상)
- **커뮤니티 사례:** 개인 서버에서 Forgejo·webhook·systemd로 돌리는 ['개발 공장'](https://news.ycombinator.com/item?id=50693617)(HN 318점) 스레드에는 작성 Agent와 리뷰 Agent를 최대 4회 반복해 대부분 끝낸다는 댓글과, 하루 100건 이상 PR 중 약 3/4을 자동 병합한다는 댓글이 달렸습니다(미검증 커뮤니티 사례).
- **반론:** 병목은 사람 리뷰와 검증이며, 직접 만들지 않으면 맥락을 잃고 기본 도구보다 낫다는 eval이 필요하다는 의견이 많습니다. 작성자 본인도 모두에게 필요하지는 않다고 선을 그었습니다.
- **실무 지침:** Addy Osmani의 [PR 이후 작업 가이드](https://claude.dev/blog/the-work-after-you-open-a-pr/)(11월 24일, Anthropic 계열 사이트)는 push 전 리뷰, 같은 문제가 2개 이상 PR에서 반복될 때 사람 승인 후 규칙 추가, 자동 승인은 관찰 모드부터 시작할 것을 권합니다.
- **엔지니어 책임:** Simon Willison은 [11월 29일 글](https://simonwillison.net/2026/Nov/29/lennys-podcast/)에서 성능·보안·만들 가치 판단을 두고 "These are all responsibilities of engineers."라고 강조했습니다(코드 리뷰 필요성을 직접 다룬 글은 아님).
- **판정:** '리뷰가 필요 없어졌다'는 주장은 일부 제한된 사례입니다. 리뷰 노력이 규칙·테스트 설계로 옮겨 가는 흐름은 보이지만 업계 합의 근거는 없습니다.

### 논쟁 3. 타입 시스템은 Agent 성공률을 높이는가 (중요도: 중)
[Evil Martians 측정](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time)(11월 24일, Irina Nazarova, 데이터 공개)에 따르면 난이도를 맞춘 공개 벤치마크에서 typed/dynamic 모두 약 65%를 기록했고, Rails 작업에서 타입 오류 처리 시간은 1% 미만이었습니다. Claude Code TypeScript 25개 과제에서는 LSP plugin+hook 조합의 중앙 해결률이 77%로, 미설치 92%보다 낮았습니다. 다만 표본이 작고 신뢰구간이 넓으며 활동 라벨 일치율이 63%라 '타입이 쓸모없다'는 결론은 아닙니다. 도구를 더 붙이면 무조건 좋아진다고 가정하지 말고, 실제 저장소에서 켜고 끈 결과를 비교하는 것이 핵심입니다.

### 짧게: 사용량·과금
- 'GPT-6.2 한도 소진이 Astra 40%, Sol 25% 빨라진다'는 [HN 글](https://news.ycombinator.com/item?id=50651117)(516점, 11월 26일)은 X 원문과 공식 공지가 확인되지 않은 미확인 주장입니다.
- Antigravity CLI에서 custom agent의 quota 4배 소모 문제는 11월 27일 '의도된 동작'이라는 답변 후 **11월 30일 되돌렸다**고 maintainer가 공식 답변했습니다([Issue #1890](https://github.com/google-antigravity/antigravity-cli/issues/1890)).

---

## 6. 주목할 MCP 도구 추천

### 1) GitLab MCP server — 공식, GA, 난이도 하
- **해결 문제:** MR·이슈·pipeline 로그를 복사해 붙이는 작업 제거
- **지원 환경:** Claude Code 등 MCP 클라이언트. Free/Premium/Ultimate, GitLab.com·Self-Managed·Dedicated. 19.5에서 GA. 그룹/인스턴스 owner의 MCP 허용 필요([공식 문서](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/))

```powershell
claude mcp add -s user --transport http GitLab https://<gitlab.example.com>/api/v4/mcp
```

등록 후 Claude Code에서 `/mcp`로 OAuth 인증을 진행합니다.

- **사용 예:** "MR 123의 실패한 pipeline job 로그를 읽고 원인과 수정안만 제시해. 아무것도 쓰지 마."
- **장점:** `glab`/REST 스크립트보다 설정이 간단하고 `validate_ci_file`로 CI YAML 검증이 가능합니다.
- **주의:** `add_commit`, `accept_merge_request`, `delete_pipeline` 같은 **쓰기 도구**가 포함됩니다. `X-Gitlab-Enabled-Mcp-Server-Toolsets` 헤더로 toolset을 줄이고 쓰기 도구는 permission deny에 넣으세요(예: `mcp__GitLab__accept_merge_request`). legacy PAT는 403 오류가 납니다.
- **비용:** Free tier 지원(모델 토큰 비용 별도).

### 2) SQL MCP Server (Data API builder) — Microsoft 오픈소스, 난이도 중
- **해결 문제:** Agent에 DB 접속 문자열이나 자유 SQL 권한을 주지 않고 지정한 table만 노출
- **요구 사항:** DAB 1.7 이상, CLI 설치에 .NET 8. **별도 프로세스**이므로 .NET Framework 앱의 DB 옆에 둘 수 있습니다. 지원 SQL Server 버전은 공식 문서에서 추가 확인이 필요합니다([개요](https://learn.microsoft.com/en-us/azure/data-api-builder/mcp/overview)).

```powershell
dotnet tool install --global Microsoft.DataApiBuilder
```
```powershell
dab init --database-type mssql --connection-string "<개발DB 읽기전용 계정>" --config dab-config.json --host-mode development
```
```powershell
dab add Book --source dbo.Books --source.type table --permissions "anonymous:read"
```
```powershell
dab start
```

- **연결:** 문서의 HTTP 예시는 `http://localhost:5000/mcp`입니다. `claude mcp add --transport http sql http://localhost:5000/mcp`는 Claude Code 일반 문법에 따른 예시입니다.
- **장점:** DDL과 NL2SQL이 없고 역할 기반 권한을 적용합니다.
- **주의:** `anonymous`는 로컬 개발용으로만 쓰세요. DB 계정도 읽기 전용으로 제한하고, 설정 파일에 평문 접속 문자열을 커밋하지 마세요. 개인정보 table은 노출에서 제외하세요. 무료 오픈소스이지만 self-host 운영 부담이 있습니다.

---

## 7. 오늘의 AI 개발 꿀팁

### 팁 1. 종료·가격 변경 모델 ID를 5분 안에 찾기
```powershell
Get-ChildItem -Recurse -File -Include *.cs,*.config,*.json,*.ts,*.tsx,*.java,*.yml,*.properties | Where-Object FullName -notmatch '\\(node_modules|bin|obj|target)\\' | Select-String -Pattern 'gpt-5(-mini|-nano|-pro)?(?![.\d])|\bo3(-pro)?\b|gpt-image-1|chatgpt-image-latest|gemini-2\.5-(pro|flash)|gemini-4-(carbon|argon)'
```
- 오탐이 있을 수 있고 DB·환경변수에 저장한 모델 ID는 찾지 못합니다.
- 후속 프롬프트 예시: `찾은 모델 ID를 설정 파일 한 곳으로 모으는 수정 계획을 세워. 호출별 대체 모델, 파라미터 차이, 회귀 테스트를 표로 만들고 아직 수정하지 마.`

### 팁 2. Stop hook으로 '빌드 통과 전에는 끝내지 않기' (.NET Framework)
`.claude/settings.json`은 [Hooks 공식 문서](https://code.claude.com/docs/en/hooks) 형식을 바탕으로 구성한 예시입니다.

```json
{
  "hooks": {
    "Stop": [
      { "hooks": [ { "type": "command",
        "command": "powershell -NoProfile -File \"${CLAUDE_PROJECT_DIR}/.claude/hooks/verify.ps1\"" } ] }
    ]
  }
}
```

`.claude/hooks/verify.ps1`

```powershell
$hook = [Console]::In.ReadToEnd() | ConvertFrom-Json
if ($hook.stop_hook_active) { exit 0 }   # 무한 반복 방지
$log = & msbuild .\MyApp.sln /m /v:minimal /nologo 2>&1
if ($LASTEXITCODE -ne 0) {
    [Console]::Error.WriteLine(($log | Select-Object -Last 30) -join "`n")
    exit 2   # 종료를 막고 오류를 Claude에 전달
}
exit 0
```

- **전제:** `msbuild`가 PATH에 있어야 하며 솔루션 이름과 경로는 환경에 맞게 바꾸세요. PowerShell 실행 정책에 막힐 수 있습니다. 테스트는 `vstest.console.exe` 호출을 추가합니다.
- **한계:** 한 번 되돌린 뒤의 재실패는 통과시킵니다. 최종 게이트는 CI에 두세요.

---

## 8. AI 개발 워크플로 & 오늘 바로 시도해 볼 것

### 워크플로: 작성 → 독립 리뷰 → 결정적 게이트 → 사람 승인 (난이도 중)
1. 작성 세션이 branch에서 구현(Stop hook으로 빌드 확인)
2. **새 세션**에서 `/code-review` 실행 — 작성 맥락에 끌려가지 않게 분리
3. 반복 횟수 상한(커뮤니티 사례는 4회) 후 사람에게 전달
4. GitLab CI의 빌드·테스트가 병합 조건, 사람이 최종 승인
5. 두 번 이상 반복된 지적만 `REVIEW.md` 규칙으로 승격

- **차이:** 한 세션에 '만들고 확인해'를 맡기는 방식보다 판정 기준이 명시적입니다. 다만 토큰과 시간이 늘어나며, 검증된 성과 수치는 아직 없습니다.
- **주의:** Osmani 글의 `/ship` PR 감시는 **Windows에서 시작되지 않으며** GitHub CLI를 전제합니다. GitLab 팀은 위 단계를 CI로 구성하세요.

### 오늘 시도: `REVIEW.md`가 로컬 리뷰에 반영되는지 확인 (10–15분)
**준비:** Claude Code 2.1.333 이상, **연습용 저장소**(기본 브랜치에 커밋 필요)

1. 루트에 `REVIEW.md`를 만들어 기본 브랜치에 커밋합니다.
```markdown
# Review instructions
## Important 기준
데이터 손상, 권한 우회, SQL Injection만 Important로 분류한다.
## 항상 확인
- SQL은 SqlParameter를 사용한다. 문자열 연결은 Important다.
- 모든 지적 앞에 [RV] 를 붙인다.
## 보고 제외
- 포맷팅, 명명 취향
```
2. 새 branch에 문자열 연결 SQL 한 줄을 일부러 추가합니다.
3. `/code-review`를 실행합니다.

- **예상 결과:** SQL 문자열 연결이 Important로, `[RV]` 표시와 함께 보고됩니다.
- **효과 확인:** `[RV]`가 없으면 규칙이 반영되지 않은 것입니다. 파일이 있을 때와 없을 때를 각 2–3회 비교하세요. 로컬 리뷰도 토큰을 사용합니다.

---

## 9. 앞으로 주목할 이슈

| 일정 | 내용 | 구분 |
|---|---|---|
| 12/1 08:30 PT (한국 12/2 01:30) | [AWS re:Invent](https://www.aboutamazon.com/news/aws/what-is-aws-reinvent) CEO 기조연설(행사는 12/4까지). AgentCore 발표 확인 | 확정 (2차 확인) |
| 12/3 | Gemini Omni 라우팅 변경 | 확정 |
| 12/7 | `@Cursor` → `@Build` | 확정 |
| 12/10 | 미국 상무장관 의회 청문회 — 대중 반도체 수출 규제 ([뉴시스핌](https://www.newspim.com/news/view/20261130001404)) | 보도 |
| 12/11 | OpenAI `gpt-5`·`o3` 스냅샷 종료 | 확정 |
| 12/14 | 독립형 Claude Design 종료 예정 ([changelog](https://code.claude.com/docs/en/changelog)) | 공지 |
| 12/15 | OpenAI fine-tuning 생성 제한 | 확정 |
| 12/30 | Copilot 리뷰 과금 기본값 변경 | 확정 |
| 12월 초 | Spring AI Agent 프로젝트 incubation 시작 | 예고 |
| 2027-01 | Anthropic 차기 모델 pretraining (안전 진척에 따라 연장 가능) | 계획 |
| 2027-03-30 | [다음 MCP 규격](https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/) (6개월 주기, 11/11 발표) | 목표일 |

**계속 추적할 항목:** 속도 제한 제안의 입법 반응 · 격자 암호 논문 공개와 독립 검증 · Grok Build의 요금·데이터 정책 · 로컬 `REVIEW.md` 문서 갱신

---

**오늘 개발자가 가장 주목해야 할 변화:** 모델과 도구의 '기본값'이 내 코드 밖에서 바뀌고 있습니다. 오늘 Gemini 4 Carbon·Argon 단가가 두 배가 됐고 Gemini 2.5 호출은 다른 모델로 라우팅되며, 12월 11일에는 OpenAI `gpt-5`·`o3` 스냅샷이 끝납니다. Cursor는 이름과 호출 handle이 바뀌고, Copilot 리뷰 과금 주체도 12월 30일에 달라집니다. 오늘 할 일은 새 모델 시험보다 **모델 ID 검색, 설정 분리, 대체 모델 회귀 테스트, 자동화와 과금 설정 점검**입니다. 그다음 `REVIEW.md`, 빌드 hook, CI처럼 모델이 바뀌어도 유지되는 검증 장치에 투자하세요.
