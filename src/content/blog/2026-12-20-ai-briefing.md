---
title: "[2026-12-20] Anthropic 사전학습 차단·Meta Glimmer 1.5"
description: "Anthropic의 LLM 사전학습 연구 차단과 Meta Muse Glimmer 1.5 오픈 모델, Microsoft PQC 조기 전환, Spring AI 2.1.1 보안 패치 및 GitHub Apps OIDC 연동을 정리합니다."
pubDate: 2026-12-20
tags: ["AI", "데일리브리핑", "OpenWeights", "SpringAI", "GitHubActions", "보안"]
---

> **브리핑 기준일:** 2026년 12월 20일(KST) · 최근 24시간(12/18–12/19 UTC, 12/19–12/20 KST) 공식 발표·릴리스를 최우선으로 정리했으며, 아직 다루지 않은 최근 7일(12/15–12/17) 주요 모델·프레임워크 업데이트를 날짜와 함께 보완했습니다.

---

## 1. 오늘의 AI 핵심 브리핑

1. **[중요도: 상] Anthropic 'AI 연구 안전장치 확대' 발표 — 차기 Opus부터 LLM 사전학습 연구 차단 (12/18 UTC)**
   Anthropic 공동창업자 겸 책임 확장 책임자(RSO) Sam McCandlish가 공식 블로그를 통해 차기 Claude Opus 모델부터 LLM 사전학습(pretraining) 관련 연구 요청을 자동 차단한다고 발표했습니다. 차단 대상은 사전학습 데이터 큐레이션, 토크나이저, 모델 아키텍처, 옵티마이저, 스케일링 법칙 등 '연산 승수(compute multiplier)'를 키우는 연구 전반입니다. 요청이 차단되면 사용자에게 사유를 안내한 뒤 구형 모델(예: Claude Opus 5.5)로 폴백하며 API 사용자는 자동 리다이렉트를 선택(opt-in)할 수 있습니다. 또한 지난 11월 공개된 `Claude Fable 5.2`부터는 공개 모델이 LLM R&D 역량을 자가 가속하지 못하도록 학습 단계 자체의 역량 성장을 늦추기 시작했습니다. 반면 사내 연구 모델은 면제되며 일반 소프트웨어 개발, 금융·추천·사기 탐지 등 비(非)LLM 머신러닝, 대부분의 강화학습(RL) 및 GPU 커널 작업은 차단 대상에서 제외됩니다. ([Anthropic 공식 발표](https://www.anthropic.com/news/expanding-our-safeguards-on-ai-research))

2. **[중요도: 상] Meta 'Muse Glimmer 1.5' 공개 — 단일 GPU·32GB Mac용 30B·1M 컨텍스트 오픈 모델 (12/18 UTC)**
   Meta가 로컬 에이전트 워크플로와 코딩 자동화에 특화한 30B(약 29.6B 파라미터) 밀집(dense) 멀티모달 오픈 웨이트 모델 **Muse Glimmer 1.5**를 Apache 2.0 라이선스로 공개했습니다. 기존 1.0 대비 네이티브 **1M 토큰(1,048,576) 컨텍스트**와 텍스트·이미지·**비디오 입력**(화면 녹화 등)을 지원하며, 추론 강도(`low`–`xhigh`) 조절과 짧은 추론 추적·병렬 도구 호출을 강화했습니다. 로컬 추론 속도를 높이기 위해 소형 드래프터 모델 **DFlash-2** 기반 추측 디코딩(speculative decoding)과 네이티브 4비트 양자화 가중치(`NVFP4`·`INT4`)를 함께 제공해, 24GB VRAM 단일 GPU(RTX 4090 등)나 32GB 통합 메모리 Mac에서도 `ollama run muse-glimmer-1.5` 또는 `muse-inference`로 바로 구동할 수 있습니다. ([Hugging Face Meta Models](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) / [NVFP4 체크포인트](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-NVFP4) / [Ollama 라이브러리](https://ollama.com/library/muse-glimmer-1.5))

3. **[중요도: 상] Microsoft, 포스트퀀텀 암호(PQC) 전환 시한을 2027년 말로 2년 앞당겨 (12/18 UTC)**
   Microsoft Azure CTO Mark Russinovich가 공식 보안 블로그를 통해 핵심 제품·클라우드 인프라의 하이브리드 포스트퀀텀 암호(PQC) 전환 완료 목표를 기존 2029년에서 **2027년 말**로 단축하고 Linux Foundation 산하 Post-Quantum Cryptography Alliance(PQCA)에 합류한다고 밝혔습니다. 이번 가속화의 핵심 배경은 양자 컴퓨터 상용화 이전에 프론티어 AI 모델이 기존 암호 알고리즘의 새로운 수학적 공격 경로와 취약점을 빠르게 찾아낼 수 있다는 점입니다. 전날 Anthropic의 TLS P-384 전환 공지 및 GitHub AI Scan PQC 경고 출시와 맞물려, 백엔드 팀도 단순 TLS 버전 점검을 넘어 암호 민첩성(crypto-agility)과 하이브리드 키 교환 전환 일정을 내년 로드맵에 반영할 시점입니다. ([Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/18/accelerating-the-transition-to-stronger-cryptography/))

4. **[중요도: 중] NVIDIA 'Nemotron 3.5 Decision 8B' & Anthropic 플랫폼 관측·인증 업데이트 (12/15–12/17 UTC)**
   NVIDIA는 12월 15일 문장을 생성하지 않고 단일 순전파(single forward pass)만으로 선택지별 확률과 점수를 반환하는 8.49B "System 1" 의사결정 전용 모델 **Nemotron 3.5 Decision 8B**(`BF16`·`NVFP4`, 128K 컨텍스트, OpenMDW 1.1 라이선스)를 공개했습니다. 에이전트의 도구 선택, 프롬프트 인젝션 탐지, 고비용 모델 에스컬레이션 라우팅을 초저지연(RTX PRO 6000 기준 약 18ms, 구성에 따라 약 98ms 수준 보고)으로 처리해 비용과 지연 시간을 크게 줄여줍니다([NVIDIA Technical Blog](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/)). 한편 Anthropic 플랫폼은 12월 16일 **OpenTelemetry Export 정식 출시(GA)**(`telemetry-destinations-2026-08-11` 베타 헤더 제거)와 서드파티 앱 연동용 **Sign in with Claude (Beta)**, 17일 **Enterprise Frontier Safeguards (EFS)** 파트너 다운스트림 제공(Beta)을 연이어 추가했습니다([Anthropic Release Notes](https://platform.claude.com/docs/en/release-notes/overview)).

---

## 2. AI 개발 도구·프레임워크 업데이트

1. **[중요도: 상] Spring AI `2.1.1`·`2.0.4` 보안 패치(CVE 3건) 및 OpenAI 기본 모델·Redis 필터 변경 (12/18 UTC)**
   - **핵심 변경 및 보안 수정:** Spring Boot `4.2.1` 기반 **Spring AI `2.1.1`**과 Spring Boot `4.1.4` 기반 **`2.0.4`**가 Maven Central에 배포되었습니다. 두 릴리스는 MCP 서버 운영 환경에 직결되는 취약점 3건을 수정합니다: ① Streamable HTTP MCP 서버 스타터에 세션 유휴 타임아웃과 최대 세션 수 제한이 없어 메모리 고갈(DoS)이 발생하던 **CVE-2026-59490**(`max-sessions` 기본 `10000`, `session-idle-timeout` 기본 `30m` 도입), ② 비신뢰 PDF 처리 시 DoS를 유발하던 `ParagraphPdfDocumentReader`의 **CVE-2026-59491**, ③ 요청 본문 크기 제한 없이 힙 고갈을 유발하던 WebMVC MCP 트랜스포트의 **CVE-2026-59493**. 이와 함께 `2.1.1`에는 `GoogleGenAiDecisionModel`, Amazon Bedrock Converse Guardrails 지원, 누락됐던 Streamable HTTP용 `STDIO`·`WebClient` 클라이언트가 추가되었습니다.
   - **Breaking Change·마이그레이션 주의:** OpenAI `gpt-5-mini`·`gpt-image-1-mini` 은퇴에 맞춰 기본 모델이 **`gpt-5.4-mini`**와 **`gpt-image-2.6-flare`**로 바뀌었으므로 운영 서비스는 설정 파일에 모델 ID를 명시해 두어야 예기치 않은 모델 전환을 막을 수 있습니다. 또한 `RedisVectorStore.searchByText`가 필터 값을 자동 이스케이프하도록 수정되어 기존에 수동 이스케이프를 넣은 코드는 검색 실패를 피하려면 이를 제거해야 합니다. `2.1.1`은 Google GenAI Java SDK `2.x`를 채택했으므로 Spring AI 빈 대신 SDK 클라이언트를 직접 생성할 때는 기본 엔드포인트가 `v1`(함수 호출·프리뷰 모델 미지원)임을 감안해 `v1beta`를 명시해야 합니다. ([Spring Blog: Spring AI 2.1.1 and 2.0.4](https://spring.io/blog/2026/12/18/spring-ai-2-1-1-and-2-0-4-available-now))

2. **[중요도: 상] GitHub Apps 워크로드 페더레이션(Actions OIDC) 퍼블릭 프리뷰 (12/18 UTC)**
   - **핵심 변경:** GitHub Actions 워크플로가 장기 **GitHub App 개인키(`private-key`)를 시크릿에 저장하지 않고**, 런타임 **OIDC 토큰**을 교환해 단기 설치 액세스 토큰을 발급받는 워크로드 페더레이션이 퍼블릭 프리뷰로 열렸습니다. `actions/create-github-app-token@v3.5.0` 이상에서 `id-token: write` 권한과 `client-id`만 넘기면 작동하며, GitHub App 설정에서는 저장소·워크플로 파일·브랜치·이벤트 조건을 지정하는 정책을 앱당 최대 10개까지 등록할 수 있습니다.
   - **실무 주의:** 현재 프리뷰는 조직이 소유하고 해당 조직에만 설치된 비공개(private) GitHub App으로 제한되며, 페더레이션 정책이 남아 있는 동안에는 앱을 공개로 전환하거나 소유권을 이전할 수 없습니다. 무엇보다 신뢰된 워크플로 파일이나 그 워크플로가 실행하는 코드를 수정할 수 있는 사용자는 곧 앱 권한으로 API를 호출할 수 있으므로 브랜치 보호와 필수 코드 리뷰 규칙을 반드시 함께 적용해야 합니다. ([GitHub Changelog](https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/))

3. **[중요도: 상] .NET 생태계: Microsoft Agent Framework `.NET 1.28.0–1.29.0` 보안 격리·A2A RC & `Microsoft.Extensions.AI` 라우팅 패턴 (12월)**
   - **핵심 변경:** Microsoft Agent Framework `.NET 1.28.0`·`1.29.0`에서 선언적 워크플로의 HTTP/MCP 호출 보안이 크게 강화되었습니다. `.NET 1.29.0`에서는 워크플로가 호출할 수 있는 외부 도메인을 제한하는 **허용 호스트(allowed-host) 설정이 필수**가 되었고, 기본 MCP 핸들러가 호출마다 새 세션을 생성한 뒤 종료하도록 변경되어 워크플로 간 세션 상태 공유 위험을 차단했습니다. 동시에 타 팀·타 벤더 에이전트와 표준 JSON-RPC/HTTP로 통신하는 **A2A(Agent-to-Agent) Agent for .NET**이 Release Candidate(RC) 단계에 도달했습니다(클라이언트 쿠키 자동 유지도 보안상 비활성화).
   - **현대 .NET 아키텍처 패턴:** `Microsoft.Extensions.AI`(`11.1.0`+) 기반에서는 `RoutingChatClient`, `SemanticRoutingChatClient`, `OrderedFailoverChatClient`를 조합해 고난도 추론·저비용 라우팅·로컬 모델 장애 조치를 `IChatClient` 미들웨어로 일원화하고, 장기 작업에는 `AllowBackgroundResponses`와 `ContinuationToken`을 결합하는 패턴이 표준화되고 있습니다. `.NET 8`과 `.NET 9`가 2026년 11월 10일 지원 종료(EOS)에 들어감에 따라 해당 기능들은 **`.NET 10`·`.NET 11` 현대 .NET 타깃**을 기준으로 설계되었으며, 레거시 `.NET Framework 4.x` 애플리케이션은 SDK 직접 통합 대신 HTTP 게이트웨이 분리 전략이 필요합니다. ([Microsoft .NET Blog](https://devblogs.microsoft.com/dotnet/))

4. **[중요도: 중] 코딩 에이전트 관측성·로컬 백엔드 확장 흐름: OTel GA & 1M 로컬 모델 조합 (12/16–12/18 UTC)**
   - **핵심 변화:** 12월 18일 공개된 Anthropic **OpenTelemetry Export GA**로 Claude API 및 Managed Agents의 요청·토큰·툴 스팬을 별도 베타 헤더(`telemetry-destinations-2026-08-11`) 없이 Grafana·Datadog·Langfuse 등 OTLP 엔드포인트로 즉시 전송할 수 있게 되었습니다([Anthropic Release Notes](https://platform.claude.com/docs/en/release-notes/overview)). 여기에 Apache 2.0 라이선스 기반의 30B·1M 컨텍스트 **Muse Glimmer 1.5**가 Ollama·Hugging Face에 동시 배포되면서, 클라우드 한도·데이터 반출 규제가 엄격한 팀도 OpenCode·Aider·Cursor(Grok Build) 등 로컬 엔드포인트 호환 도구에서 장문 코드베이스 작업을 시험할 기반이 한층 넓어졌습니다.

---

## 3. 오늘의 실무 적용 가이드

### 1) Spring AI `2.1.1` / `2.0.4` MCP Streamable HTTP 보안 패치 및 호환성 점검
- **해결하는 문제:** `2.1.0` 이하 또는 `2.0.3` 이하 버전의 Spring AI로 Streamable HTTP MCP 서버를 운영 중이라면, 외부 요청이나 반복 재연결만으로 세션이 무기한 누적되어 JVM 힙이 고갈되는 `CVE-2026-59490`·`CVE-2026-59493`에 노출됩니다. 또한 패치 버전 업그레이드 시 OpenAI 기본 모델 변경과 Redis 필터 자동 이스케이프가 기존 검색·응답 동작을 바꿀 수 있습니다.
- **바로 써보는 버전·설정 예시 (공식 발표 기준 예시이며 프로젝트 빌드 구조와 옵션명을 확인해 적용하세요):**
```kotlin
// build.gradle.kts — Spring Boot 4.2.1 환경은 2.1.1, Spring Boot 4.1.4 환경은 2.0.4 사용
dependencies {
    implementation(platform("org.springframework.ai:spring-ai-bom:2.1.1"))
    implementation("org.springframework.ai:spring-ai-starter-mcp-server-webmvc")
}
```
```yaml
# application.yml — CVE-2026-59490 세션 상한·유휴 만료 및 모델 고정 예시
spring:
  ai:
    mcp:
      server:
        streamable-http:
          max-sessions: 2000          # 환경 동시 접속량에 맞춰 상한 조정 (기본값 10000)
          session-idle-timeout: 15m   # 0으로 두면 만료 비활성화 (기본값 30m)
    openai:
      chat:
        options:
          model: gpt-5.4-mini         # 기본값 의존 대신 명시적 모델 지정 권장
```
- **보안·권한·호환성 주의사항:**
  - **인증 대체 불가:** Spring 팀이 명시했듯 `max-sessions`와 `session-idle-timeout`은 자원 고갈을 막는 가드레일일 뿐 접근 제어를 대신하지 못합니다. 외부 노출 MCP 엔드포인트에는 반드시 Spring Security(OAuth2/JWT 또는 API 키)를 적용하세요.
  - **JDK·Spring Boot 범위:** Spring AI `2.1.1`은 **Spring Boot `4.2.1`**(및 해당 라인의 **JDK 17–25** 기준)을, `2.0.4`는 **Spring Boot `4.1.4`**를 기반으로 합니다. 구형 Spring Boot `3.x` 프로젝트는 메이저 호환성을 먼저 점검해야 합니다.
  - **코드 점검 2가지:** ① `RedisVectorStore.searchByText` 호출 전 문자열을 수동 이스케이프하던 유틸이 있다면 중복 이스케이프가 되므로 제거하세요. ② `ParagraphPdfDocumentReader`로 사용자 업로드 PDF를 파싱하는 서비스는 `2.1.1`/`2.0.4` 업그레이드와 함께 파일 크기·타임아웃 제한을 병행하세요.
- **공식 링크:** [Spring Blog: Spring AI 2.1.1 and 2.0.4](https://spring.io/blog/2026/12/18/spring-ai-2-1-1-and-2-0-4-available-now)

### 2) GitHub Apps OIDC 워크로드 페더레이션으로 CI/CD 개인키 시크릿 제거하기
- **해결하는 문제:** PR 자동 리뷰 에이전트나 릴리스 자동화 봇을 CI에서 실행하려면 조직 권한이 담긴 GitHub App의 장기 개인키(`PEM`)를 저장소 시크릿에 저장하고 주기적으로 교체해야 했습니다. 12월 18일 공개된 워크로드 페더레이션을 적용하면 정적 개인키 자체를 CI에서 없앨 수 있습니다.

```mermaid
flowchart LR
    A["GitHub Actions (main 브랜치 워크플로)"] -->|"id-token: write로 OIDC 토큰 발급"| B["GitHub App 페더레이션 정책 검증"]
    B -->|"저장소·파일·브랜치·이벤트 일치 시"| C["단기 설치 액세스 토큰 발급"]
    C -->|"최소 권한으로 PR·이슈 작업 수행"| D["보호된 저장소 API 호출"]
```

- **바로 써보는 GitHub Actions 워크플로 예시 (공식 변경 로그 기준 예시이며 조직 정책에 맞게 권한을 조정하세요):**
```yaml
# .github/workflows/agent-pr-review.yml
permissions:
  id-token: write   # OIDC 토큰 발급 필수 권한
  contents: read

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Generate GitHub App Token via OIDC
        id: app-token
        uses: actions/create-github-app-token@v3.5.0
        with:
          client-id: ${{ vars.GH_APP_CLIENT_ID }}
          # private-key 입력을 완전히 제거합니다.
      - name: Run agent review check
        env:
          GH_TOKEN: ${{ steps.app-token.outputs.token }}
        run: gh api user
```
- **GitLab CI/CD 병행 팁:** GitLab CI/CD를 사용하는 팀도 동일한 무(無)시크릿 원칙을 적용할 수 있습니다. GitLab Job의 `id_tokens:` 블록으로 OIDC JWT를 발급해 Vault·AWS·GCP·사내 토큰 브로커와 교환하고, 에이전트 컨테이너에는 정적 PAT 대신 단기 토큰만 주입하는 구조가 가장 안전합니다.
- **보안·권한·호환성 주의사항:**
  - **워크플로 변조 방어:** 페더레이션 정책이 특정 워크플로 파일과 브랜치에 바인딩되어 있더라도, 해당 브랜치의 `.github/workflows/*.yml`이나 실행 스크립트를 PR 없이 수정할 수 있다면 누구든 앱 권한을 탈취할 수 있습니다. **Branch Protection, `CODEOWNERS`(.github/workflows/ 지정), 필수 승인 리뷰**를 반드시 결합하세요.
  - **프리뷰 제약:** 조직 소유 비공개(private) GitHub App만 지원하며 앱당 최대 10개 정책까지 등록할 수 있습니다.
- **공식 링크:** [GitHub Changelog: GitHub Apps workload federation](https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/)

---

## 4. 개발자 커뮤니티 논쟁 & 실무 경험

### "안전장치인가, 사다리 걷어차기인가?" — Anthropic 'LLM 사전학습 연구 차단' 논쟁
- **출처:** [Anthropic 공식 블로그](https://www.anthropic.com/news/expanding-our-safeguards-on-ai-research) (2026-12-18) 및 [Hacker News 토론 스레드](https://news.ycombinator.com/item?id=50960304)·Reddit 커뮤니티
- **핵심 주장:** Anthropic은 차기 Opus 모델에서 토크나이저·아키텍처·옵티마이저·스케일링 등 LLM 사전학습 연구 요청을 차단하고, 지난 11월 Fable 5.2부터 공개 모델의 LLM R&D 능력 성장 속도 자체를 낮추겠다고 밝혔습니다. Sam McCandlish는 물리적 GPU와 달리 알고리즘 돌파구("연산 승수")는 논문과 코드로 즉시 복제되어 통제 불능의 AI 자가 발전이나 권위주의 국가의 추격을 도울 수 있다는 점을 근거로 들었습니다.
- **실제 사례와 근거:** 지난 6월 사전에 알리지 않은 비공개 필터를 적용했다가 거센 비판을 겪은 뒤, 이번에는 정책 문서와 구형 모델(Opus 5.5) 폴백 방식을 공개했습니다. 그러나 커뮤니티에서는 생물정보학·일반 머신러닝 연구자들이 모델 학습과 무관한 인접 코드 질의까지 최근 모델의 안전 필터에 걸려 거절당하는 과탐(false positive) 불편이 이미 누적되고 있다는 현장 경험이 쏟아졌습니다.
- **반론과 한계:** Hacker News와 오픈 웨이트 진영에서는 자사 내부 연구 모델은 규제에서 면제하면서 외부 연구자와 소규모 경쟁사의 LLM 연구만 차단하는 것은 전형적인 **사다리 걷어차기**(pulling up the ladder)이자 상업적 해자 구축이라는 비판이 거셉니다. 더구나 같은 날 Apache 2.0 라이선스로 30B·1M 컨텍스트의 **Muse Glimmer 1.5**가 공개되는 등 고성능 오픈 웨이트 모델이 빠르게 확산되고 있어, 단일 폐쇄형 API 벤더의 질의 차단만으로 알고리즘 연구 확산을 막기 어렵다는 현실적 한계도 지적됩니다.
- **지금 적용할 가치:** **높음.** 거대 연구소의 안전 철학 논쟁과 별개로 실무 개발자는 **특정 상용 모델의 정책 변경이나 과탐 거부에 사내 워크플로가 묶이는 위험**을 직시해야 합니다. `Microsoft.Extensions.AI`의 `RoutingChatClient`·`OrderedFailoverChatClient`나 `Spring AI` 추상화 계층을 통해 클라우드 모델 거부·장애 시 대체 모델이나 `Muse Glimmer 1.5` 같은 사내 오픈 웨이트 엔드포인트로 전환할 수 있는 **벤더 중립 라우팅·폴백 구조**를 갖추는 것이 실질적인 대비책입니다.

---

## 5. 오늘 바로 시도해 볼 것 (5–15분)

### Spring AI 취약 버전·정적 GitHub App 키 점검 & `Muse Glimmer 1.5` 로컬 시동 확인 (10분)
1. **준비 사항:** PowerShell 또는 Bash, 점검할 사내/개인 저장소(`git`), (선택) 로컬 Ollama 최신 버전 + 24GB 이상 VRAM GPU 또는 32GB 이상 통합 메모리 Mac
2. **실행 단계:**
   - **1단계 (저장소 내 Spring AI 구버전·GitHub App 정적 키 스캔):**
     ```powershell
     # 1) Spring AI 2.1.0 이하 / 2.0.3 이하 및 RedisVectorStore.searchByText 사용처 점검
     git grep -n -E "spring-ai.*2\.(0\.[0-3]|1\.0)|searchByText\("

     # 2) GitHub Actions 워크플로에서 정적 private-key 기반 앱 토큰 발급 여부 확인
     git grep -n -E "create-github-app-token|private-key:" .github/workflows/
     ```
   - **2단계 (사양이 충족되는 로컬 머신에서 Muse Glimmer 1.5 1M 오픈 모델 테스트 — 선택):**
     ```bash
     # Ollama로 Meta Muse Glimmer 1.5 다운로드 및 실행
     ollama run muse-glimmer-1.5
     ```
     프롬프트 예시: `"다음 Java/C# 코드에서 동시성 문제나 예외 처리 누락 2가지를 짚고 최소 수정 패치만 제안해 줘."`
3. **성공 확인 방법:** `git grep`에서 취약한 Spring AI 버전(`2.1.0` 이하·`2.0.3` 이하)이나 정적 `private-key` 워크플로가 발견되면 즉시 업그레이드·OIDC 전환 이슈를 등록합니다. 로컬 Ollama 테스트를 실행한 경우 단일 GPU/Mac 메모리 환경에서 툴 호출·코드 리뷰 응답이 정상 스트리밍되면 로컬 폴백 후보로 바로 벤치마크할 수 있습니다.

---

## 6. 앞으로 주목할 일정 (향후 1–4주)

- **[확정] 2026-12-23:** OpenAI Codex의 구 `GPT-5.6` 계열 기존 스레드가 `GPT-6.2 Sol` / `GPT-6.1 Terra`로 자동 전환
- **[확정] 2026-12-30:** GitHub Copilot 코드 리뷰 과금 기본값 변경 적용
- **[확정] 2026-12-31:** Google **Jules** 서비스 종료(읽기 전용 전환), **Vercel AI SDK 5** 공식 지원 종료, **LangSmith Plus** 무료 제공 종료
- **[확정] 2027-01-01:** Google **Gemini 3.8 Flash·3.6 Flash** API 가격 2배 인상
- **[확정] 2027-01-05 이후:** Claude Code 유료 구독의 커스텀 프록시·CA 환경 요청 경로 일부가 `/v1/messages/` 하위로 변경
- **[확정] 2027-01-05–09:** 미국 라스베이거스 **CES 2027** (NVIDIA 기조연설 및 에이전트·로컬 추론 로드맵 발표 예정)
- **[확정] 2027-01-06:** OpenAI API `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts` 정식 종료 ([OpenAI Deprecations](https://developers.openai.com/api/docs/deprecations))
- **[확정] 2027-01-08:** Amazon Bedrock에서 **Claude Opus 4.1** 정식 은퇴
- **[확정] 2027-01-14:** OpenAI API **`gpt-4o`**, **`gpt-4o-mini`**, **`gpt-4.1`**, **`gpt-4.1-mini`** 정식 종료 ([OpenAI Deprecations](https://developers.openai.com/api/docs/deprecations))
- **[확정] 2027-01-20 & 01-22:** OpenAI 1세대 오디오·리얼타임 모델 종료(1/20) 및 Anthropic `claude-opus-4-5-20251101`·`claude-opus-4-1-20250805` 종료(1/22)
- **[예상] 2026년 12월 말–2027년 1월 초:** `Muse Glimmer 1.5` 코딩·도구 호출 독립 벤치마크 확산 및 차기 Claude Opus 사전학습 차단 필터의 실전 과탐(false positive) 사례 검증

---

**오늘 개발자가 가장 주목해야 할 변화:** Anthropic이 차기 Opus의 **LLM 사전학습 연구 차단**을 선언한 같은 날 Meta가 단일 GPU·32GB Mac에서 1M 컨텍스트로 도는 Apache 2.0 모델 **Muse Glimmer 1.5**를 내놓고, Microsoft는 AI 위협을 이유로 **포스트퀀텀 암호 전환 시한을 2027년 말로 앞당기며**, Spring AI(`2.1.1`)·GitHub Apps(Actions OIDC)·Microsoft Agent Framework(`.NET 1.29.0`)가 일제히 **MCP 세션 제한·정적 키 제거·호스트 격리**를 강화한 것은 클라우드 모델 종속을 줄이고 에이전트·인프라 경계 보안을 코드 수준으로 내재화해야 할 시점이 이미 도래했음을 보여줍니다.
