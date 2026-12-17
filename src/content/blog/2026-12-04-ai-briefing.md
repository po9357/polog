---
title: "[2026-12-04] Spring AI Agent 0.8.0과 Gemini 캐시 유지 지시"
description: "Spring AI Agent 0.8.0 공개, Gemini API의 캐시 유지 대화 중 지시, AWS re:Invent 에이전트 통제 서비스와 GitHub Copilot 업데이트 및 오픈 웨이트 모델 격차 분석을 정리합니다."
pubDate: 2026-12-04
tags: ["AI", "데일리브리핑", "SpringAI", "GeminiAPI", "AWS", "Copilot"]
---

> **브리핑 기준일:** 2026년 12월 4일(KST) · 최근 24시간(12/3–12/4) 주요 소식과 AWS re:Invent(12/1–) 후속 발표를 정리했습니다.

## 1. 오늘의 AI 핵심 브리핑

1. **Spring AI Agent 0.8.0 공개** (12/3 · 중요도 상 · 공식 발표)
   Spring 팀이 JetBrains Koog와 협업해 Spring AI 2.1 위에 `Agent<I, O>` 추상화, graph 기반 오케스트레이션, checkpoint 기반 내구성(durability), A2A 지원을 묶은 새 프로젝트를 공개했습니다. 현재는 실험 저장소에서 인큐베이팅 중이며 **Spring AI 3.0(2027년 5월 예정)에 병합할 계획**입니다. Java 진영에서 LangChain4j와 별도로 Spring 공식 에이전트 구성 방식이 마련됐다는 의미가 있으며, 0.8.0 단계이므로 API 변경 가능성이 있습니다.
2. **Gemini API `system_input`으로 캐시 유지하며 정책 변경** (12/3, preview · 중요도 상 · 공식 발표)
   장시간 에이전트 세션에서 규칙·권한·도구가 바뀔 때 기존에는 user 메시지에 끼워 넣거나(권위가 약함) system prompt를 다시 쓰는(캐시 무효화) 방식뿐이었습니다. 이제 Interactions API에서 `system_input` 단계를 삽입하면 이전 턴의 prompt cache를 유지할 수 있어, 장시간 에이전트의 비용과 정책 변경을 동시에 다루는 패턴이 API 수준으로 들어왔습니다.
3. **AWS re:Invent, 에이전트 통제 서비스 강화** (12/1–12/3 · 중요도 상 · 공식 발표)
   Bedrock Gateway는 사용자·그룹·IAM role별 **달러 한도**를 두고 초과 시 모델 호출 전에 차단합니다(변경은 CloudTrail에 기록, gated preview). Greenlight는 자연어 규칙을 automated reasoning으로 결정적 규칙으로 변환하며(preview), 팀이 공유하는 에이전트 작업공간인 shared Kiro Crew도 공개됐습니다. 에이전트에 결정적 게이트를 두는 흐름이 클라우드 관리형 서비스로 확산하고 있습니다.
4. **GitHub Copilot 3종 업데이트** (12/2–12/3 · 중요도 중 · 공식 발표)
   PR 리뷰에서 새 패키지의 GitHub Advisory 취약점과 라이선스를 지적하는 의존성 스캔(기본 꺼짐, AI credit 추가 소모), Azure DevOps·Cypress·Semgrep 등 커넥터 17개(GitHub 검증 MCP 서버), 모델별 토큰 수를 제공하는 사용량 API가 추가됐습니다.
5. **오픈 웨이트 모델 동향과 격차 분석** (12/3 · 중요도 중 · 공식 발표·분석)
   MiniMax-M4가 발표됐고(가중치 미공개), 데이터·코드·로그·체크포인트까지 Apache 2.0으로 공개된 Prelude 9B(base 모델)가 나왔습니다. 이와 함께 오픈 웨이트 모델이 독점 모델 대비 약 3–6개월 뒤처져 있다는 분석이 커뮤니티에서 큰 관심을 받았습니다.

## 2. AI 산업 및 모델 동향

