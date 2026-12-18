---
title: "[2026-12-18] Mistral 5 오픈 모델·Spring Tools 에이전트 플러그인"
description: "Mistral 5 Nano·Flash와 Gemini Titanium 공개, Claude Code v2.1.352·Codex v0.179·Spring Tools 5.5 업데이트, 그리고 Go 팀과 HN의 AI 기여 검증 논쟁 정리"
pubDate: 2026-12-18
tags: ["AI", "데일리브리핑", "Mistral5", "SpringTools", "CodingAgent", "MCP"]
---

> **브리핑 기준일:** 2026년 12월 18일(KST) · 최근 24시간(12/17–12/18) 공식 발표·릴리스를 최우선으로 다루며, 개발 프레임워크 및 커뮤니티 맥락 보완을 위해 최근 7일(12/11–12/16, Vercel AI SDK 7.1 등 일부 월간 맥락 포함) 소식을 날짜와 함께 정리했습니다.

---

## 1. 오늘의 AI 핵심 브리핑

| 구분 | 핵심 변화 및 실무 영향 | 기준일 | 중요도 | 출처 |
| :--- | :--- | :---: | :---: | :--- |
| **Mistral 5 Nano·Flash** | NVIDIA와 공동 개발한 초효율 MoE 오픈 모델 프리뷰 공개 (`95B/7B 활성` Nano, `422B/24B 활성` Flash). 수정 MIT 라이선스 적용 및 API 저가 공세 | 2026-12-17 UTC (12/18 KST) | 상 | [Mistral 공식 블로그](https://mistral.ai/news/mistral-5/) |
| **Gemini Titanium** | Google DeepMind의 사이버 방어 특화 모델 공개. Chrome `CodeMender` 테스트서 미공개 취약점 140건 포함 경쟁 대비 5배 탐지, `Fairwind Beacon` 한정 제공 | 2026-12-16 UTC (12/17 KST) | 상 | [Google 공식 블로그](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) |
| **HSBC 에이전트 차단** | 4,100만 고객을 보유한 HSBC가 OpenAI `dots`·Meta `Muse` 등 제3자 AI 에이전트의 고객 계좌 접근을 차단, "안전한 경로 우선" 강조 | 2026-12-17 | 상 | [The Guardian](https://www.theguardian.com/business/2026/dec/17/hsbc-prevents-ai-agents-from-accessing-customer-accounts) |
| **Muse Realtime Voice API** | Meta가 실시간 음성 대화 모델을 Meta Model API·LiveKit·Pipecat에 개방(`$0.02/분`, 200+ 음성). 대화 유지 중 백엔드 추론 위임 지원 | 2026-12-17 | 중 | [TechCrunch](https://techcrunch.com/2026/12/17/metas-muse-wants-to-be-the-voice-of-your-app/) |
| **Interoperable Context** | OpenAI·Microsoft·NVIDIA·Notion이 MCP·`AGENTS.md` 기반 에이전트 컨텍스트 이식성 표준 이니셔티브 추진(대화 이력·개인 메모리는 비공개 유지) | 2026-12 (12/07 갱신) | 중 | [Interoperable Context](https://interoperable-context.org/) |

- **[중요도: 상] Mistral 5 Nano·Flash: 사내 VPC·단일 GPU 셀프 호스팅 선택지 확대 (12/17–12/18)**
  Mistral AI가 NVIDIA DSX AI Factory·Nemotron Coalition과 공동 개발한 **Mistral 5 Nano**(총 95B·활성 7B)와 **Mistral 5 Flash**(총 422B·활성 24B) 프리뷰를 공개했습니다. Nano는 단일 NVIDIA Hopper GPU에서 구동 가능하며 API 요금이 입력 `$0.105`·캐시 입력 `$0.0125`·출력 `$0.30`(100만 토큰 기준)입니다. Flash는 Artificial Analysis Intelligence Index `v5.0.2`에서 **40.4점**을 기록해 `DeepSeek V4.1 Flash`(763B, 40.6점)나 `Amazon Ergo`(1.1T, 38.0점) 같은 대형 모델과 비슷한 성능을 훨씬 작은 활성 파라미터로 달성했으며 요금도 입력 `$0.21`·출력 `$0.60`으로 책정되었습니다. 두 모델 모두 **Mistral Ecosystem Open-Weight 5** 라이선스(대형 모델 호스터·대기업을 제외하면 사실상 무료에 가까운 수정 MIT)로 Hugging Face와 OpenRouter에 배포되어, 사내 VPC 분류기·보안 패치 보조 모델로 검토할 가치가 큽니다. ([Mistral 공식 블로그](https://mistral.ai/news/mistral-5/))

- **[중요도: 상] Google DeepMind 'Gemini Titanium': 방어용 보안 검증 AI의 분화 (12/16–12/17)**
  AI 공격 자동화가 현실화되는 가운데 Google DeepMind가 취약점 탐지·익스플로잇 검증·패치 생성에 특화된 **Gemini Titanium**을 발표했습니다. Chrome 보안팀이 자동 취약점 탐지·패치 에이전트 **CodeMender**로 Chromium 다중 프로세스 C++ 코드베이스를 점검한 결과, 동급 경쟁 모델 대비 검증된 취약점을 5배(미공개 결함 140건 포함) 더 찾았고 97% 이상 사례에서 더 높은 품질의 패치를 생성했습니다. 이중 용도(dual-use) 위험 때문에 일반 API가 아닌 검증된 방어 파트너 전용 **Fairwind Beacon** 티어로만 제공되며, 보안 기업 Wiz 등과의 초기 협업 결과도 함께 공개되었습니다. ([Google 공식 블로그](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) / [Wiz 블로그](https://www.wiz.io/blog/gemini-titanium-offensive-security-wiz))

- **[중요도: 상] 금융권의 자율 에이전트 경계선: HSBC 계좌 접근 차단과 API 거버넌스 (12/17)**
  영국 대형 은행 HSBC가 자율 에이전트가 경로를 이탈(go astray)할 수 있다는 이유로 OpenAI `dots`와 Meta `Muse` 같은 제3자 AI 에이전트의 고객 계좌 접근을 차단했습니다. 소비자용 에이전트가 쇼핑·이체·예약 자동화를 내세우는 동안, 엔터프라이즈·금융 백엔드는 여전히 **위임 인증(Delegated Auth), 명시적 행위 승인, 거래 한도 격리** 없이는 에이전트 연동을 허용하지 않는다는 현실을 보여줍니다. ([The Guardian](https://www.theguardian.com/business/2026/dec/17/hsbc-prevents-ai-agents-from-accessing-customer-accounts))

- **[중요도: 중] Meta 'Muse Realtime Voice' API & 'Interoperable Context' 이니셔티브 (12/07–12/17)**
  Meta가 **Muse Realtime Voice**를 Meta Model API 및 LiveKit·Pipecat에 연결 분당 `$0.02`(무음 포함)로 개방하며, 음성 대화를 끊김 없이 유지하면서 DB 조회·주문 확인은 별도 백엔드 추론 모델에 위임하는 분리형 아키텍처를 제시했습니다([TechCrunch](https://techcrunch.com/2026/12/17/metas-muse-wants-to-be-the-voice-of-your-app/)). 한편 OpenAI·Microsoft·NVIDIA·Notion은 지식베이스·스킬·플러그인을 MCP·`AGENTS.md` 등 공용 규약으로 공유하되 개인 대화 이력·메모리는 호스트 내부에 남기는 **Interoperable Context** 원칙을 공개해 도구 교체 비용을 낮추는 흐름에 힘을 실었습니다([Interoperable Context](https://interoperable-context.org/)).

---

## 2. AI 개발 도구·프레임워크 업데이트

1. **[중요도: 상] Claude Code v2.1.349–v2.1.352: 스택 PR 리뷰·MCP 파라미터 통제·프록시 변경 예고 (12/16–12/17 UTC)**
   - **핵심 변경:** `v2.1.352`에서 연쇄 브랜치와 각 브랜치의 PR을 한 번에 리뷰해 코멘트하는 `/code-review --stack`, 설정 파일에서 MCP 도구의 특정 스칼라 파라미터 값에 `deny`/`ask`를 거는 규칙(`mcp__github__create_pull_request(repo:acme*)`), 조직이 비승인 플러그인을 사내 검증 마켓플레이스로 자동 전환하는 `pluginRedirects`, 입력 데이터 없이 MCP·스킬·플러그인 이름만 기록하는 `OTEL_LOG_TOOL_NAMES`, macOS 로컬 포트 허용(`sandbox.network.allowLocalPorts`)이 추가되었습니다. 앞서 `v2.1.349`에서는 MCP 서버 이벤트 구독(Pro·Max·Ultra opt-in 베타)과 내장 `Claude Platform` 문서 검색 플러그인이 추가되었고, 단독 Claude Design 종료에 따라 `/design-login`·`/design consent`·`/design revoke` 명령이 제거되었습니다.
   - **Breaking Change·실무 주의:** **2027년 1월 5일 이후** 유료 구독 계정이 커스텀 프록시·CA 환경에서 일부 요청 경로를 `/v1/messages/` 하위로 변경하므로 프록시 허용 규칙이 `/v1/messages` 프리픽스와 일치하도록 점검해야 합니다. 셀프 호스티드 러너에서도 `EnterWorktree`가 서브모듈·무관한 저장소를 거부하고(`--add-dir` 사용), 로그 경고 문구가 변경(`NOT delivered`, `never acked`)되었습니다. ([Claude Code v2.1.352](https://github.com/anthropics/claude-code/releases/tag/v2.1.352) / [v2.1.349](https://github.com/anthropics/claude-code/releases/tag/v2.1.349))

2. **[중요도: 상] OpenAI Codex CLI rust-v0.178.0–v0.179.0 & OpenCode v2.6.0: GPT-6.3 Astra 기본 전환·샌드박스 보강·Rune 전환 (12/15–12/17 UTC)**
   - **Codex CLI:** `rust-v0.178.0`에서 적격 계정의 새 대화 기본 모델이 **GPT-6.3 Astra**로 전환되었고 `/goal`·`/persistent`·`Tab` 실행 중 조향, `/status` 월간 지출 70%/85% 경고, `codex exec --json` 툴·훅·서브에이전트 이벤트 출력이 추가되었습니다. 이어 `rust-v0.179.0`에서는 샌드박스 실패 명령을 비샌드박스로 재시도할 때 별도 승인을 강제(`#67933`), 심볼릭 링크를 통한 읽기 전용 샌드박스 우회 차단(`#68036`), Windows 오프라인 샌드박스 루프백 WFP 차단(`#68345`), 구 `-c` 오버라이드 경고(`#68347`), `codex exec` 서브에이전트 플래그(`#68365`)가 적용되었습니다. ([Codex rust-v0.179.0](https://github.com/openai/codex/releases/tag/rust-v0.179.0) / [rust-v0.178.0](https://github.com/openai/codex/releases/tag/rust-v0.178.0))
   - **OpenCode v2.6.0 (12/17):** Electron을 제거하고 Rust 기반 **Rune** 네이티브 데스크톱·웹으로 전환해 Windows 작업 관리자 기준 CPU 40 MB·GPU 90 MB 수준으로 경량화했습니다. 또한 Claude 1M 컨텍스트 자동 압축 기준을 `약 367k`로, OpenAI Sol/Terra를 `500k`로 공식 제공자 기준에 맞추고, 기본 서브에이전트 중첩 깊이를 2단계로 확장했습니다. ([OpenCode v2.6.0](https://opencode.ai/changelog/v2.6.0))

3. **[중요도: 중] GitHub Copilot·GitHub MCP Server 12월 중순 업데이트: Code Quality MCP·Cloud dotfiles·Xcode GA (12/16–12/17 UTC)**
   - **핵심 변경:** GitHub MCP 서버에 `list_code_quality_findings` 도구가 추가되어(`code_quality` 툴셋 활성화 필요, GitHub Team·Enterprise Cloud 지원) 에이전트가 저장소 내 코드 품질 경고를 조회하고 `get_code_quality_finding`으로 상세 확인 후 수정까지 연계할 수 있습니다. 또한 로컬 `~/.copilot`의 개인 스킬·커스텀 에이전트·지침을 **dotfiles 저장소**를 통해 `github.com`과 모바일 클라우드 세션으로 동기화하는 기능(GHES 3.25 추후 지원)과 Xcode 27.3 내장 코딩 어시스턴트 정식 GA가 발표되었습니다. ([Code Quality MCP](https://blog.github.com/changelog/2026-12-17-list-github-code-quality-findings-with-the-github-mcp-server/) / [Cloud dotfiles](https://blog.github.com/changelog/2026-12-17-sync-your-copilot-customizations-to-the-cloud-with-dotfiles/) / [Xcode GA](https://blog.github.com/changelog/2026-12-16-github-copilot-in-xcode-now-in-stable-ga/))

4. **[중요도: 중] Java·.NET·TypeScript AI SDK 업데이트: Spring AI Agent v0.8.1·`Microsoft.Extensions.AI` 11.1.0·Vercel AI SDK 7.1 (12/03–12/17)**
   - **Java/JVM:** JetBrains(`Koog` 팀 협업)와 함께 인큐베이팅 중인 **Spring AI Agent**가 12월 17일 `v0.8.1`을 배포해 A2A 서버 트랜스포트 자동 설정과 중첩 `ChatClientAgent`의 MCP `_meta` 직렬화 오류·Anthropic 확장 사고(extended thinking) 전파 버그를 수정했습니다(2027년 5월 Spring AI 3.0 통합 예정). 같은 날 Spring 블로그는 **Spring Tools 5.5**가 Claude Code·Codex·Copilot CLI·OpenCode 2를 모두 지원하는 스탠드얼론 MCP 플러그인으로 확장됐다고 전했습니다. `LangChain4j 1.25.0`(12/10)도 AI Services 툴 호출 승인 정책·입출력 가드레일·에이전트 보상 롤백을 강화했습니다. ([Spring AI Agent v0.8.1](https://github.com/spring-projects-experimental/spring-ai-agent/releases/tag/v0.8.1) / [Spring Tools 블로그](https://spring.io/blog/2026/12/17/spring-tools-for-all-your-agents) / [LangChain4j 1.25.0](https://github.com/langchain4j/langchain4j/releases/tag/1.25.0))
   - **.NET (`11.1.0`, 12/09):** `Microsoft.Extensions.AI`에 실험적 **`IDecisionClient` (`MEAI001`)** 및 `DecisionDefinition<TResult>`가 추가되어 C# 레코드·열거형 기반의 확정적 분류·확률 판단을 지원합니다. `.NET 10`/`.NET 11` 등 현대 .NET 타깃 중심이므로 레거시 `.NET Framework 4.x` 프로젝트에 무리하게 혼용하지 않도록 구분해야 합니다. ([dotnet/extensions v11.1.0](https://github.com/dotnet/extensions/releases/tag/v11.1.0))
   - **TypeScript (`Vercel AI SDK 7.1`–`7.1.14`, 12/03–12/17):** Cursor·GitHub Copilot·Grok Build용 `HarnessAgent` 어댑터와 `experimental_connectRealtime` 서버 WebSocket 연결, `DefaultChatTransport` 브라우저 번들 약 38 KiB 경량화가 반영되었습니다. **AI SDK 5 공식 지원이 2026년 12월 말 종료**되므로 React/React Native 백엔드 연동 SDK 버전 점검이 필요합니다. ([Vercel AI SDK 7.1](https://vercel.com/blog/ai-sdk-7-1) / [ai@7.1.14](https://github.com/vercel/ai/releases/tag/ai%407.1.14))

---

## 3. 오늘의 실무 적용 가이드

### 1) Spring Tools 5.5 에이전트 플러그인으로 앱 기동 없이 Spring Boot 진단하기
- **해결하는 문제:** 코딩 에이전트는 `.java`와 `application.properties` 텍스트만 읽기 때문에 `server.port=not-a-number`, 프로퍼티 키 오타(`server.servlet.context-pth`), 잘못된 `@Scheduled` cron 식, 빈(Bean) 주입 충돌을 애플리케이션 실행 전까지 놓치기 쉽습니다. **Spring Tools 5.5**의 스탠드얼론 언어 서버 플러그인은 Maven/Gradle 클래스패스를 Jandex로 인덱싱해 **IDE를 열지 않고도** STDIO MCP로 진단 코드와 수정 플레이북을 에이전트에 제공합니다.

```mermaid
flowchart LR
    A["코딩 에이전트 (Claude Code / Codex / Copilot CLI)"] -->|"STDIO MCP 요청"| B["Spring Tools 5.5 언어 서버 (Java 25+)"]
    B -->|"Maven/Gradle 클래스패스 + Jandex 인덱싱"| C["진단 코드 반환 (PROP_VALUE_TYPE_MISMATCH 등)"]
    C -->|"quickfix 스킬/플레이북 적용"| D["소스 수정 + 재검증 (getProjectDiagnostics)"]
```

- **바로 써보는 설정 및 진단 프롬프트 (Claude Code 기준, 공식 문서 예시):**
```bash
# 1. 공식 릴리스 마켓플레이스 등록 및 플러그인 설치
claude plugin marketplace add https://cdn.spring.io/spring-tools/release/claude-plugins/marketplace.json
claude plugin install spring-tools@spring-tools-marketplace
```
```text
# 2. 대화형 세션(claude)에서 실행하는 읽기 전용 진단 프롬프트 예시
Use Spring Tools to validate the project. Show me all diagnostic codes and locations, but don't change anything. If the project is still indexing, wait and rerun diagnostics before reporting.
```
- **보안·권한·호환성 주의사항:**
  - **JDK 버전 구분:** Spring Tools 스탠드얼론 언어 서버 구동 자체는 **Java 25+**와 **Node.js 22+**를 요구합니다. 운영 대상 프로젝트가 **JDK 17/21 + Spring Boot 3.x**이거나 구형 **Spring Boot 2.x**더라도 프로젝트 빌드 JDK를 바꿀 필요 없이 `SPRING_TOOLS_JAVA` 환경 변수만 Java 25+ 실행 파일로 지정하면 됩니다.
  - **비대화형 실행(`-p`) 주의:** 언어 서버가 Maven/Gradle 의존성을 인덱싱하는 데 수 초–수 분이 걸리므로 검증 시 `claude -p` 단발 실행 대신 대화형 세션(`claude`)을 사용해야 언어 서버 초기화 전에 종료되는 문제를 피할 수 있습니다.
  - **사내망/프록시:** 외부 JAR 다운로드가 막힌 폐쇄망에서는 `HTTPS_PROXY` 설정 또는 `SPRING_TOOLS_LS_JAR`에 사내 미러링된 로컬 JAR 경로를 지정하세요.
- **공식 링크:** [Spring Blog: Spring Tools for coding agents](https://spring.io/blog/2026/12/17/spring-tools-for-all-your-agents) / [Spring Tools Agent Plugin README](https://github.com/spring-projects/spring-tools/blob/main/agent-plugins/spring-tools/README.md)

### 2) Claude Code v2.1.352 'MCP 파라미터 단위 deny/ask' + GitLab CI/CD 연동 감사 로깅
- **해결하는 문제:** GitHub·SQL Server·사내 배포 MCP를 연결할 때 도구 전체를 막자니 개발 편의성이 떨어지고, 전체를 허용하자니 운영 저장소 PR 생성이나 운영 DB 변경까지 자동 실행될 위험이 있습니다. `v2.1.352`부터 MCP 도구의 **단일 스칼라 파라미터 값**을 기준으로 `deny`/`ask`를 걸 수 있고, `OTEL_LOG_TOOL_NAMES`로 입력 본문 유출 없이 감사 로그만 수집할 수 있습니다.
- **바로 써보는 설정 예시 (`.claude/settings.json` 및 환경 변수, 공식 릴리스/문서 기준):**
```json
{
  "permissions": {
    "ask": [
      "mcp__github__create_pull_request(repo:prod-*)"
    ],
    "deny": [
      "mcp__github__create_pull_request(repo:legacy-monolith*)"
    ]
  }
}
```
```bash
# 도구 입력 본문/시크릿은 제외하고 MCP·스킬·플러그인 이름만 OpenTelemetry로 수집
export OTEL_LOG_TOOL_NAMES=1
```
- **보안·권한·호환성 주의사항:**
  - **allow 규칙 미지원:** 공식 문서 기준 파라미터 괄호 매칭은 `deny`와 `ask`에만 지원되며, 특정 파라미터 값 하나만 일치한다고 호출 전체의 안전을 보장할 수 없으므로 `allow` 규칙에는 쓸 수 없습니다(중첩 객체·배열이 아닌 최상위 스칼라 필드 1개만 매칭).
  - **이중 방어선 유지:** `.NET Framework 4.8` 레거시나 SQL Server 운영 DB, GitLab CI/CD 환경에서는 로컬 에이전트 `deny` 규칙에만 의존하지 말고 **GitLab Protected Branch·승인 규칙·DB 읽기 전용 계정**을 최종 방어선으로 유지하세요.
  - **2027-01-05 프록시 변경 대비:** 사내 커스텀 프록시·방화벽을 거치는 팀은 `/v1/messages/` 하위 경로가 차단되지 않도록 `/v1/messages` 프리픽스 규칙을 연말 안에 점검해야 합니다.
- **공식 링크:** [Claude Code v2.1.352 Release](https://github.com/anthropics/claude-code/releases/tag/v2.1.352) / [Claude Code Permissions 문서](https://code.claude.com/docs/en/permissions)

---

## 4. 개발자 커뮤니티 논쟁 & 실무 경험

### "AI 출력물 그대로 던지지 마라" — 코드·문서 리뷰 피로와 오픈소스 기여 병목
- **출처:** Hacker News ["I don't want your Claude output"](https://news.ycombinator.com/item?id=50927814) (2026-12-16 UTC, **1,795 points·796 comments**) 및 Go 공식 팀 블로그 ["Go Contributions in the LLM Era"](https://go.dev/blog/llm-era) (2026-12-14, HN **526 points·199 comments**)
- **핵심 주장:** AI 에이전트로 수십 줄의 프롬프트만으로 장문의 분석 문서나 PR 패치를 즉시 생성할 수 있게 되면서, **작성자가 직접 읽고 검증하지 않은 AI 출력물을 동료나 오픈소스 메인테이너에게 그대로 넘기는 행위**가 심각한 협업 병목이 되고 있습니다. Go 팀은 기여 비용이 사실상 0에 가까워지면서 기여의 핵심 가치가 **'무엇(what)'을 짰는가**에서 **'왜(why)' 이 변경이 필요한가**로 이동했다고 진단했습니다.
- **실제 사례와 근거:** Go 프로젝트 공식 집계에 따르면 최근 3개월간 전체 CL(Change List, PR에 해당) 수는 전년 동기 대비 **2배 이상** 늘었고 비정기('casual') 기여는 **3배** 급증했지만, 실제 머지 성공률은 **30%로 절반 가까이 하락**했습니다. HN 스레드에서도 "본인이 이해하지 못한 Claude 출력물 여러 페이지를 던지며 '여기서 조치할 게 있나요?'라고 묻는 것은 상대방에게 검증 업무를 떠넘기는 행위"라는 비판이 압도적인 공감을 얻었습니다.
- **반론과 한계:** "AI를 쓰지 말자"는 주장이 아니라 **AI 출력물에 대한 작성자의 편집·검증 책임**이 핵심이라는 반론과 보완 의견이 뒤따릅니다. 작성자가 AI 초안에서 틀린 가정을 걸러내고 로컬 테스트를 통과시킨 뒤 핵심 근거만 간추려 공유한다면 LLM은 여전히 강력한 보조 도구라는 시각입니다.
- **지금 적용할 가치:** **매우 높음.** 팀 내 PR 템플릿과 슬랙·이슈 커뮤니케이션 규칙에 "**AI 보조 사용 시 작성자가 직접 코드·근거를 검증하고 3–5줄로 핵심만 요약해 제출할 것**"이라는 원칙을 명시하면 리뷰 품질과 속도를 동시에 지킬 수 있습니다.

---

## 5. 오늘 바로 시도해 볼 것 (5–15분)

### Spring Boot 데모 프로젝트에 Spring Tools 5.5 플러그인 연결해 설정 오류 탐지하기
1. **준비 사항:** Java 25+(언어 서버 구동용), Node.js 22+, Git, Claude Code(또는 Copilot CLI 1.0.83+ / Codex CLI)
2. **실행 단계:**
   - Spring 블로그 공식 실습 저장소의 `main` 브랜치(의도적 설정 오류가 심어진 Spring Boot 4.2.0 `greeting` 프로젝트)를 클론합니다.
     ```bash
     git clone --branch main https://github.com/patbaumgartner/spring-tools-for-coding-agents-spring.io.git
     cd spring-tools-for-coding-agents-spring.io
     ```
   - Claude Code에 `spring-tools` 플러그인을 설치한 뒤 대화형 세션을 시작합니다(`-p` 모드 사용 금지).
     ```bash
     claude plugin marketplace add https://cdn.spring.io/spring-tools/release/claude-plugins/marketplace.json
     claude plugin install spring-tools@spring-tools-marketplace
     claude
     ```
   - 세션에서 읽기 전용으로 진단을 요청합니다:
     `"Use Spring Tools to validate the project. Show me all diagnostic codes and locations, but don't change anything. If the project is still indexing, wait and rerun diagnostics before reporting."`
   - (Copilot CLI·Codex·OpenCode 2 사용자는 [Spring Tools README](https://github.com/spring-projects/spring-tools/blob/main/agent-plugins/spring-tools/README.md)의 호스트별 MCP 설정 가이드를 참고하세요.)
3. **성공 확인 방법:** 애플리케이션을 실행하지 않은 상태에서도 `application.properties`의 `PROP_VALUE_TYPE_MISMATCH`(`server.port=not-a-number`), `PROP_UNKNOWN_PROPERTY`(`server.servlet.context-pth`), `NightlyReportJob.java`의 잘못된 cron 표현식 진단 코드가 정확한 줄 번호와 함께 반환되면 성공입니다.

---

## 6. 앞으로 주목할 일정 (향후 1–4주)

- **[확정] 2026-12-23:** OpenAI Codex의 구 `GPT-5.6` 계열 기존 스레드가 `GPT-6.2 Sol` / `GPT-6.1 Terra`로 자동 전환
- **[확정] 2026-12-31:** Google **Jules** 서비스 종료(읽기 전용 전환) 및 **Vercel AI SDK 5** 공식 지원 종료 ([Vercel AI SDK 7.1 블로그](https://vercel.com/blog/ai-sdk-7-1))
- **[확정] 2027-01-05 이후:** Claude Code 유료 구독의 프록시·커스텀 CA 환경 요청 경로 일부가 `/v1/messages/` 하위로 변경 ([Claude Code v2.1.352](https://github.com/anthropics/claude-code/releases/tag/v2.1.352))
- **[확정] 2027-01-05–09:** 미국 라스베이거스 **CES 2027** (NVIDIA Jensen Huang 기조연설·오픈 모델 및 피지컬 AI 로드맵 발표 예정)
- **[확정] 2027-01-06:** OpenAI API `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts` 종료 (`gpt-realtime-2.1-mini` 전환 권고) ([OpenAI Deprecations](https://developers.openai.com/api/docs/deprecations))
- **[확정] 2027-01-14:** OpenAI API **`gpt-4o`**, **`gpt-4o-mini`**, **`gpt-4.1`**, **`gpt-4.1-mini`** 정식 종료 (`gpt-6-luna` 전환 권고) ([OpenAI Deprecations](https://developers.openai.com/api/docs/deprecations))
- **[확정] 2027-01-20 & 01-22:** OpenAI 1세대 오디오·리얼타임 모델(`gpt-realtime`, `gpt-audio`, `gpt-4o-realtime` 등) 종료(1/20) 및 Anthropic `claude-opus-4-5-20251101`·`claude-opus-4-1-20250805` 종료(1/22) ([OpenAI Deprecations](https://developers.openai.com/api/docs/deprecations) / [Anthropic Deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations))
- **[예상] 2026년 12월 말–2027년 1월 초:** `Mistral 5 Nano·Flash` 정식 버전 전환 및 vLLM·로컬 추론 생태계 실측 벤치마크 확산

---

**오늘 개발자가 가장 주목해야 할 변화:** `Mistral 5`의 초효율 오픈 웨이트 모델과 `Spring Tools 5.5`·`Claude Code v2.1.352` 같은 에이전트 통합·제어 기능이 빠르게 성숙하는 한편, `HSBC`의 에이전트 차단과 `Go 팀·HN`의 AI 리뷰 피로 논쟁이 보여주듯 **무제한 자율 실행이 아니라 '작성자의 직접 검증 + 파라미터·샌드박스 단위의 정교한 권한 통제'를 갖춘 팀만이 에이전트 생산성을 안전하게 흡수할 수 있는 국면**에 들어섰습니다.
