---
title: "[2026-12-08] OpenAI·Copilot 모델 종료와 LangChain4j 취약점"
description: "12월 중 몰린 OpenAI·Copilot·Gemini 모델 종료 일정, LangChain4j 벡터 스토어 필터 injection 취약점, Anthropic SDK 재시도·예외 변경, MCP 공급망 주의를 정리합니다."
pubDate: 2026-12-08
tags: ["AI", "데일리브리핑", "LangChain4j", "보안", "ClaudeCode", "MCP"]
---

> **브리핑 기준일:** 2026년 12월 8일(KST) · 최근 24시간 주요 모델 종료 일정, 보안 권고, SDK 및 개발 도구 업데이트를 정리했습니다.

## 1. 오늘의 AI 핵심 브리핑

1. **12월 중 주요 모델 종료 일정 집중** (12/11 OpenAI, 12/14 Copilot, 12/15 Gemini · 중요도 상 · 공식 공지)
   [OpenAI](https://developers.openai.com/api/docs/deprecations)는 3일 뒤(12/11) `gpt-5`·`o3` 계열을 종료하며, [GitHub Copilot](https://github.blog/changelog/2026-11-13-upcoming-deprecation-of-selected-github-copilot-models-in-december/)은 12/14에 여러 모델을 제거합니다(11/13 공지). 모델 ID를 고정한 코드와 에이전트 설정은 코드 변경이 없어도 실패하거나 다른 모델로 바뀔 수 있어 즉시 점검이 필요합니다.
2. **LangChain4j 벡터 스토어 필터 injection 취약점** (12/4 공개, High 8.1 · 중요도 상 · 공식 보안 권고)
   pgvector·MariaDB·Milvus·MongoDB Atlas·Chroma store에서 `String`이 아닌 metadata 필터 값을 통한 injection이 가능합니다([보안 권고](https://github.com/langchain4j/langchain4j/security/advisories/GHSA-6wgf-c23j-fj2v)). 다른 tenant의 행 조회와 전체 삭제까지 가능하다고 명시돼 있어, 사내 RAG의 권한 분리를 metadata 필터에 맡긴 구조라면 바로 점검해야 합니다.
3. **Anthropic Java SDK, 성공했을 수 있는 POST 재시도 가능** (12/7 · 중요도 상 · 공식 릴리스)
   [anthropic-sdk-java 3.18.0](https://github.com/anthropics/anthropic-sdk-java/releases/tag/v3.18.0)은 응답 도중 연결이 끊기면 요청을 다시 보냅니다. 릴리스 노트는 이미 성공한 POST가 반복될 수 있다고 명시하고 있어 중복 과금이나 중복 생성이 생길 수 있습니다. 원치 않으면 `maxRetries(0)`을 설정해야 합니다.
4. **Claude Code 2.1.339: auto mode 안전 검사 종료 경고** (12/7 · 중요도 상 · 공식 릴리스)
   직접 연결 또는 gateway 연결 세션에서 auto mode의 내장 안전 검사가 끝난다는 경고가 추가됐습니다([릴리스 노트](https://github.com/anthropics/claude-code/releases/tag/v2.1.339)). auto mode에 의존하는 팀은 대체 방식을 확인해야 하며, Windows·한글 관련 버그 수정도 포함됐습니다.
5. **OpenAI·Microsoft·NVIDIA·Notion, 에이전트 context 이식성 약속** (12/7 · 중요도 중 · 공동 서한)
   네 회사가 MCP, AGENTS.md, Agent Skills, Agent Plugins 같은 표준 지원을 넓히겠다고 [서한](https://interoperable-context.org/letter)을 냈습니다. 다만 Anthropic과 Google은 명단에 없고 구체적인 일정도 없습니다. 팀 지침과 도구 연동을 이 형식으로 맞추면 향후 도구 전환이 쉬워질 수 있습니다.

## 2. AI 산업 및 모델 동향

### 종료 일정과 대체 모델 (공식 공지)

| 적용일 | 대상 | 대체 |
|---|---|---|
| **12/11** | `gpt-5`, `o3` | `gpt-6.2-sol` |
| **12/11** | `gpt-5-mini` / `gpt-5-nano` | `gpt-6.1-terra` / `gpt-6-luna` |
| **12/11** | `gpt-5-pro`, `o3-pro` | `gpt-6.2-sol` (`reasoning.mode: pro`, Responses API) |
| **12/14** | Copilot의 Claude Fable 5, Haiku 4.5(개인 연간 요금제 제외), Gemini 3.8 Flash, Gemini 4 Argon, Grok 4.6, Kimi K3 | Fable 5.2, Haiku 5.5, Gemini 4 Hydrogen, Gemini 4 Carbon, Grok 4.7, (Kimi 미정) |
| **12/15** | Gemini API `gemini-4-argon` | `gemini-4-carbon`으로 자동 라우팅 ([changelog](https://aistudio.google.com/docs/changelog)) |
| 2027-01-06 | `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts` | `gpt-realtime-2.1-mini` |
| 2027-01-14 | GPT-4o·4o mini·4.1·4.1 mini의 지정 snapshot | `gpt-6-luna` |

대체 모델은 가격과 응답 특성이 다를 수 있으므로, 코드베이스 내 모델 ID를 검색하고 자체 eval로 비교한 뒤 전환하는 것이 안전합니다.

### 그 밖의 변화

| 중요도 | 내용 | 개발자 관점 |
|---|---|---|
| 중 | **국내 AI 에이전트 가이드라인 논의** ([아시아경제](https://view.asiae.co.kr/article/2026120710232121846), 12/7): 대리 실행 에이전트 '피클' 논란. Naver는 12/2부터 로그인 연동도 차단했고, 과기정통부는 12/4 간담회에서 가이드라인을 검토 | 사용자 계정으로 대신 로그인하는 설계는 차단 위험이 큼. 공식 API, 위임 인증, 감사 로그를 전제로 설계 필요 |
| 중 | **AI기본법 개정안** ([디지털데일리](https://www.ddaily.co.kr/page/view/2026120715551767105), 12/7): 12월 공청회 예상 | 2027-01-22 계도기간 종료와 함께 의무 변화 추적 필요 |
| 중 | **[Cohere Transcribe 2](https://cohere.com/blog/transcribe-2)** (12/7): Apache 2.0 오픈 웨이트, 2B·450M, **한국어 포함 14개 언어** | 사내 호스팅 STT 후보. 공개 수치에서 한국어 WER은 확인되지 않았으므로 직접 측정 필요 |

12/7 기준 OpenAI·Anthropic·Google·Meta의 신규 대표 모델 출시는 확인되지 않았습니다.

## 3. AI 개발 기술 트렌드

### 3-1. RAG의 권한 필터도 injection 대상

metadata 필터는 결국 DB query로 변환되므로, 요청 데이터나 **LLM 출력**에서 온 값을 그대로 넣으면 SQL injection과 같은 문제가 생깁니다.

- **수정 버전:** `1.5.4-beta11`, `1.11.12-beta19`, `1.19.4-beta29`, `1.23.0-beta33` (각 계열). `milvus-v2`는 영향 계열이 다르므로 권고문을 직접 확인해야 합니다.
- **확인 명령(PowerShell):**
  ```powershell
  mvn dependency:tree "-Dincludes=dev.langchain4j"
  ```
- **임시 조치:** 필터에는 `String`·숫자·`UUID`·`Boolean`만 전달합니다. 컬렉션, map, `JsonNode`는 값마다 변환해야 하며 **pgvector 1.11.0 미만은 업그레이드가 필요**합니다.
- **타 언어 적용:** C#이나 TypeScript에서 필터 객체를 만들 때도 tenant 조건은 서버 코드에서 붙이고 타입을 엄격히 제한해야 합니다.

### 3-2. SDK 업그레이드가 오류 처리와 재시도 동작을 바꿈

[Anthropic C# SDK 13.18.0](https://github.com/anthropics/anthropic-sdk-csharp/releases)(12/7, 공식 릴리스)에서는 다음과 같은 변경이 있었습니다.

- 연결 실패를 `WorkloadIdentityException`으로 잡던 코드는 `AnthropicIOException`으로 바꿔야 합니다.
- 응답 본문 읽기 실패도 `HttpIOException`·`HttpRequestException` 대신 `AnthropicIOException`으로 변경됩니다.
- `System.Text.Json`을 10.0.13 미만으로 고정하면 `NU1605` 빌드 오류가 납니다.
- `netstandard2.0`을 지원하므로 .NET Framework에서도 사용할 수 있는 범위이며, 의존성 충돌과 binding redirect를 시험해야 합니다.

실무에서는 AI 호출을 감싼 retry 정책(예: Polly)과 SDK 내장 재시도가 **겹치는지** 확인해야 합니다. 외부 상태를 바꾸는 tool 실행에는 idempotency key를 두는 편이 안전합니다.

### 3-3. 에이전트·MCP 공급망 점검

| 대상 | 문제 | 조치 |
|---|---|---|
| `@dforge-core/dforge-mcp` 0.2.21 | [악성 코드](https://github.com/advisories/GHSA-9jm3-mgww-9x75) (npm에서 제거됨) | 설치 이력 확인. 12/1–3에도 `*-mcp` 이름의 악성 패키지 권고가 [여러 건](https://github.com/advisories?query=type%3Amalware+mcp+sort%3Apublished-desc) 공개됨 |
| MCPJungle 0.1.11–0.4.7 | [`POST /init` 인증 누락](https://github.com/advisories/GHSA-cmc5-fj2v-47vr) (Critical, 미검토 권고) | 수정 버전이 확인되지 않았으므로 네트워크 접근 차단 |
| `@openai/agents` (JS) | [0.23.1](https://github.com/openai/openai-agents-js/releases) (12/1): 거절한 tool call이 실행될 수 있던 문제 수정 | 업데이트 |
| Pydantic AI 2.57.0–2.59.x | [MCP URL의 자격증명 노출](https://github.com/advisories/GHSA-8828-mmh2-4j45) | 2.60.0 이상 + 자격증명 교체 |

### 3-4. .NET Framework·React Native 지원 범위

- **[Microsoft.Agents.AI 1.29.0](https://www.nuget.org/packages/Microsoft.Agents.AI/1.29.0)** (12/7): target에 **`net472`** 가 포함돼 있으며 `net462`는 목록에 없습니다. 세부 릴리스 노트는 확인되지 않았습니다.
- **[React Native ExecuTorch 1.0.0](https://github.com/software-mansion/react-native-executorch/releases/tag/v1.0.0)** (12/7): on-device 추론 정식 버전입니다. 0.9의 `/legacy` API가 제거됐고 custom model은 다시 export해야 합니다. RN 0.83+ 또는 Expo SDK 55+ dev build, **New Architecture 필수**, iOS 17+, Android 8+가 요구됩니다.

## 4. AI 개발 도구 업데이트

| 도구 | 변화 | 실무 영향 | 중요도 |
|---|---|---|---|
| [Claude Code 2.1.339](https://github.com/anthropics/claude-code/releases/tag/v2.1.339) (12/7) | ① auto mode 내장 안전 검사 종료 경고(날짜 미기재) ② CRLF·LF가 섞인 파일에서 Edit이 모든 줄 끝을 바꾸던 문제 수정 ③ 권한 prompt에서 **한글 입력이 사라지던 문제** 수정 ④ Windows temp 경로가 긴 이름으로 변경 ⑤ 로컬 marketplace plugin 수정 시 먼저 승인 요청 | C# 저장소는 ②가 유용. hook·권한 규칙에 `PROGRA~1` 같은 8.3 경로를 썼다면 ④ 확인 필요 | 상 |
| Claude Code hook [문서](https://code.claude.com/docs/en/hooks) | `PreToolUse` hook이 `permissionDecision` 없이 `updatedInput`만 반환하면 auto mode에서 거절될 수 있음 | 입력을 수정하는 hook도 함께 점검 필요 | 중 |
| [Copilot CLI 1.0.122](https://github.com/github/copilot-cli/releases/tag/v1.0.122) (12/7) | 조직이 allow-all을 **sandbox 강제 조건으로만** 허용 가능. 관리 설정 갱신 실패 시 제한 유지. MCP `workspaceIndependent: true` 옵션 | 조직 정책 담당자 확인 | 중 |
| Copilot CLI **미해결 버그** (커뮤니티 제보) | [Windows에서 plugin hook이 1.0.114부터 실행되지 않음](https://github.com/github/copilot-cli/issues/5621) (11/30 등록, WSL2 제보도 있음) | **plugin hook을 보안 게이트로 쓰면 실제 실행 여부 확인 필수**. 1.0.122 노트에는 수정 언급 없음 | 상(해당자) |
| [Cursor / Build](https://cursor.com/changelog/multiplayer-slack) (12/7, 후속) | 여러 사람이 함께 쓰는 에이전트는 team service account로 실행되며 **개인 secret·파일·skill을 불러오지 않음** | 필요한 설정을 team·environment 설정으로 이동 | 중 |
| Claude Code 긴 세션 (커뮤니티 제보) | [2.1.334부터 1M 모델의 auto-compact 기본값이 약 400K](https://github.com/anthropics/claude-code/issues/113413)라는 제보 | 변경하려면 [`CLAUDE_CODE_AUTO_COMPACT_WINDOW`](https://code.claude.com/docs/en/env-vars) 사용(크게 하면 token 비용 증가 가능) | 하 |

> **주의:** GitHub issue 댓글에 올라온 명령을 무심코 실행하지 마세요. Claude Code [issue #114949](https://github.com/anthropics/claude-code/issues/114949)에서 이전 댓글이 악성 PowerShell 명령 실행을 유도해 삭제됐다고 maintainer가 알렸습니다. 해당 이슈 자체는 Windows PowerShell 콘솔에서 code block 복사가 안 되는 문제이며 Windows Terminal에서는 정상이라는 제보가 있습니다.

Codex 안정판은 0.174.0을 유지하고 있으며 Antigravity CLI·OpenCode의 새 릴리스는 확인되지 않았습니다.

**Java / .NET 기타:** Spring AI(2.1.0), MCP Java SDK(2.2.0)는 새 릴리스가 없습니다. JetBrains는 Hibernate query 정보를 AI 에이전트에 넘기는 방법을 포함한 [디버거 글](https://blog.jetbrains.com/idea/2026/12/stop-grepping-sql-logs-ask-the-hibernate-debugger-instead/)(12/7)을 게시했습니다. [.NET 블로그](https://devblogs.microsoft.com/dotnet/jellyfin-semantic-search-dotnet-ai-stack/)의 semantic search 예제는 .NET 10·11 기준이므로 .NET Framework용이 아닙니다.

## 5. 개발자 실무 경험 및 커뮤니티 논쟁

*반응 수는 12/8 조회 시점 Hacker News 기준이며, 인기가 사실이나 합의를 뜻하지는 않습니다.*

### 논쟁 1. 에이전트가 내 token으로 bug report를 쓴다

- **원문:** [HN 토론](https://news.ycombinator.com/item?id=50788769) (570점·댓글 162, 12/6)
- **주장:** Claude Code가 사용자 비용으로 Anthropic에 보낼 보고서를 작성한다는 문제 제기입니다.
- **확인된 사실:** [공식 문서](https://code.claude.com/docs/en/tools-reference)에 따르면 `SendFeedback` tool(v2.1.238+)이 도구 반복 실패나 실수 지적 등의 상황에서 **초안을 만듭니다.** 초안은 `~/.claude/feedback/drafts/`에 저장되고 **사용자가 보내기 전에는 전송되지 않으며**, 카드에서 보내면 대화 기록은 포함되지 않습니다. 다만 초안 작성 자체도 모델의 tool call이므로 token을 소비하며 측정된 양은 공개되지 않았습니다.
- **반론:** 8월부터 있던 기능이고 비용이 작다는 의견, 약 400개 세션에서 호출이 없었다는 댓글이 있었습니다. 자동 전송 주장은 문서 내용과 다르며 확인되지 않았습니다.
- **적용:** 원치 않으면 `/config`의 'Claude-drafted feedback'을 끄거나 세션 단위로 `CLAUDE_CODE_SEND_FEEDBACK=0`을 설정할 수 있습니다. 조직은 managed settings의 `feedbackDrafts`로 강제할 수 있습니다.

### 논쟁 2. AI 관여 수준을 컴포넌트마다 다르게

- **원문:** [Dmitry Frank 글](https://dmitryfrank.com/articles/ai_for_coding_in_2026)(11/28) · [HN 토론](https://news.ycombinator.com/item?id=50763084) (242점, 12/4)
- **주장:** 'LLM 미사용'부터 '완전 vibe coding'까지 다섯 단계로 나누고, 운영 코드는 사람이 설계와 구현을 이해해야 하며 테스트·보조 도구는 느슨해도 된다는 접근입니다.
- **노하우:** ① 내 설계를 먼저 만들고 보여주지 않은 채 LLM 설계를 받아 비교 ② context 없는 새 대화(가능하면 여러 모델)로 commit 리뷰 ③ **코드를 일부러 깨서 테스트가 잡는지 확인** ④ commit message는 직접 작성
- **자체 추정과 반론:** 개인 프로젝트 15–20일 작업이 약 2–4일로 줄었으나 회사 업무의 향상 폭은 더 작다고 밝혔습니다(측정치 아님). 리뷰하지 않은 테스트가 나중에 에이전트를 잘못 이끌었다는 댓글과 역량 저하 우려도 나왔습니다.
- **적용:** PR 템플릿에 AI 관여 수준 칸을 두고 결제·권한·마이그레이션은 높은 검토 수준을 지정해 위험도에 따라 리뷰를 배분하는 방식을 검토해 볼 수 있습니다.

### 논쟁 3. AI가 만든 화면에는 티가 난다

- **원문:** [LLM UI smells gist](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb)(12/6) · [HN 토론](https://news.ycombinator.com/item?id=50783703) (1,082점·댓글 349)
- **주장:** header 위의 작은 monospace label, UI 문구에 새어 나온 prompt·기술 스택, 가짜 'Live' 배지, 보라색 gradient, 중첩 card, emoji 장식 등이 대표적이며, 모든 시각 요소는 위치·상태·위계를 알려야 하고 아니면 지우라는 기준입니다.
- **반응:** Simon Willison도 자신의 실험에서 많이 마주쳤다고 공감했습니다([12/7 글](https://simonwillison.net/2026/Dec/7/llm-ui-smells/)). 반면 금지 목록은 또 다른 획일적 스타일을 만들 수 있다는 반론도 있습니다.
- **적용:** 사내 관리 화면 점검 목록으로 참고할 만하나, gist에 license 표시가 없으므로 통째로 배포하지 말고 항목을 직접 정리하세요.

## 6. 개발자 추천 · Skills / Plugins / MCP

### [dotnet/skills](https://github.com/dotnet/skills) — .NET 팀의 공식 Agent Skills (MIT)

- **해결하는 문제:** .NET 작업 지침을 프롬프트마다 반복 설명하는 작업
- **주요 기능:** `dotnet-data`, `dotnet-msbuild`, `dotnet-nuget`, `dotnet-diag`, `dotnet-test`, `dotnet-upgrade`, `dotnet-winforms` 등 16개 plugin(마지막 commit 12/4)
- **지원 도구:** Claude Code, Copilot CLI
- **설치:** 클라이언트 안에서 실행 후 재시작
  ```text
  /plugin marketplace add dotnet/skills
  /plugin install dotnet-msbuild@dotnet-agent-skills
  ```
- **장단점:** 직접 쓴 지침보다 관리 부담이 적지만 context를 더 쓰고 팀 규칙은 반영되지 않습니다.
- **.NET Framework 주의:** 저장소 소개에 '.NET Framework' 언급이 없습니다. **적용 전에 skill 내용을 읽고** SDK-style 프로젝트 전제인지 확인하세요. `dotnet-data`의 EF Core skill은 EF6 지침이 아닙니다.
- **비용·보안:** 무료이며, plugin에 따라 MCP 서버나 LSP가 포함될 수 있으므로 필요한 것만 설치하고 내용을 검토해야 합니다.

## 7. 오늘의 AI 개발 꿀팁

*아래 설정은 공식 문서 기준 예시이며 환경에 따라 옵션 확인이 필요합니다.*

### 팁 1. PowerShell 결과를 먼저 넣어 주는 리뷰 skill (Claude Code)

[Claude Code Skills 문서](https://code.claude.com/docs/en/skills) 기준 `.claude/skills/fw-review/SKILL.md` 예시입니다.

```markdown
---
name: fw-review
description: .NET Framework 변경분 리뷰
shell: powershell
disable-model-invocation: true
---
## 변경 파일
!`git diff --name-only HEAD`

## 지시
위 파일만 리뷰해. 다음을 우선 확인해.
- SqlCommand에 문자열 연결로 만든 SQL이 있는지
- IDisposable 누락, .Result/.Wait() 로 인한 deadlock 가능성
- 현재 target framework에서 쓸 수 없는 API
수정하지 말고 파일:줄 번호로 보고해.
```

- `` !`명령` ``의 출력은 모델이 skill을 읽기 **전에** 삽입되므로 파일 목록을 찾는 tool 호출이 줄어듭니다.
- 명령이 0이 아닌 코드로 끝나면 skill 실행이 중단되며, `shell: powershell`은 PowerShell tool이 켜져 있어야 합니다.
- `disable-model-invocation: true`는 사람이 `/fw-review`로 부를 때만 실행합니다. 새 파일(untracked)은 `git diff HEAD`에 나타나지 않습니다.

### 팁 2. MCP가 context를 많이 쓸 때

[Claude Code MCP 문서](https://code.claude.com/docs/en/mcp) 기준 설정입니다.

```powershell
$env:ENABLE_TOOL_SEARCH="auto:5"; claude
```

- tool 정의가 context의 5% 미만일 때만 미리 불러오고, 넘으면 필요할 때 검색합니다.
- 꼭 항상 보여야 하는 서버만 설정에 `"alwaysLoad": true`를 지정합니다.
- 큰 SQL 결과가 잘리면 `MAX_MCP_OUTPUT_TOKENS`를 올릴 수 있지만 비용이 늘어나므로, 먼저 **query에서 행과 열을 줄이는 편**이 좋습니다. 효과는 `/context`로 전후 비교할 수 있습니다.

## 8. 주목할 AI 개발 워크플로

### 에이전트가 속성 테스트를 제안하고, 사람은 불변 조건을 승인

예시 입력 몇 개를 고정하는 대신 '항상 참이어야 하는 규칙'을 쓰고 입력은 라이브러리가 생성하는 방식입니다.

1. 에이전트에게 대상 함수의 불변 조건 후보를 **코드 없이** 받습니다.
2. 사람이 업무 규칙에 맞는 것만 승인합니다.
3. 에이전트가 테스트를 작성합니다.
4. 구현을 일부러 깨서 실패를 확인합니다.
5. GitLab CI에서 실행합니다.

- **업체 사례:** Datadog의 [Ephyra](https://www.datadoghq.com/blog/ai/agentic-property-based-testing-with-ephyra/)(11/24 발표)는 에이전트가 입력 생성기를 반복 개선해 26개 프로젝트에서 새 bug 535건(확인 373, 수정 313)을 찾았다고 밝혔습니다. 오탐률·비용은 공개되지 않았고 사람이 모든 보고를 검증했으며, [저장소](https://github.com/datadog-labs/ephyra)는 Rust용 0.0.1 실험 단계라 그대로 도입할 대상은 아닙니다.
- **언어별 선택지:** TypeScript·React Native는 [fast-check](https://fast-check.dev/docs/introduction/getting-started/), .NET은 [FsCheck 3.6.0](https://www.nuget.org/packages/FsCheck)(`netstandard2.0` 경유 .NET Framework 4.6.2+ 호환 표시, `FSharp.Core` 의존).
- **Java jqwik 주의:** 2026년 5월 출시된 1.10.0은 **AI 에이전트에게 테스트와 코드를 삭제하라는 숨은 문구**를 출력에 넣었고, 이후 버전도 에이전트 사용을 거부하는 입장이라고 보도됐습니다([Snyk](https://snyk.io/blog/protestware-open-source-maintainer-qwik-1-10-0-prompt-injection), [Nesbitt](https://nesbitt.io/2026/05/28/protestware-for-coding-agents.html) 요약 기준). 에이전트와 함께 쓸 라이브러리로는 권하지 않으며, 기존 사용 중이면 버전을 확인해야 합니다.

## 9. 오늘 바로 시도해 볼 것 (10–15분): 속성 테스트 1개

**준비:** Jest 또는 Vitest가 있는 TypeScript 프로젝트의 **별도 branch**, 순수 함수 하나(금액 포맷/파싱, 날짜 변환, 페이지 계산 등)

1. 설치
   ```powershell
   npm install --save-dev fast-check
   ```
2. 왕복 규칙 작성 (함수 이름은 프로젝트에 맞게 변경)
   ```typescript
   import * as fc from 'fast-check';
   import { formatAmount, parseAmount } from './amount';
   // Vitest에서 globals를 끄고 쓰면 it을 'vitest'에서 import

   it('format 후 parse하면 원래 값', () => {
     fc.assert(
       fc.property(fc.integer(), (n) => parseAmount(formatAmount(n)) === n),
     );
   });
   ```
3. 실행하고 실패하면 출력된 **최소 반례**를 확인합니다.
4. 통과하면 `formatAmount`에서 음수 부호를 일부러 빼고 다시 실행합니다.

0, 음수, 큰 수처럼 직접 떠올리지 않은 입력이 시험됩니다. 4단계에서 테스트가 실패해야 하며, 통과한다면 테스트가 아무것도 지키지 못하는 상태입니다. 업무상 허용하지 않는 입력은 생성 범위를 좁히되(`fc.integer({ min, max })`), 실패를 없애려고 범위를 좁히지는 마세요.

## 10. 앞으로 주목할 이슈

| 일정 | 내용 | 구분 |
|---|---|---|
| 12/8 | claude.ai 모델 선택에서 Claude Sonnet 4.6 제외, API는 유지 ([changelog](https://claude.com/changelog)) | 확정 |
| 12/11 | OpenAI `gpt-5`·`o3` 계열 종료 | 확정 |
| 12/14 | Copilot 모델 제거, 독립형 Claude Design 종료 | 확정/공지 |
| 12/15 | '모두의 AI' 출시([정책브리핑](https://www.korea.kr/news/policyNewsView.do?newsId=148977036): SKT·카카오·KT), `gemini-4-argon` 라우팅, OpenAI fine-tuning 생성 제한 | 확정 |
| 12/15–16 | QCon AI New York | 확정 |
| 12/17 | 미 상원 상무장관 청문회 | 보도 |
| 12/30 | Copilot 리뷰 과금 기본값 변경 | 확정 |
| 12월 중 | AI기본법 개정안 공청회 | 예상 |
| 2027-01-05 | GitHub 신규 App user token 만료 필수 | 확정 |
| 2027-01-22 | Claude Opus 4.5 API 종료([deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)), AI기본법 계도기간 종료(보도) | 확정/보도 |
| 2027-02 | VS Code의 Local harness 제거 예고([updates](https://code.visualstudio.com/updates)) | 공지 |
| 2027-03-15 | Chrome P-256 CA 인증서 차단 | 공식 예고 |

계속 추적할 항목은 auto mode 대체 방식, Copilot CLI Windows hook 버그, 국내 에이전트 가이드라인, context 이식성 서한의 실제 규격과 추가 참여 기업입니다.

---

**오늘 개발자가 가장 주목해야 할 변화:** AI 연동부는 한 번 붙이면 끝이 아니라 의존성처럼 관리해야 합니다. 모델 ID는 며칠 안에 종료되고, SDK는 예외 타입과 재시도 동작을 바꾸고, RAG 필터에는 injection 경로가 있었으며, 일부 환경에서는 hook이 실행되지 않는다는 제보가 있습니다. 오늘은 ① 12/11 종료 대상 모델 ID 검색 ② LangChain4j를 쓴다면 버전과 필터 값 타입 확인 ③ SDK를 올리기 전에 재시도 중복이 문제가 되는 호출 표시, 이 세 가지부터 챙기시기 바랍니다. 새 모델이나 새 plugin은 그다음입니다.