| 중요도 | 내용 | 날짜 | 개발자 관점 |
|---|---|---|---|
| 상 | [Amazon Bedrock Gateway + smart routing](https://www.aboutamazon.com/news/aws/amazon-bedrock-gateway-smart-routing-reduced-ai-costs) — 사용자·그룹·IAM role별 달러 한도, 한도 도달 시 모델 호출 전 차단, 응답에 잔여 예산 표시. smart routing은 같은 모델 계열 안에서 어려운 요청은 큰 모델로, 쉬운 요청은 저렴한 모델로 분기 | 발표 12/1–3, **gated preview** | 사내 LLM 프록시를 직접 구축하던 팀의 대체 후보. 라우팅 품질·지연의 공개 수치는 없음 |
| 중 | [AWS Greenlight](https://www.aboutamazon.com/news/aws/aws-greenlight-automated-reasoning-ai-agents) — 자연어 규칙을 automated reasoning으로 결정적 규칙화 | preview | 아래 3-3절 `ext` 연구와 같은 방향. 실제 표현력·제약은 미확인 |
| 중 | [shared Kiro Crew](https://kiro.dev/blog/crew-for-teams/) — 팀이 공유하는 에이전트 작업공간. 한 사람의 수정이 팀 공용 skill로 변환되며 코드 리뷰·의존성 업데이트 같은 책임 할당 | re:Invent | 개인 skill에서 팀 skill로의 자동 축적 개념. 자동 생성 skill의 품질 관리가 과제 |
| 중 | [Claude Managed Agents for Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/) preview | re:Invent 목록 | 제목만 확인됐으며 세부 사양은 원문 확인 필요 |
| 중 | [MiniMax-M4](https://github.com/MiniMax-AI/MiniMax-M4) — 총 2.74T / 활성 66B MoE, 네이티브 멀티모달, 1M 컨텍스트, KV cache SSD 오프로드(MSA2·MFlashKV). **README에 '가중치는 곧 공개' 표기** | 12/3 (HN 380점) | 아직 내려받을 수 없음. 성능 수치는 자사 보고서 기준 |
| 중 | [Prelude 9B (OpenEuroLLM)](https://openeurollm.eu/blog/prelude-announcement) — 데이터·코드·로그·체크포인트까지 Apache 2.0, Qwen 3 구조, 35개 언어, 256k 컨텍스트. **base 모델**(지시 튜닝·안전 필터 없음), instruct는 수 주 내 예정 | 12/3 (HN 750점) | 챗봇으로 바로 사용하면 안 되며, 재현 가능한 학습 연구·파인튜닝 출발점으로 적합 |
| 중 | [Sebastian Raschka 분석](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html) — AA Progress Index 기준 12/3 오픈 1위 Kimi K3.1 Pro는 독점 모델 대비 **93일**, 미국 오픈 1위 Amazon Ergo는 **177일** 뒤처짐 | 12/3 (HN 470점·댓글 394) | 단일 지수 기반 추정치(상세 논의는 5절) |
| 하 | [OpenAI 정렬 측정 글](https://openai.com/index/how-we-measure-alignment) (12/3), [Salesforce 제휴 확대](https://openai.com/index/expanding-our-salesforce-partnership) (12/2) | 12/2–12/3 | 제목 수준만 확인됐으며 세부 내용은 원문 참고 |
| 하 | 프론티어 AI가 타원곡선 이산로그 고전 공격을 찾았다는 X 게시물(HN 19점) | 12/3 | **미검증 주장**. 논문·재현 확인 전까지 사실로 다루지 않아야 함 |

OpenAI·Anthropic·Google의 확인된 신규 범용 모델 출시는 없습니다. AWS re:Invent의 전체 AI 발표 요약은 [Amazon 공식 브리핑](https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates)에서 확인할 수 있습니다.

## 3. AI 개발 기술 트렌드

### 3-1. Spring AI Agent: JVM의 type-safe agent graph

Sébastien Deleuze의 [공식 발표문](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement)(12/3)에 따른 핵심 구조는 다음과 같습니다.

- **`Agent<I, O>`:** 입력·출력을 Java record 또는 Kotlin data class로 받는 공통 인터페이스입니다. 동기 `result()`, 비동기 `run()`, 사람 승인 뒤 이어가는 `resumeResult()`를 지원합니다.
- **`ChatClientAgent`:** 기존 `ChatClient`를 에이전트로 감쌉니다. 반대로 `AgentTools.asToolCallback`으로 에이전트를 tool로 노출할 수도 있습니다.
- **`ModelGraphAgent` / `GraphAgent`:** 모델 호출, tool loop, **결정적 검사(guardrail) 노드**, **human-in-the-loop interrupt**를 type-safe graph로 조합합니다. `AgentNodes.parallel`과 `SelectionPolicy.first().withTimeout(...)`을 사용하면 병렬 subagent 중 첫 결과를 채택할 수 있습니다.
- **Feature:** Hooks(시작·완료·실패·중단), Interceptors(PII 마스킹 등 모델·도구 호출 감싸기), Listeners(감사 로그)를 제공합니다. `CheckpointFeature`는 노드마다 checkpoint를 저장해 장애 뒤 재개하며, 현재 in-memory와 file store를 지원합니다.
- **A2A:** 원격 에이전트를 `A2ARemoteAgent`로 호출하고, 로컬 에이전트를 A2A 서버로 노출합니다.

**기존 방식과의 차이:** 기존 `ChatClient` + tool calling은 모델이 다음 단계를 고르는 구조였지만, graph에서는 **다음 에이전트를 코드가 결정적으로 선택**합니다. 컴파일러가 노드 간 타입 불일치를 잡아줍니다.

**호환성과 실무 적용:** Spring AI 2.1 기반이며 stream-source 라이브러리를 사용해 virtual thread가 있으면 활용하고, **Java 17에서는 platform thread pool로 대체**됩니다. 발표문 예제는 Java 25 문법을 사용하며, Spring AI 3.0에서는 Reactor 필수 의존을 없앨 계획입니다. Spring Boot 지원 버전과 Maven 좌표는 발표문에 없으므로 [실험 저장소](https://github.com/spring-projects-experimental/spring-ai-agent)에서 확인해야 합니다. 0.8.0 실험 단계로 설계가 바뀌는 중이므로 현재는 **PoC용**으로 검토하고, 운영 도입은 3.0 병합 이후가 현실적입니다.

```java
// 공식 발표문 예제 축약 (환경에 따라 옵션 확인 필요)
// 기존 ChatClient를 agent로 만들고 다른 ChatClient의 tool로 사용
Agent<String, String> weatherAgent = ChatClientAgent.builder(weatherClient)
    .name("weather").description("Answers weather questions").build();
ChatClient client = ChatClient.builder(chatModel)
    .defaultTools(AgentTools.asToolCallback(weatherAgent))
    .build();
```

### 3-2. 캐시를 깨지 않는 대화 중 정책 변경

Google의 [공식 발표](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/)에 따르면 Gemini Interactions API에서 `previous_interaction_id`를 이어 가면서 `user_input` 바로 앞에 `system_input` 단계를 넣을 수 있습니다.

- **권위와 도구 변경:** `system_input`은 **top-level system instruction과 같은 권위**를 갖고 user 메시지보다 우선하며, 충돌 시 최신 지시를 따릅니다. 도구는 top-level `tools`를 유지한 채 `added_tools` / `removed_tools`로 변경합니다. 현재는 **function tool만 지원하고 MCP 서버 도구는 미지원**입니다.
- **의미:** system prompt를 바꿀 때마다 전체 대화를 다시 처리하던 비용 구조가 달라집니다. 권한 상승, 배포 동결, 고객 등급 변경 같은 이벤트를 세션 중간에 반영하기 적합합니다.
- **주의:** preview(`v1beta`) 기능이며 다른 공급자로 이식할 수 없습니다. 아래 7절 팁 1의 예제 모델 ID(`gemini-4-neon`)는 발표문 기준입니다.

### 3-3. 에이전트 harness 정책을 검증 가능한 작은 언어로

UT Austin 팀의 연구 글 [Agent Harnesses Need Their eBPF](https://ut-infraai.github.io/2026/12/01/agent-harnesses-need-their-ebpf/)(12/1, HN 282점)은 compaction 시점이나 reasoning effort 같은 harness 정책을 에이전트가 직접 작성하게 하되, **제한된 언어의 typed hook으로만** 작성하도록 하고 Z3(SMT)로 규칙 준수를 증명한 뒤 로드하는 `ext`를 제안했습니다.

저자 측 측정 결과(독립 재현 전)에 따르면, harness 도구와 실시간 context meter를 함께 제공하자 Claude Haiku 5.5의 장기 과제 성공률이 92%에서 52%로 떨어졌습니다(이른바 'context anxiety'). 규칙 위반 단일 라인 수정은 crash rollback이 전부 놓친 반면, `ext`는 550회 이상 실행에서 규칙 위반이 0건이었습니다.

AWS Greenlight(자동 추론), Codex `onFailure: block`(12/3), Spring AI Agent guardrail 노드 역시 모두 같은 방향을 가리킵니다. **모델에게 부탁하던 규칙을 기계가 강제하는 규칙으로 옮기는 흐름**으로 볼 수 있습니다.

## 4. AI 개발 도구 업데이트

| 도구 (버전·날짜) | 변화 | 실무 영향 | 중요도 |
|---|---|---|---|
| [Copilot code review 의존성 스캔](https://github.blog/changelog/2026-12-03-copilot-code-review-dependency-scans/) (12/3, public preview) | PR이 추가·갱신하는 패키지를 GitHub Advisory DB와 대조해 advisory·심각도·첫 패치 버전을 코멘트(low 제외). 내장 허용 목록 밖 라이선스도 코멘트. **기본 꺼짐**(Settings → Copilot → Code review). Pro/Pro+/Max/Business/Enterprise 대상, **리뷰당 AI credit 추가 소모** | Dependabot 알림보다 PR 시점에 먼저 걸러 줌. **기업 라이선스 정책은 사용하지 않으므로** 정책 강제는 별도 license compliance 기능 필요 | 중 |
| [Copilot 커넥터 17개 추가](https://github.blog/changelog/2026-12-03-connect-azure-devops-trello-cypress-and-more-to-copilot/) (12/3, public preview) | Azure DevOps, Cypress, Semgrep, ClickHouse, PlanetScale, BrowserStack 등. Copilot CLI에서는 `/mcp` → Connectors 탭 | 상세 설정은 6절 참고 | 중 |
| [AI usage API 모델별 토큰](https://github.blog/changelog/2026-12-02-per-model-token-breakdown-in-the-ai-usage-rest-api/) (12/2) | `tokenInput/Output/CacheRead/CacheWrite` 등 6개 원시 토큰 수 제공. **12/1 사용분부터** 채워지며 이전 기간은 0 | 팀별 비용 대시보드 직접 구축 가능(7절 팁 2 참고) | 중 |
| [Claude Code 2.1.335](https://github.com/anthropics/claude-code/releases/tag/v2.1.335) (12/3) | `/claude-api harness-audit`(구형 모델용 harness 코드—loop 제한, subagent, context 관리, 주입 reminder—를 찾아 diff로 수정안 제시), `Interrupt` hook 이벤트, `claude mcp add --web`(원격 MCP를 claude.ai 커넥터로 추가, 유료 플랜), 여러 worktree 에이전트 동시 시작 실패 수정 | `harness-audit` 출력 품질은 아직 검증되지 않았으므로 diff 검토 필수 | 중 |
| [Claude Code 2.1.336](https://github.com/anthropics/claude-code/releases/tag/v2.1.336) (12/3) | Enterprise Admin Console 관리 설정에 hooks·status line 추가, `BASH_DEFAULT_BACKGROUND_TIMEOUT_MS`, compaction 포기 시 안내, 수천 줄 편집 시 멈춤 수정, HTTP MCP 도구 표시 최대 25초 지연 수정 | 조직 단위 hook 배포 가능 | 하–중 |
| [OpenCode v2.4.4](https://github.com/anomalyco/opencode/releases) (12/3) | `session.http.request` hook에서 `event.response`를 설정해 **모델 HTTP 요청에 직접 응답** 가능(게이트웨이·mock·가로채기), 세션 ID 딥링크 | 모델 호출 mock으로 에이전트 회귀 테스트 구성 가능. 저장소가 `anomalyco/opencode`로 이동됨 | 하–중 |
| Codex CLI | 정식 최신 0.173.0(12/2). 0.175.0은 alpha만 배포 | 변동 없음 | — |
| Gemini CLI / Cursor | Gemini CLI는 0.73.0 preview·nightly만 배포. Cursor changelog 최신 항목은 11/6 | 신규 정식 변경 없음 | — |

**Java / .NET 현황:** Spring AI 2.1.0, LangChain4j 1.24.1, MCP Java SDK 2.2.0, MCP C# SDK 2.4.0, Semantic Kernel dotnet-1.82.0은 신규 릴리스가 없었습니다. .NET Blog의 [Microsoft Agent Framework + Foundry로 결정 에이전트 만들기](https://devblogs.microsoft.com/dotnet/build-a-decisionpowered-dotnet-agent-with-microsoft-agent-framework-and-microsoft-foundry/)(12/1) 글이 게시됐으며, 세부 내용은 원문을 참고해야 합니다.

## 5. 개발자 실무 경험 및 커뮤니티 논쟁

*반응 수는 12/4 조회 시점 Hacker News 기준이며, 인기가 사실이나 합의를 뜻하지는 않습니다.*

### 논쟁 1. 에이전트 harness에도 형식 검증이 필요한가

- **원문:** [UT Austin 글](https://ut-infraai.github.io/2026/12/01/agent-harnesses-need-their-ebpf/) · [HN 토론](https://news.ycombinator.com/item?id=50740535) (282점·댓글 82)
- **핵심 주장:** 자기 개선 harness의 수정은 테스트·벤치마크·LLM 리뷰만으로는 조용한 규칙 위반을 놓치므로, 좁은 인터페이스와 SMT 검증이 필요하다는 주장입니다.
- **공감:** SMT 제약을 2년째 운영에 쓰며 대체로 유용했고 핵심은 설정을 강타입으로 강제하는 것이라는 경험담(`nostrebored`)과, 패키지 저장소·인증 API 허용 목록이나 비용 한도 같은 기본 정책조차 지원하는 서비스를 찾기 어렵다는 의견(`Dayshine`)이 나왔습니다.
- **반론·한계:** 소스를 읽을 수 없는 Claude Code 위에서 연구하는 이유에 대한 의문(`agentdev001`), 저자 표기 불일치 지적(`mjg59`), 평가 과제가 연구팀 자체 설계이며 독립 재현이 없다는 점이 한계로 꼽혔습니다.
- **적용 판단:** SMT 검증까지 바로 도입하기는 과할 수 있지만, **정책은 타입 있는 작은 설정으로 두고 검증은 기계로 수행하는 원칙**은 hook 스크립트 입력을 JSON schema로 검증하는 형태로 즉시 적용할 수 있습니다.

### 논쟁 2. 오픈 웨이트 모델은 얼마나 뒤처졌고 실무에 중요한가

- **원문:** [Raschka 글](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html) · [HN 토론](https://news.ycombinator.com/item?id=50748168) (470점·댓글 394)
- **기준 사실:** AA Progress Index v1 기준으로 중국 오픈 1위는 93일, 미국 오픈 1위는 177일 격차로 계산됐습니다. 저자 역시 연구소들이 비공개 모델로 더 일찍 도달했을 가능성을 한정했습니다.
- **커뮤니티 의견(개인 경험, 미검증):**
  - 미국 제공사의 DeepSeek Flash와 캐시 적중으로 1달러에 1억 토큰, 월 7달러 수준을 쓰며 6개월간 프론티어 모델에 지출하지 않았다는 사례(`syntaxing`).
  - SW 엔지니어링·DevOps 자동화에서는 중국 모델이 3–6개월 차이지만 프론티어 과학 영역에서는 격차가 벌어진다는 시각(`0o777`).
  - 2년 된 모델도 적절한 guardrail이 있으면 특정 작업에 충분하다며 경주 프레임을 비판하는 의견(`shermantanktop`).
  - 비공개 프리뷰 기준이면 6–7개월 차이라는 반론(`gpt5`).
- **적용 판단:** 실무적으로는 **작업별 라우팅**이 핵심입니다. 반복적·정형 작업은 저가·오픈 모델로, 어려운 설계·디버깅은 프론티어 모델로 나누는 접근은 AWS smart routing의 전제와 같습니다. 단, 데이터 주권·호스팅 위치와 라이선스는 조직 정책에 따라 별도로 판단해야 합니다.

### 논쟁 3. AI 도입은 조직 설계 문제인가

- **원문:** [cottageindustry.ai 글](https://cottageindustry.ai/p/ai-adoption-is-an-org-design-problem) · [HN 토론](https://news.ycombinator.com/item?id=50733215) (189점·댓글 169, 댓글 중심 참고)
- 요구사항을 spec으로 옮기고 코드 리뷰하는 것이 직접 코딩보다 빠르지 않다는 의견(`gridspy`), 모범 사례를 정리하기도 전에 다음 모델이 목표를 옮긴다는 지적(`doitLP`), 기술의 이득을 얻으려면 그 한계를 둘러싼 규칙·프로세스도 함께 바꿔야 한다는 Goldratt 프레임 인용(`conrs`) 등이 이어졌습니다. 의무화 대 자발적 파일럿 논쟁으로 정량 근거는 없으나, 리뷰와 검증 체계 전환 논의와 같은 축에 있습니다.

## 6. 오늘의 Skills / Plugins / MCP 추천

### GitHub Copilot 커넥터: Azure DevOps · Semgrep (공식, public preview)

- **링크:** [GitHub Changelog](https://github.blog/changelog/2026-12-03-connect-azure-devops-trello-cypress-and-more-to-copilot/)
- **해결하는 문제:** Azure DevOps의 작업 항목·보드·저장소·파이프라인을 Copilot 세션에서 직접 읽고("work item #123 구현"), Semgrep으로 같은 세션에서 보안 스캔을 실행합니다.
- **지원 도구:** Copilot 앱, Copilot CLI(`/mcp` → Connectors 탭), VS Code(Agents 창 → Customizations), github.com
- **설정:** 모든 Copilot 플랜에서 사용할 수 있습니다. Business/Enterprise는 관리자가 *Editor preview features* 정책을 켜야 하며, MCP allowlist가 와일드카드가 아니면 커넥터를 개별 추가해야 합니다. Azure DevOps는 **Microsoft Entra ID 계정**이 필요합니다.
- **장점과 주의:** 직접 MCP 서버를 설치·호스팅하지 않고 GitHub이 검증한 서버를 쓰는 것이 장점입니다. 다만 preview 단계이며 연결 시 Copilot이 해당 서비스 데이터에 접근하므로 **최소 권한 계정**으로 연결해야 합니다. Azure DevOps 온프레미스(Server) 지원 여부는 공지에 명시되지 않았으며, GitLab 사용 팀에는 해당하지 않습니다.

### 참고: Claude Code `/claude-api harness-audit` (공식 릴리스 노트 기준)

자체 에이전트 harness 코드에서 구형 모델 시절의 loop 제한·주입 reminder 등을 찾아 diff로 제안하는 기능입니다. Agent SDK나 Claude API로 사내 에이전트를 만든 팀이 대상이며, **제안 diff는 자동 적용하지 말고** A/B 방식으로 효과를 확인한 뒤 반영하는 편이 안전합니다.

## 7. 오늘의 AI 개발 꿀팁

*아래 코드는 공식 문서 및 changelog 기준 예시이며 환경에 따라 옵션과 응답 구조를 확인해야 합니다.*

### 팁 1. 세션 중 정책 변경을 캐시 유지하며 주입하기 (Gemini)

```python
# google-genai SDK, v1beta(preview) 공식 블로그 예제 축약
from google import genai
client = genai.Client(http_options={"api_version": "v1beta"})
SYS = "You are an infrastructure troubleshooting assistant."  # 매 턴 동일하게 유지해야 캐시 prefix 유효
t1 = client.interactions.create(model="gemini-4-neon", system_instruction=SYS,
                                input="Latency just spiked. What should I check first?")
t2 = client.interactions.create(
    model="gemini-4-neon", previous_interaction_id=t1.id, system_instruction=SYS,
    input=[
        {"type": "system_input", "content": [{"type": "text",
          "text": "A production deployment freeze is now active. Read-only diagnostics only."}]},
        {"type": "user_input", "content": [{"type": "text",
          "text": "Give me the command to deploy a new release."}]},
    ])
```

- **활용:** 배포 동결, 사용자 권한 변경, 고객 등급별 도구 개방 같은 이벤트를 세션 중간에 반영할 수 있습니다. 도구 변경은 `added_tools` / `removed_tools`를 사용합니다(function tool만 지원).
- **주의:** 턴당 `system_input`은 1개이며 `user_input` 바로 앞에 둡니다. 보안 정책을 **이 지시에만 의존하지 말고** 서버 측 권한 검사를 반드시 병행해야 합니다.

### 팁 2. Copilot 비용을 모델·토큰 단위로 직접 집계하기

```bash
# 조직 관리자 권한 필요. 엔드포인트는 changelog 기준이며 쿼리 파라미터는 REST 문서 확인 필요
gh api /organizations/<ORG>/settings/billing/ai_credit/usage \
  --jq '.. | objects | select(has("tokenInput")) | {model, tokenInput, tokenOutput, tokenCacheRead, tokenCacheWrite}'
```

- **효과:** 어떤 모델이 캐시를 잘 타는지(`tokenCacheRead` 비율)와 어떤 팀이 비싼 모델을 많이 쓰는지 파악해 모델 정책의 근거로 삼을 수 있습니다.
- **주의:** 12/1 이전 기간은 0으로 반환됩니다. 응답 JSON의 정확한 필드 위치(`model` 키 이름 포함)는 실제 응답으로 확인해야 하며, 위 `jq` 필터는 구조를 가정한 예시입니다. 12/2 changelog 기준으로 사용량 리포트 API는 최근 24개월로 제한됩니다.

## 8. 주목할 AI 개발 워크플로

### 모델 판단 + 결정적 게이트 + 사람 승인 graph (Java)

Spring AI Agent의 공식 기능 구조를 실무 흐름으로 조합하면 다음과 같습니다(실측 성과는 공개되지 않음).

1. `ToolCallLoop` 서브그래프: 모델이 코드베이스·이슈를 조사해 수정안을 냅니다(record 타입 출력).
2. `guardrail` 노드: **모델이 아닌 일반 Java 코드**로 변경 파일이 허용 경로 안인지, 금지 API를 썼는지 검사합니다.
3. 문제가 있을 때만 `interrupt`로 사람 승인을 받고, `CheckpointFeature`로 대기 중 재시작에 대비합니다.
4. Interceptor로 PII를 마스킹하고 Listener로 감사 로그를 남깁니다.

프롬프트에 규칙을 지키라고 적는 대신 graph 구조가 규칙을 강제한다는 점에서 3-3절 `ext` 연구 및 AWS Greenlight와 같은 사상입니다. 마지막 노드를 `mvn verify` 또는 Gradle 테스트 결과를 읽는 결정적 검사로 두고 실패 시 MR 코멘트로 넘기는 GitLab CI 연동도 생각해 볼 수 있으나, 이를 실제 운영한 공개 사례는 아직 확인되지 않았습니다.

.NET 진영에서는 Microsoft Agent Framework에도 workflow 개념이 있으나, .NET Framework 4.x가 아닌 현대 .NET 대상 라이브러리 기준이므로 지원 TFM은 패키지에서 확인해야 합니다.

## 9. 오늘 바로 시도해 볼 것 (10–15분)

### Copilot 코드 리뷰 의존성 스캔 동작 확인

- **준비:** Copilot Pro 이상 또는 Business/Enterprise(조직 설정 권한), 테스트용 저장소
- **단계:**
  1. 저장소 Settings → Copilot → Code review → **Dependency vulnerabilities** 활성화
  2. 브랜치에서 잘 알려진 취약 버전을 추가(예: .NET `Newtonsoft.Json` 12.0.x—13.0.1에서 수정된 high advisory 존재—또는 Java `log4j-core` 2.14.1)
  3. PR을 열고 Copilot 리뷰 요청
- **확인 사항:** 공지 기준 advisory ID·심각도·첫 패치 버전이 코멘트로 달려야 합니다. 같은 PR에서 Dependabot 알림이 뜨는 시점과 비교하고, 리뷰 후 AI usage 화면(또는 7절 팁 2 API)에서 credit 증가분을 확인합니다.
- **주의:** 취약 버전은 **절대 머지하지 말고** PR을 닫으세요. 이 스캔은 AI credit을 추가로 소모하며 기업 라이선스 정책은 반영되지 않습니다. 또한 GitHub이 검토한 advisory만 근거로 삼으므로 전용 SCA 도구를 대체하지 않습니다.

## 10. 앞으로 주목할 이슈

| 일정 | 내용 | 구분 |
|---|---|---|
| 12/4 | AWS re:Invent 마지막 날(추가 발표 가능) | 확정 |
| 12/7 | Cursor `@Cursor` → `@Build` | 확정 |
| 12/11 | OpenAI `gpt-5`·`o3` 스냅샷 종료 | 확정 |
| 12/14 | 독립형 Claude Design 종료 | 공지 |
| 12/15 | OpenAI fine-tuning 생성 제한 | 확정 |
| 12/30 | Copilot 리뷰 과금 기본값 변경 | 확정 |
| 12월 중 | Prelude instruct(수 주 내), MiniMax-M4 가중치 공개 | 예상 |
| 2027-01-05 / 01-12 | GitHub 플랫폼 한도 / Copilot model rules 제거 | 확정 |
| 2027-05 | Spring AI 3.0(Spring AI Agent 병합, Reactor 필수 의존 제거 계획) | 계획 |

계속 추적할 과제는 Bedrock Gateway smart routing의 품질·지연 공개 수치, Gemini `system_input`의 MCP 도구 지원 여부, Spring AI Agent의 Maven 좌표·Boot 호환 표, `harness-audit` 실사용 후기, 타원곡선 공격 주장의 논문·검증 여부입니다.

---

**오늘 개발자가 가장 주목해야 할 변화:** 에이전트의 판단과 통제를 분리하는 설계가 프레임워크·API·클라우드 세 층에서 동시에 제품화되고 있습니다. Spring AI Agent는 모델의 tool loop 옆에 일반 코드 guardrail 노드와 interrupt·checkpoint를 graph로 강제하고, Gemini는 세션 중 정책 변경을 캐시 손실 없이 system 권위로 주입하게 했으며, AWS는 비용 한도(Bedrock Gateway)와 규칙 준수(Greenlight)를 관리형 서비스로 내놓았습니다. 프롬프트 속 규칙에 기대기보다 비용 한도·권한·검증을 코드와 인프라로 강제하는 방향으로 설계를 옮길 시점입니다. Java 팀은 Spring AI Agent를 PoC로 시험하되 운영 도입은 3.0 병합까지 기다리고, Copilot 사용 팀은 의존성 스캔과 모델별 토큰 API로 PR 시점 보안과 모델별 비용부터 측정해 보시기 바랍니다.
