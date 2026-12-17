---
title: "[2026-12-17] 데스크톱 Computer Use 전면전, Anthropic 4.3만 에이전트 교훈, 그리고 Codex·Claude Code 12월 보안·자동화 업데이트"
description: "OpenAI Skydive·Gemini Computer Use 한국 무료 개방, 한국 '모두의 AI' 개시, Anthropic 경제 지표·사내 4.3만 에이전트 보고서, Codex CLI·Claude Code 12월 업데이트 및 Inside Anthropic 인터뷰 정리"
pubDate: 2026-12-17
tags: ["AI", "데일리브리핑", "ComputerUse", "MCP", "CodingAgent", "Java"]
---

> **브리핑 기준일:** 2026년 12월 17일(KST) · 최근 24시간(12/15~12/16) 소식을 최우선으로 다루며, 개발 도구·인터뷰·JVM 생태계 맥락 보완을 위해 최근 7~15일 공식 발표(날짜 명시)를 함께 정리했습니다.

---

## 1. 오늘의 AI 핵심 요약

1. **[중요도: 상] 데스크톱 Computer Use 무료·음성 경쟁 개막 (12/15~12/16)**
   OpenAI가 macOS에서 음성으로 화면을 직접 조작하는 에이전트 **Skydive**(GPT-6.1 기반)를 출시했고, Google은 미국·인도·일본·**한국** 개인 계정에 macOS용 **Gemini Computer Use**를 무료 티어로 개방했습니다. AI 에이전트가 채팅창을 넘어 로컬 OS와 앱 제어로 본격 진입하며 일반 사용자·개발자 워크플로 진입 장벽이 크게 낮아졌습니다. ([AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-16) / [MeteoraWeb](https://meteoraweb.com/en/news/gemini-agent-google-launches-it-for-free-in-the-us-canada-australia-and-south-korea))

2. **[중요도: 상] Anthropic, '경제 지수' 및 '사내 4.3만 에이전트 운영' 보고서 공개 (12/16)**
   Anthropic은 AI가 미국 노동 생산성 성장률을 연 0.3~1%p 끌어올렸으나 임금 상승으로 이어지지 않았고 주니어 고용 둔화가 관찰된다는 Economic Index 보고서를 발표했습니다. 동시에 직원 5,300명 대비 약 8배인 43,000개 사내 에이전트 운영 실태를 공개하며, 과도한 권한 요청 등 '에이전트 관료주의'가 새 병목이 되고 있다고 경고했습니다. ([Anthropic Economic Index](https://www.anthropic.com/research/economic-index-december-2026-report) / [BigGo Finance](https://finance.biggo.com/news/9b9d3ad4-95f9-420a-a799-4ff8f56bf9e4))

3. **[중요도: 상] AI 주도 사이버 공격의 공식 피해 확인 (12/15~12/16)**
   미국 대형 보험사 Allstate가 SEC 공시를 통해 추수감사절 기간 장애 원인이 AI 주도 사이버 공격이었다고 공식 밝혔고, 보안 기업 Defused Cyber는 단일 AI 펜테스트 에이전트가 Citrix NetScaler 취약점(`CVE-2026-141110`)을 6시간 동안 자율 악용한 사례를 공개했습니다. 방어·운영 조직의 보안 패치 리드타임과 에이전트 권한 통제가 필수 과제로 떠올랐습니다. ([AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-16))

4. **[중요도: 중] 한국 정부 '모두의 AI(AI for All)' 정식 개시 (12/15)**
   12월 15일 오전 10시(KST)부터 한국 거주자 누구나 무료·무제한으로 사용할 수 있는 정부 지원 AI 서비스(SKT A.ll, 카카오 Dr.TalkTalk, KT Eeumcube)가 가동되었습니다. 국내 B2C AI 접근성이 기본 인프라 수준으로 넓어지며 한국어 기반 에이전트 서비스 경쟁이 한층 치열해질 전망입니다. ([FelloAI](https://felloai.com/south-korea-free-ai/))

5. **[중요도: 중] NVIDIA, 경량 PyTorch LoRA·지식 증류 레시피 공개 (12/16)**
   NVIDIA가 무거운 트레이너 프레임워크 없이 Hugging Face 모델, PEFT, `torch.distributed`(FSDP2)만으로 LoRA SFT·Logit 증류·결정 모델 파인튜닝을 수행하는 컴팩트 PyTorch 레시피를 GitHub에 공개했습니다. 커스텀 학습 파이프라인을 직접 통제하려는 ML/백엔드 팀에 실용적인 기준선(baseline)을 제공합니다. ([AI Weekly Alert](https://aiweekly.co/alerts/nvidia-publishes-compact-lora-and-distillation-pytorch-recipes) / [NVIDIA-NeMo/Automodel](https://github.com/nvidia-nemo/automodel))

---

## 2. AI 산업 및 모델 동향

| 구분 | 핵심 내용 | 날짜 | 중요도 | 출처 |
| :--- | :--- | :--- | :---: | :--- |
| **OpenAI Skydive** | ChatGPT for macOS용 음성 기반 Computer Use 에이전트 출시 (Plus 이상 제공, Fastest 모드는 $500 Pro 한정) | 2026-12-15~16 | 상 | [AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-16) |
| **Google Gemini 무료 개방** | Gemini Agent(12/14, 한·미·캐·호) 및 macOS용 Gemini Computer Use(12/15, 한·미·인·일) 무료 티어 확대 | 2026-12-14~15 | 상 | [MeteoraWeb](https://meteoraweb.com/en/news/gemini-agent-google-launches-it-for-free-in-the-us-canada-australia-and-south-korea) |
| **Anthropic 경제·조직 보고서** | 미국 생산성 +0.3~1%p 추정, AI 노출 업종 주니어 채용 둔화 및 사내 43,000개 에이전트 운영 교훈 공개 | 2026-12-16 | 상 | [Anthropic](https://www.anthropic.com/research/economic-index-december-2026-report) |
| **한국 '모두의 AI'** | SKT·카카오·KT 3사 무료·무제한 AI 챗/에이전트 개시 (2027년 예산 약 2,500억 원, GPU 1,700억 원 규모 보도) | 2026-12-15 | 중 | [FelloAI](https://felloai.com/south-korea-free-ai/) |
| **AI 보안 위협 현실화** | Allstate SEC 공시(AI 사이버 공격 공식 인정) & Citrix NetScaler `CVE-2026-141110` 6시간 자율 악용 사례 | 2026-12-15~16 | 상 | [AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-16) |

- **무엇이 바뀌었는가:** 모델 벤치마크 경쟁의 중심이 '단일 질의응답'에서 **OS 직접 제어(Computer Use)**와 **장기 자율 에이전트 운영 효율**로 이동했습니다.
- **개발 생태계 영향:** Google이 한국을 1차 무료 대상국에 포함하면서, 로컬 앱 자동화·브라우저 작업 대행을 유료 API 없이 테스트할 수 있는 환경이 열렸습니다. 반면 AI 공격 자동화가 실전 피해를 내고 있어, 사내 AI 에이전트 도입 시 최소 권한(Least Privilege)과 네트워크 격리가 선택이 아닌 필수가 되었습니다.

---

## 3. 주목할 AI 주요 인터뷰

### Inside Anthropic 팟캐스트 론칭 — Jack Clark 및 Anthropic 연구진 대담 (2026-12-11, 최근 7일)
- **출연자 및 매체:** Anthropic 공식 팟캐스트 *Inside Anthropic* — Ep.01 공동창업자 **Jack Clark** × Alex Albert, Ep.02 **Stuart Ritchie, Eric Kauderer-Abrams, Emmanuel Ameisen** 등 연구진 ([공식 페이지](https://www.anthropic.com/podcast))
- **핵심 발언 요약:**
  - **Ep.01 (온보딩과 기업 문화):** Jack Clark은 모든 신규 입사자가 처음 듣는 문장인 *"Anthropic is not a normal company"*를 소개하며, 상업적 제품 출시 속도와 프론티어 안전성 연구 사이의 긴장을 조직 차원에서 어떻게 다루는지 설명했습니다.
  - **Ep.02 (과학 가속화):** 연구진은 *"AI가 100년의 과학 발전을 10년으로 압축할 수 있는가?"*라는 질문을 중심으로, 모델이 단순 문헌 요약을 넘어 실제 연구 가설 수립과 첫 발견 과정에 기여한 내부 사례를 공유했습니다.
- **시사점 및 한계:** 자사 공식 팟캐스트인 만큼 긍정적 비전과 안전 철학이 강조되는 성격이 있으므로, 실제 산업 파급력은 12월 16일 공개된 Economic Index의 객관적 고용·생산성 데이터와 함께 교차해 읽는 것이 균형 잡힌 시각입니다.

---

## 4. AI 개발 기술 트렌드

1. **[중요도: 상] 대규모 멀티 에이전트 운영의 새 병목: '에이전트 관료주의'와 권한 설계**
   - **핵심 개념:** Anthropic 사내 사례(12/16)에서 동시 실행 에이전트가 43,000개에 달하고 '사람 기준 1주 이상 소요 작업'에 쓰인 출력 토큰 비중이 3월 ~4%에서 ~70%로 급증했지만, 한 팀에서 하루 **61,435건**의 권한 요청이 쏟아지는 병목이 발생했습니다. ([BigGo Finance](https://finance.biggo.com/news/9b9d3ad4-95f9-420a-a799-4ff8f56bf9e4))
   - **기존 방식과 차이:** 과거에는 "에이전트가 코드를 얼마나 빨리 짜는가"가 관건이었다면, 이제는 **승인 피로도(Approval Fatigue)를 줄이면서도 사고를 막는 정책 기반 자동화(Policy-as-Code, Hooks)**가 핵심입니다.
   - **실무 활용:** 에이전트에게 포괄적 쓰기 권한을 주지 말고, 읽기 전용·테스트 실행은 자동 허용하되 배포·DB 변경·외부 전송만 차단/승인하는 경계선(`PreToolUse` 훅 등)을 코드로 정의해야 합니다.

2. **[중요도: 중] 트레이너 프레임워크 없는 경량 PyTorch 파인튜닝·증류 회귀 (12/16)**
   - **핵심 개념:** NVIDIA가 공개한 컴팩트 레시피는 대형 래퍼 프레임워크 대신 `PEFT` + `torch.distributed`(FSDP2) + 명시적 학습 루프만으로 LoRA와 Logit 기반 지식 증류를 구현합니다. ([AI Weekly Alert](https://aiweekly.co/alerts/nvidia-publishes-compact-lora-and-distillation-pytorch-recipes), [NVIDIA-NeMo/Automodel](https://github.com/nvidia-nemo/automodel))
   - **실무 활용:** 사내 도메인 소형 모델(예: Nemotron 3.5 Bolt E2B 등 2B~5B 활성 파라미터 모델)을 경량 증류해 저지연·저비용 분류/라우팅 엔드포인트로 붙일 때 디버깅 복잡도를 크게 줄여줍니다.

3. **[중요도: 중] Java / JVM 생태계의 MCP 표준화: Spring AI 2.0 vs LangChain4j**
   - **핵심 개념:** Java 진영에서 **Spring AI 2.0**(Spring Boot 4 정식 지원)이 STDIO·SSE·Streamable-HTTP 기반 MCP 서버/클라이언트 Starter와 어노테이션, Micrometer·Actuator 기반 토큰/지연 관측성을 기본 내장하며 기업용 표준으로 자리 잡고 있습니다. 반면 **LangChain4j**는 Spring 외 Quarkus·Micronaut·Plain Java 환경에서의 이식성과 방대한 커뮤니티 통합이 강점입니다. ([Spring Blog 12/01](https://spring.io/blog/2026/12/01/this-week-in-spring-december-1st-2026) / [Spring AI vs LangChain4j 비교](https://dev.to/jamilxt/spring-ai-vs-langchain4j-which-java-ai-framework-should-you-choose-in-2026-4mop))
   - **도입 기준:** 기존 Spring Boot 4 기반 팀이고 MCP·관측성이 핵심이라면 **Spring AI 2.0**, 프레임워크 종속을 피하거나 다양한 LLM/Vector DB를 실험해야 한다면 **LangChain4j**가 유리합니다. (구형 JDK/Spring Boot 2.x·3.x 환경에서는 호환 버전 확인 필수)

---

## 5. AI 개발 도구 업데이트

> 아래 항목은 2026년 12월 공식 릴리스 및 변경 내역(12/1~12/14) 기준으로 정리했습니다. ([Beevr.ai 12/11 정리](https://beevr.ai/blog/ai-coding-agent-news-december-2026) / [AI Prime Tech 12/03 비교](https://aiprimetech.io/blog/claude-code-vs-codex-vs-cursor-december-2026/))

1. **[중요도: 상] OpenAI Codex CLI 0.173~0.175 (12/2~12/9)**
   - **변경 내용:** `PreToolUse` 훅 실패 시 도구 호출 자체를 차단(0.173), 원격 플러그인 서명 검증 및 Windows/Linux 심볼릭 링크 샌드박스 제한 강화(0.174), **`codex exec --cloud`로 클라우드 작업 스크립트화 및 JSON 출력 지원**(0.175).
   - **실무 영향 (주의):** 구 명령어 `codex cloud`, `codex apply`가 제거되어 기존 CI/CD(GitLab CI 포함) 스크립트 점검이 필요합니다. 또한 12월 2일 GPT-5.6 계열이 피커에서 제거되었고 **12월 23일부터 기존 스레드가 GPT-6.2 Sol / GPT-6.1 Terra로 자동 전환**됩니다.

2. **[중요도: 상] Anthropic Claude Code 2.1.335~2.1.341 (12/1~12/9)**
   - **변경 내용:** 유료 플랜 터미널에서 원격 MCP 커넥터 직접 설정, 클라우드 세션에서 저장소 플러그인 로드, Enterprise Admin Console에서 팀 전체에 훅·상태줄 일괄 배포 및 샌드박스 내 저장 로그인 정보 격리 강화.
   - **실무 영향:** 개인용 CLI를 넘어 팀 표준 거버넌스 도구로 성숙했습니다. 단, Windows 네이티브 환경에서는 샌드박스 제약이 있으므로 WSL2 사용 또는 초기 승인 모드(`acceptEdits`) 운용이 안전합니다. ([junetapa 비교](https://junetapa.com/blog/dev/posts/ai-tools/claude-code-vs-codex-vs-cursor-2026-fall.html))

3. **[중요도: 중] Gemini CLI 0.73.0 보안 강화(12/8) & Google Jules 종료 예정(12/31)**
   - **변경 내용:** Gemini CLI 0.73.0이 쉘 래퍼 변형 검사와 **MCP OAuth Origin 일관성 검증**을 추가했습니다. 한편 Google의 개인용 CLI는 Antigravity CLI(`agy`)로 중심이 이동했으며, **Jules는 2026년 12월 31일 종료(읽기 전용 전환)** 예정입니다.

4. **[중요도: 중] GitHub Copilot 모델 교체(12/14) & Cursor → Grok Build 리브랜딩(11/30~12월)**
   - GitHub Copilot은 S2S 인증 GA·의존성 스캔을 도입하고 12월 14일 구형 모델 6종을 은퇴시켰습니다. Cursor는 **Grok Build**로 명칭을 변경하고 멀티플레이어 클라우드 에이전트와 개편된 Agents Window 오픈 베타를 진행 중입니다.

---

## 6. 오늘의 Skills / Plugins / MCP 추천

### 1) GitHub 공식 MCP Server (`github/github-mcp-server`)
- **링크:** [GitHub MCP Server 가이드](https://knightk.tistory.com/560) / [Top MCP Servers 카탈로그](https://skillsllm.com/insights/top-mcp-servers) (약 34,900 stars)
- **해결하는 문제:** PR Diff 분석, 이슈 조회·생성, GitHub Actions 빌드 실패 로그 확인을 터미널·브라우저 전환 없이 에이전트가 직접 수행합니다.
- **지원 도구:** Claude Code, Codex CLI, Cursor(Grok Build), GitHub Copilot 등 MCP 호환 클라이언트 전반.
- **설정 예시 (문서 기반 예시 — 직접 실행 미검증):**
```json
{
  "mcpServers": {
    "github": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "GITHUB_PERSONAL_ACCESS_TOKEN",
        "ghcr.io/github/github-mcp-server"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "YOUR_FINE_GRAINED_PAT"
      }
    }
  }
}
```
- **보안·운영 주의:** 반드시 특정 저장소에만 권한을 제한하고 만료일을 설정한 **Fine-grained PAT**를 사용하세요. 리뷰 전용이라면 `contents:read`, `pull_requests:read`만 부여하고 `contents:write`는 제외하는 것이 안전합니다.

### 2) Anthropic 공식 플러그인 저장소 (`anthropics/claude-plugins-official`)
- **링크:** [SkillsLLM Top MCP 카탈로그](https://skillsllm.com/insights/top-mcp-servers) (약 48,901 stars)
- **장점 및 주의:** Claude Code 2.1.335+의 클라우드·로컬 플러그인 로딩과 맞물려 검증된 공식 플러그인을 표준화하기 좋습니다. 서드파티 비공식 플러그인은 실행 권한과 네트워크 호출 범위를 사전 검토한 뒤 도입하세요.

---

## 7. 오늘의 AI 개발 꿀팁

### 1) 여러 AI 코딩 도구를 위한 단일 지침 파일(`AGENTS.md`) 통합 전략
Claude Code, Codex CLI, Cursor, Gemini CLI를 함께 쓸 때 도구마다 규칙을 중복 관리하면 쉽게 어긋납니다. 저장소 루트에 **`AGENTS.md`** 하나를 표준 규약으로 두고 각 도구가 이를 참조하게 맞추세요. ([junetapa 실전 가이드](https://junetapa.com/blog/dev/posts/ai-tools/claude-code-vs-codex-vs-cursor-2026-fall.html))

- **Claude Code:** 루트 `CLAUDE.md` 첫 줄에 `@AGENTS.md` 추가 (문서 기반 예시)
- **Gemini CLI:** `.gemini/settings.json`의 `context.fileName`에 `AGENTS.md` 지정 (문서 기반 예시)
- **실무 포인트 (.NET / Java / TypeScript 팀 공통):** `AGENTS.md`에 다음 3가지를 명시하면 환각과 빌드 오류를 크게 줄일 수 있습니다.
  1. 정확한 런타임·프레임워크 버전 (예: `.NET Framework 4.8` vs `.NET 8`, `JDK 21 + Spring Boot 4`, `React Native` 버전 — 레거시 .NET Framework 환경에서 현대 .NET 전용 API 사용 금지 명시)
  2. 금지 명령어 (프로덕션 DB 마이그레이션, `git push --force`, 비밀 키 출력 금지)
  3. 작업 완료 전 필수 실행 검증 명령 (예: `dotnet test`, `./gradlew test`, `npm run typecheck`)

### 2) Codex CLI `PreToolUse` 훅으로 위험 명령 사전 차단 (문서 기반 예시)
Codex CLI 0.173+부터는 `PreToolUse` 훅이 0이 아닌 종료 코드를 반환하면 도구 호출을 즉시 차단할 수 있습니다. 프로덕션 SQL Server 접속 문자열이나 `.env` 파일 읽기, `rm -rf` 같은 파괴적 명령을 훅 스크립트에서 정규식으로 차단해 두면 승인 피로도를 낮추면서 안전망을 확보할 수 있습니다. ([Beevr.ai](https://beevr.ai/blog/ai-coding-agent-news-december-2026))

---

## 8. 주목할 AI 개발 워크플로

### "탐색은 로컬 CLI, 반복·배치 수정은 클라우드 에이전트 + 결정적 테스트 게이트"
최근 실무 팀들은 단일 에이전트에 모든 작업을 맡기기보다 작업 성격에 따라 역할을 분리합니다. ([Developers Digest HN 분석](https://www.developersdigest.tech/blog/what-hacker-news-gets-right-about-ai-coding-agents-2026))

1. **범위 고정 (Human):** 변경 대상 파일과 수용 기준(Acceptance Criteria)을 작은 PR 단위로 쪼개 `AGENTS.md`·이슈에 명시.
2. **구현 및 자동 실행 (Coding Agent):** `codex exec --cloud` 또는 Claude Code가 코드 수정 후 린터·타입체크·단위 테스트(JUnit, xUnit, Jest)를 자동 실행.
3. **검증 게이트 (CI + Human):** AI가 생성한 PR을 사람이 통째로 읽기 전에 정적 분석·테스트 커버리지·보안 스캔으로 1차 필터링하고, 사람은 아키텍처·경계 조건·비즈니스 로직 위주로 리뷰.

- **적용 난이도:** 중 (기존 테스트 코드와 CI가 갖춰진 프로젝트일수록 효과가 즉각적)
- **주의:** 테스트가 빈약한 레거시(.NET Framework, 구형 Spring) 프로젝트에 자율 에이전트를 바로 투입하면 리뷰 부담만 폭증하므로, **특성 테스트(Characterization Test) 생성**부터 시작하는 것이 안전합니다.

---

## 9. 개발자 실무 경험 및 커뮤니티 논쟁

### 주제: "2026년 AI 코딩의 진짜 병목은 코드 생성 속도가 아니라 '검증 역량(Verification Capacity)'이다"
- **출처:** Hacker News 및 글로벌 개발자 커뮤니티 종합 분석 ([Developers Digest](https://www.developersdigest.tech/blog/what-hacker-news-gets-right-about-ai-coding-agents-2026)) 및 Anthropic 사내 에이전트 운영 보고서 ([BigGo Finance](https://finance.biggo.com/news/9b9d3ad4-95f9-420a-a799-4ff8f56bf9e4))
- **핵심 주장:** 에이전트가 코드를 생성하는 속도는 이미 사람의 리뷰 속도를 추월했습니다. 따라서 "코드 리뷰가 사라진다"기보다 **사람의 수동 리뷰를 줄이기 위해 타입 시스템·린터·결정적 자동 테스트·작은 Diff 구조가 훨씬 더 중요해졌다**는 진단이 지배적입니다.
- **실무 사례와 근거:** Anthropic 사내에서도 에이전트 메시지량과 장시간 작업 비중이 폭발적으로 늘었지만, 하루 6만 건이 넘는 권한 요청이 발생하며 "활동량(메시지 수)이 곧 생산성 향상을 뜻하지 않는다"는 점이 데이터로 확인되었습니다.
- **반론과 한계:** 자동 테스트와 정적 분석으로 잡아내기 어려운 **도메인 요구사항 오해, 미묘한 동시성 버그, 장기 유지보수 구조 훼손**은 여전히 시니어 개발자의 맥락 리뷰가 필수라는 반론이 강합니다.
- **지금 적용할 가치:** **높음.** AI 코딩 도구 구독을 늘리기 전에 팀 저장소의 테스트 자동화, 린트 규칙, PR 크기 제한부터 정비하는 것이 ROI가 가장 높습니다.

---

## 10. 오늘의 개발자 추천

### NVIDIA NeMo Automodel (PyTorch Native FSDP2 파인튜닝 라이브러리)
- **링크:** [github.com/nvidia-nemo/automodel](https://github.com/nvidia-nemo/automodel)
- **용도 및 주요 기능:** Hugging Face 모델을 PyTorch 분산 학습(FSDP2) 기반으로 바로 SFT·LoRA·지식 증류할 수 있는 네이티브 학습 라이브러리. 12월 기준 `Nemotron 3.5 Bolt E2B`, `Qwen4-35B-A3B` 등 최신 소형·MoE 모델 레시피를 제공합니다.
- **장단점:** 무거운 전용 프레임워크 대비 코드가 투명하고 커스터마이징이 쉽지만, 멀티 GPU/PyTorch 분산 학습 기본 이해가 필요합니다.
- **도입 난이도:** 중~상 (사내 전용 경량 모델 분류기·추출기를 직접 운영하려는 팀에 적합)

---

## 11. 오늘 바로 시도해 볼 것 (5~15분)

### 내 프로젝트에 공용 `AGENTS.md` + 검증 명령어 3줄 세팅하기
1. **준비 사항:** 현재 작업 중인 프로젝트(TypeScript, .NET, Java 등 아무 저장소) 루트 폴더와 사용 중인 AI 코딩 도구 1개.
2. **실행 단계:**
   - 프로젝트 루트에 `AGENTS.md`를 만들고 **① 정확한 언어/프레임워크 버전 ② 금지 작업 3가지 ③ 완료 전 필수 테스트/빌드 명령어**를 15줄 이내로 적습니다.
   - Claude Code를 쓴다면 `CLAUDE.md` 첫 줄에 `@AGENTS.md`를 추가합니다.
   - AI 도구에 `"지금 읽은 프로젝트 지침을 3줄로 요약해 줘"`라고 질문합니다.
3. **예상 결과 및 확인 방법:** AI가 프로젝트의 정확한 런타임 버전과 테스트 명령어를 정확히 짚어내면 성공입니다. 이후 작은 버그 수정 1건을 맡겼을 때 구버전/신버전 API 혼동 없이 테스트까지 스스로 돌리는지 확인해 보세요.

---

## 12. 앞으로 주목할 이슈 (향후 1~4주)

- **[확정] 2026-12-23:** OpenAI Codex의 구 GPT-5.6 계열 스레드가 **GPT-6.2 Sol / GPT-6.1 Terra**로 자동 전환 ([Beevr.ai](https://beevr.ai/blog/ai-coding-agent-news-december-2026))
- **[확정] 2026-12-31:** Google **Jules** 서비스 종료 및 읽기 전용 전환 ([Beevr.ai](https://beevr.ai/blog/ai-coding-agent-news-december-2026))
- **[예상] 2027년 초:** Google Gemini Agent 및 macOS용 Gemini Computer Use의 추가 국가·언어(한국어 지원 확대 여부 포함) 확장 및 OpenAI Skydive와의 실사용 비교 벤치마크 공개 ([MeteoraWeb](https://meteoraweb.com/en/news/gemini-agent-google-launches-it-for-free-in-the-us-canada-australia-and-south-korea))

---

**오늘 개발자가 가장 주목해야 할 변화:** AI 에이전트가 이제 채팅창을 넘어 **로컬 OS 화면 제어(Skydive·Gemini Computer Use 무료 개방)**와 **대규모 조직 내부 자율 실행(Anthropic 4.3만 에이전트)** 단계로 넘어가면서, 실무의 성패는 더 이상 "어떤 모델이 코드를 더 빨리 쓰느냐"가 아니라 **"최소 권한, 훅(Hooks) 기반 차단, 그리고 자동 테스트라는 검증 안전망을 얼마나 단단하게 설계하느냐"**로 완전히 옮겨가고 있습니다.
