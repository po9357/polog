---
title: "[2026-12-21] SpannerCG 오픈소스·GitHub 'Fake-Fix' 경보"
description: "Google SpannerCG 코드 그래프 MCP 공개, GitHub 이슈 'Fake-Fix' 악성코드 경보, OpenAI Etched 커널 97% 달성, Spring Cloud 2026.0.1 보안 패치 및 MITNC-1.0 논쟁을 정리합니다."
pubDate: 2026-12-21
tags: ["AI", "데일리브리핑", "SpannerCG", "보안", "SpringCloud", "MCP"]
---

> **브리핑 기준일:** 2026년 12월 21일(KST) · 최근 24–48시간(12/19–12/20) 공식 발표·보안 경보·커뮤니티 동향을 최우선으로 정리했으며, 아직 다루지 않은 최근 7일(12/16–12/18) 주요 모델·프레임워크 릴리스를 날짜와 함께 보완했습니다.

---

## 1. 오늘의 AI 핵심 브리핑

1. **[중요도: 상] GitHub 이슈 'Fake-Fix' 악성코드 경보 — Codex·Claude Code 등 45개 이상 저장소 표적 (12/19 EST, 12/20 KST)**
   공격자들이 `openai/codex`, `anthropics/claude-code`, Bambu Studio, Audacity, v2rayN 등 45개 이상 오픈소스 저장소의 실제 버그 이슈에 맥락 맞춤형 '가짜 해결책' 댓글을 다는 사회공학 캠페인이 포착되었습니다. 댓글은 원문의 에러 코드, 로그, 버전을 정교하게 인용한 뒤 난독화된 PowerShell 한 줄 명령 실행을 유도합니다. 해당 명령을 실행하면 문자열 조각을 조합해 `syslog[.]sbs` 등 명령제어(C2) 도메인을 호출하고, 인메모리 로더를 거쳐 정상 유틸리티로 위장한 `runtime.exe` 인포스틸러를 내려받아 브라우저 비밀번호·쿠키·세션 토큰을 탈취합니다. 실제 Claude Code 이슈 제보자가 명령을 실행해 피해를 입은 사례도 확인되었으므로, 이슈 댓글의 터미널 스니펫 복사·실행을 전면 금지해야 합니다([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)).

2. **[중요도: 상] Google Cloud, 코드 그래프 MCP 도구 `SpannerCG` 오픈소스 공개 — 토큰 최대 50% 절감 (12/19 UTC/KST)**
   Google Cloud가 AI 코딩 에이전트의 탐색 비용을 줄이는 오픈소스 코드 그래프 인덱서 및 MCP 서버 **SpannerCG**를 공개했습니다. 기존 에이전트는 코드를 한 줄 쓰기 전에도 `grep`과 전체 파일 읽기에 대화 턴과 토큰 예산의 40–60%를 소모하며, 상태 유지 세션 특성상 초반 파일 토큰이 후속 턴마다 반복 과금되는 구조적 비효율이 컸습니다. `SpannerCG`는 심볼 정의·호출 경로(`calls`, `imports`, `extends` 등)·영향 반경(blast radius)을 Cloud Spanner Graph 또는 로컬 Docker 컨테이너(Spanner Omni)에 저장해 에이전트가 `spannercg_explore`로 필요한 조각만 조회하게 합니다. Google 내부의 다중 파일 오픈소스 저장소 A/B 테스트에서는 최대 **50% 적은 토큰**과 **65% 적은 도구 호출**을 기록했으며, 소스 코드 원문은 로컬 또는 고객 환경에 남고 구조 메타데이터만 저장됩니다([Google Cloud Blog](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner) / [GitHub: cloudspannerecosystem/spannercg](https://github.com/cloudspannerecosystem/spannercg)).

3. **[중요도: 상] OpenAI × Etched 협업 — 사전학습에 없던 ASIC용 추론 커널, 28시간 만에 97% 성능 달성 (12/18 PST, 12/19 KST)**
   OpenAI가 트랜스포머 전용 ASIC 스타트업 Etched와 진행한 저수준 커널 자동 생성·최적화 결과를 공개했습니다. OpenAI 모델은 사전학습 데이터에 전혀 포함되지 않았던 Etched 칩 아키텍처 문서와 하드웨어 성능 프로파일링 피드백 루프만 받아 `Kimi-K3 Gated MLA` 커널을 처음부터 작성했고, **28시간 만에 이론상 성능 상한선(roofline)의 97%**에 도달했습니다(참조 출력 대비 코사인 유사도 `0.999` 초과). 이미 인간 엔지니어와 다른 에이전트가 튜닝한 커널도 추가 개선해 `Kimi-K3-2.8T` prefill 처리량을 30시간 만에 `+14.21%`, `DeepSeek-V3.1 (671B)` decode 성능을 동시성 1/16/256 기준 각각 `+27%`·`+49%`·`+116%`(KL 발산 `0.015` 이하), `Kimi KDA` decode를 동시성 8 기준 `+21.25%` 끌어올렸습니다. 코딩 에이전트가 일반 애플리케이션 개발을 넘어 미지의 하드웨어 문서 기반 성능 최적화 영역으로 확장되고 있음을 보여줍니다([OpenAI 공식 블로그](https://openai.com/index/faster-inference-with-etched/)).

4. **[중요도: 중] Meta 'Project Vellum' 법원 문건 공개 — AI 학습용 도서 2,000만 권 목표 '파괴적 스캔' 실태 (12/16 보도, 최근 7일)**
   저자·출판사 저작권 소송(`Kadrey v. Meta`)에서 공개된 법원 문서에 따르면, Meta는 `Muse Spark` 계열 모델 학습을 위해 종이책을 대량 구매해 제본 등을 절단한 뒤 고속 스캐너로 디지털화하는 비밀 프로젝트 **Project Vellum**을 가동해 왔습니다. 문건상 목표는 최대 2,000만 권(2025년 말 기준 약 239만 권 구매·주문, 123만 권 이상 스캔)이었으며 STEM 교과서 중심의 'Golden List' 확보 과정에서 글로벌 스캐너 재고에 영향을 줄 만큼 장비를 확보한 것으로 나타났습니다. 불법 복제 사이트 도서는 위법이지만 합법 구매 도서의 스캔은 공정이용(fair use)으로 볼 수 있다는 선행 Anthropic 판결이 직접적 계기로 작용했으며, 데이터 확보 비용과 저작권 분쟁이 프론티어 학습 파이프라인을 물리적 공급망 영역까지 끌어들이고 있습니다([The Guardian](https://www.theguardian.com/technology/2026/dec/16/meta-plan-to-scan-destroy-books-ai-training-project-vellum)).

---

## 2. AI 개발 도구·프레임워크 업데이트

1. **[중요도: 상] Spring Cloud `2026.0.1` (Paddington) GA — Gateway·Config 보안 CVE 8건 일괄 패치 (12/18 UTC)**
   - **핵심 변경 및 보안 수정:** Spring Boot `4.2.1` 기반 유지보수 릴리스 트레인 **Spring Cloud `2026.0.1`**이 Maven Central에 배포되었습니다. 운영 환경에서 즉시 점검해야 할 취약점 8건이 포함되어 있습니다: ① Gateway의 `LocalResponseCache`가 타 클라이언트 응답을 노출하던 `CVE-2026-123901`, `Host` 헤더 기반 `Forwarded` 인젝션(`CVE-2026-59461`), 권한 있는 사용자에게 민감정보가 노출되던 `CVE-2026-59482`, gRPC 경로 탐색(`CVE-2026-59486`), 메모리 과다 소모 DoS(`CVE-2026-59487`), ② Config Server의 커스텀 모니터 경로 웹훅 서명 검증 우회(`CVE-2026-59447`)와 로그 인젝션(`CVE-2026-59453`), ③ Commons의 `busenv` 환경 키 allow-list 미적용(`CVE-2026-123883`).
   - **기능 개선 및 실무 영향:** Spring Cloud OpenFeign에 다중 OAuth2 클라이언트 등록 ID 지원과 HTTP/2 클라이언트의 `disable-ssl-validation` 적용이 추가되었고, Spring Cloud Consul은 gRPC 헬스체크와 대용량 YAML 설정을 지원합니다. Spring AI `2.1.1`(Boot `4.2.1` 기반)과 같은 마이크로서비스 BOM을 쓰는 Java 팀은 `spring-cloud-dependencies`를 `2026.0.1`로 함께 올리는 것이 안전합니다([Spring Blog: Spring Cloud 2026.0.1](https://spring.io/blog/2026/12/18/spring-cloud-2026-0-1-has-been-released)).

2. **[중요도: 상] Google Antigravity `v2.42.0`: `Gemini Helium` 4단계 추론·파트너 플러그인 16종·도메인 격리 (12/17–18 UTC)**
   - **핵심 변경:** Google Antigravity `v2.42.0`이 비즈니스 계정을 포함한 전 플랜에 `Gemini Helium`을 통합해 `Low`·`Medium`·`High`·`XHigh` 4단계 추론 강도와 Orchestrator 실행기 연동을 지원합니다. 설정 화면을 Preferences·Agent·System 3개 범주로 재구성하고, 내장 브라우저 피커의 'Add to Chat' 컨텍스트 주입, 이미지 트랙패드 핀치 줌, 대화 내 인터랙티브 자동화 카드, 마켓플레이스 파트너 플러그인 16종을 추가했습니다(개선 17건·버그 수정 21건).
   - **보안·실무 주의:** 내장 브라우저에서 비밀번호 관리자 볼트 도메인 접근을 차단하는 등 에이전트 경계 보안이 강화되었습니다. 팀 내 자동화 카드와 브라우저 워크플로를 도입할 때는 외부 SaaS 도메인 허용 목록을 최소 범위로 유지하는 것이 좋습니다([Antigravity Changelog](https://antigravity.google/docs/changelog/)).

3. **[중요도: 중] GitHub Copilot `MCP Apps` 퍼블릭 프리뷰 & Usage Metrics API 앱 버전 추적 (12/16–17 UTC)**
   - **핵심 변경:** GitHub Copilot 앱에서 연결된 MCP 서버가 일반 텍스트 대신 인터랙티브 UI를 반환해 대화창이나 사이드 패널에 띄우는 **MCP Apps**가 퍼블릭 프리뷰로 출시되었습니다. 예를 들어 Datadog 지연 차트, Excalidraw 아키텍처 다이어그램, 동적 입력 폼을 채팅 맥락을 벗어나지 않고 조작할 수 있으며, UI를 제공하지 않는 기존 MCP 도구는 그대로 텍스트 모드로 동작합니다.
   - **운영 관리 개선:** 12월 17일에는 엔터프라이즈·조직별 Copilot 사용량 지표 API에 `totals_by_copilot_app.last_known_app_version` 필드가 정식(GA) 추가되어, 조직 내 구버전 Copilot 클라이언트 현황을 추적하고 장애 대응 시 배포 버전을 바로 확인할 수 있습니다([MCP Apps Changelog](https://github.blog/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/) / [Usage Metrics API Changelog](https://github.blog/changelog/2026-12-17-copilot-app-versions-now-available-in-the-usage-metrics-api-ga/)).

4. **[중요도: 중] React Native AI(`@react-native-ai/apple`) 온디바이스 패턴 & `dotnet/extensions` `IDecisionClient` (12/15–19)**
   - **TypeScript / React Native:** Callstack의 `react-native-ai` 생태계(`@react-native-ai/apple`)가 Xcode 27·iOS 27 시뮬레이터 환경에서 Vercel AI SDK 표준 함수(`generateText`, `streamText`, `tool()`)로 Apple Foundation Models 온디바이스 추론과 `model.prepare()` 사전 로딩을 연결하는 패턴이 실무 레퍼런스로 자리 잡고 있습니다. 네트워크 의존성이나 클라이언트 API 키 노출 없이 요약·분류 기능을 구현할 수 있으나, 플랫폼 버전(`iOS 26+`·New Architecture)과 로컬 툴 호출 한계를 먼저 검증해야 합니다([GitHub: callstackincubator/ai](https://github.com/callstackincubator/ai)).
   - **.NET 생태계:** `dotnet/extensions`(`Microsoft.Extensions.AI`)는 Modern Lifecycle 지원 정책 확정과 함께 실험적 `IDecisionClient` 추상화를 통해 `.NET 10`·`.NET 11` 현대 .NET DI 파이프라인에서 자유 생성 대신 확정적 선택지 확률을 반환하는 라우팅·판별 모델을 표준화하고 있습니다(레거시 `.NET Framework 4.x` 직접 통합 비권장, [GitHub: dotnet/extensions Releases](https://github.com/dotnet/extensions/releases)).

---

## 3. 오늘의 실무 적용 가이드

### 1) `SpannerCG` + SCIP로 Java·C#·TypeScript 다중 언어 코드 그래프 MCP 구축하기
- **해결하는 문제:** 백엔드(Java/C#)와 프론트엔드(TypeScript)가 분리된 멀티 레포 환경에서 코딩 에이전트는 참조 관계를 몰라 수십 개 파일을 반복 탐색하거나 간접 호출자를 누락한 채 코드를 수정합니다. `SpannerCG`를 CI/CD와 연결하면 컴파일러가 검증한 호출 그래프를 MCP로 즉시 조회할 수 있습니다.

```mermaid
flowchart LR
    A["GitLab CI (SCIP 인덱스 생성)"] -->|"spannercg index / sync"| B["Cloud Spanner 또는 Spanner Omni (로컬)"]
    B -->|"구조 메타데이터 조회 (spannercg_explore)"| C["코딩 에이전트 (Antigravity / Claude Code / Codex)"]
    D["로컬 저장소 소스 코드"] -->|"필요한 파일·라인만 직접 열람"| C
```

- **바로 써보는 로컬 Spanner Omni + 에이전트 연결 예시 (공식 문서 기준 예시이며 Docker·포트 환경에 맞게 확인이 필요합니다):**
```bash
# 1. 로컬 Spanner Omni 컨테이너 기동 (Node.js 22.16+ 및 Docker 필요)
docker run -d --name spannercg-omni --network host --cpus=4 -v spannercg-omni:/spanner \
  us-docker.pkg.dev/spanner-omni/images/spanner-omni:2026.r4-lts.1 start-single-server

# 2. CLI 설치 및 로컬 백엔드 연결 (Cloud Spanner 없이 127.0.0.1:15000 사용)
npm i -g @google-cloud/spannercg
spannercg setup --backend omni

# 3. 저장소 파일 분류 및 인덱싱 (컴파일러 검증이 필요하면 --scip 옵션 병행)
cd your-project
spannercg census
spannercg index --store-source
```
```yaml
# .gitlab-ci.yml — Java(Maven/Gradle) 프로젝트 머지 시 SCIP 기반 증분 동기화 개념 예시
sync-spannercg:
  stage: deploy
  image: node:22
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
  script:
    - npm i -g @google-cloud/spannercg
    # scip-java 등으로 생성한 SCIP 아티팩트가 있으면 --scip으로 전달
    - spannercg sync
```
- **보안·권한·호환성 주의사항:**
  - **런타임 및 네트워크 제약:** `SpannerCG` CLI는 **Node.js `22.16` 이상**이 필요합니다. 로컬 Spanner Omni의 `start-single-server`는 루프백(`127.0.0.1:15000`)에만 바인딩되므로 `--network host`가 필수이며(`-p 15000:15000` 포트 포워딩 불가), Windows/macOS Docker Desktop에서는 **Enable host networking** 설정(4.34+)을 켜야 합니다.
  - **Java / .NET / TS 지원 범위:** `--scip` 기반 컴파일러 검증 정확도는 **Java, C#, TypeScript/JavaScript, Kotlin, Go, Python, Rust, Ruby, C/C++** 등에서 지원됩니다. 다만 레거시 `.NET Framework 4.x`의 구형 MSBuild 솔루션은 최신 `scip-dotnet` 인덱서와 호환되지 않을 수 있어 현대 `.NET 8/10/11` SDK 스타일 프로젝트부터 우선 적용하고, 구형 저장소는 기본 best-effort 인덱싱을 활용하는 것이 안전합니다.
  - **최소 권한:** 커밋되는 `spannercg.json`에는 저장소 ID와 제외 패턴만 담기며 GCP 프로젝트·인스턴스 좌표는 포함되지 않습니다. 팀 공유 Cloud Spanner 운영 시 일반 개발자 계정에는 `roles/spanner.databaseReader` 읽기 전용 권한만 부여하세요.
- **공식 링크:** [Google Cloud Blog: SpannerCG](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner) / [GitHub: cloudspannerecosystem/spannercg](https://github.com/cloudspannerecosystem/spannercg)

### 2) GitHub 'Fake-Fix' 공격을 막는 개발팀 터미널·자격증명 방어 수칙
- **해결하는 문제:** 개발자가 이슈 트래커에서 에러 해결책을 찾다가 공격자가 심어 둔 난독화 PowerShell·Bash 한 줄 명령을 복사해 실행하면, 작업 PC의 `.env` 시크릿과 브라우저 세션 쿠키·GitHub 토큰이 수 초 만에 유출됩니다.
- **바로 적용하는 팀 점검·예방 패턴 (운영 환경 기준 보수적 수칙):**
  1. **이슈 댓글 원라이너 실행 금지 원칙:** `iex`/`Invoke-Expression`, `-EncodedCommand`, 문자열 결합으로 URL을 조립하는 스크립트는 어떤 이유로도 로컬 셸에 바로 붙여넣지 않습니다. 검증이 필요하면 일회용 Docker 컨테이너나 네트워크가 차단된 샌드박스에서 먼저 코드를 펼쳐 읽습니다.
  2. **영구 시크릿 제거:** 개발자 PC의 `.env`와 Windows 자격증명 관리자에 장기 클라우드 키·PAT를 두지 말고, GitHub/GitLab CI에서는 OIDC 단기 토큰, 로컬에서는 만료 시간이 짧은 SSO/ADC 세션을 사용합니다.
- **보안·권한·호환성 주의사항:**
  - **PowerShell `ExecutionPolicy` 한계:** Windows의 `Restricted`나 `RemoteSigned` 정책은 `.ps1` 파일 실행만 제한할 뿐, 터미널에 직접 붙여넣는 `-Command` 또는 `iex (irm ...)` 인메모리 실행은 막지 못합니다. 정책 설정만으로 방어가 된다고 오해하면 위험합니다.
  - **이미 실행한 경우 대응:** 의심 명령을 실행한 PC에서 바로 비밀번호를 바꾸면 새 세션과 키 입력까지 재탈취될 수 있습니다. 즉시 네트워크를 분리하고 **별도의 깨끗한 단말**에서 GitHub/GitLab PAT, SSH 키, 클라우드 IAM 키, 브라우저 활성 세션을 전수 폐기·재발급하세요.
- **출처 링크:** [BleepingComputer: Fake fixes in GitHub Issues](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)

---

## 4. 개발자 커뮤니티 논쟁 & 실무 경험

### `MIT + NO CLAUDE (MITNC-1.0)` 열풍 — "AI 연구 제한에 대한 정당한 반격인가, 오픈소스 원칙 훼손인가?"
- **출처:** [GitHub: the-shop/mitnc](https://github.com/the-shop/mitnc) (GitHub 스타 11,894개 확인) 및 [Hacker News 토론](https://news.ycombinator.com/item?id=50966598) (2,072포인트, 댓글 499개, 2026-12-19–20)
- **핵심 주장:** 12월 18일 Anthropic이 차기 Opus 모델부터 LLM 사전학습 연구 요청을 차단하면서 자사 내부 모델은 면제한 직후, 개발사 `the-shop`이 공개 데이터·코드로 성장한 AI 연구소가 외부 연구자의 학습 연구만 막는 비대칭성에 항의하며 `MITNC-1.0` 라이선스를 발표했습니다. 일반 이용자에게는 MIT와 동일한 자유를 허용하되, `Section 2(Excluded Party)`로 Anthropic 임직원·크롤러(`ClaudeBot` 등)·학습 파이프라인·내부 모델의 사용과 학습을 명시적으로 금지하고 파생물에도 동일 제한을 승계(flow-down)하도록 설계했습니다.
- **실제 사례와 근거:** 공개 하루 만에 GitHub 스타 1만 1천 개를 돌파하고 HN 1위에 오르며, 커뮤니티 내 'Cancel Claude' 불매 여론과 맞물려 대형 AI 연구소에 대한 개발자들의 신뢰 균열을 드러냈습니다. 특히 텍스트·데이터 마이닝(TDM) 거부 조항을 라이선스 본문에 기계 판독 형태로 내장하려는 시도가 주목받았습니다.
- **반론과 한계:** 제작자와 HN 다수 댓글이 인정하듯 특정 기업·집단을 배제하는 조건은 **OSI(Open Source Initiative) 오픈소스 정의의 '차별 금지 원칙'을 어기므로 정식 오픈소스 라이선스가 아닌 Source-Available(소스 공개) 라이선스**입니다. 또한 기업 개발팀이 의존성 트리에 비표준 배제 라이선스 패키지를 무심코 들이면 사내 오픈소스 컴플라이언스 검수에 걸릴 수 있고, 공개 웹 크롤링·학습 차단 조항의 실제 법적 집행력도 아직 검증되지 않았습니다.
- **지금 적용할 가치:** **참고용(상용·사내 라이브러리 채택 비권장).** AI 기업의 정책 변화에 대한 개발자 여론을 읽는 지표로는 의미가 크지만, 실무 코드베이스와 사내 공개 패키지에는 여전히 법무 예측 가능성이 검증된 표준 OSI 라이선스(MIT·Apache 2.0)를 유지하고, 크롤링·학습 통제는 `robots.txt`·이용약관·접근 인증으로 분리하는 것이 안전합니다.

---

## 5. 오늘 바로 시도해 볼 것 (5–15분)

### Spring Cloud `2026.0.1` 패치 대상 및 `SpannerCG` 실행 환경 사전 점검하기 (10분)
1. **준비 사항:** PowerShell 또는 Bash, 운영 중인 Java/Spring 저장소(`git`), Node.js(선택)
2. **실행 단계:**
   - **1단계 (Spring Cloud 취약 설정·구버전 점검):**
     ```powershell
     # Spring Cloud 2026.0.0 이하 버전 또는 Gateway 캐시·Config 모니터·busenv 설정 흔적 검색
     git grep -n -E "spring-cloud-dependencies|2026\.0\.0|LocalResponseCache|busenv|spring\.cloud\.config\.server\.monitor"
     ```
   - **2단계 (SpannerCG 로컬 도입 전 Node.js 및 Docker 조건 확인):**
     ```powershell
     # Node.js 22.16+ 여부 및 Docker 데몬 상태 확인
     node --version
     docker version --format "{{.Server.Version}}"
     ```
   - **3단계 (저장소 내 외부 PowerShell 다운로드 패턴 점검):**
     ```powershell
     # CI 스크립트나 문서에 난독화/원격 실행(iex/irm) 패턴이 섞여 있는지 확인
     git grep -n -i -E "Invoke-Expression|\biex\b|EncodedCommand|syslog\.sbs"
     ```
3. **성공 확인 방법:** Spring Cloud `2026.0.0` 이하 또는 `LocalResponseCache`·커스텀 모니터 경로가 검색되면 즉시 BOM을 `2026.0.1`로 올리는 PR을 생성합니다. `node --version`이 `v22.16` 이상이고 Docker가 정상 응답하면 3절의 Spanner Omni 명령으로 코드 그래프 PoC를 바로 진행할 수 있습니다.

---

## 6. 앞으로 주목할 일정 (향후 1–4주)

- **[확정] 2026-12-23:** OpenAI Codex 구 `GPT-5.6` 계열 기존 스레드의 `GPT-6.2 Sol` / `GPT-6.1 Terra` 자동 전환
- **[확정] 2026-12-30:** GitHub Copilot 코드 리뷰 과금 기본값 변경 적용
- **[확정] 2026-12-31:** Google **Jules** 서비스 종료(읽기 전용 전환), **Vercel AI SDK 5** 공식 지원 종료, **LangSmith Plus** 무료 제공 종료
- **[확정] 2027-01-01:** Google **Gemini 3.8 Flash·3.6 Flash** API 가격 2배 인상
- **[확정] 2027-01-05 이후:** Claude Code 유료 구독의 커스텀 프록시·CA 환경 요청 경로 일부가 `/v1/messages/` 하위로 변경
- **[확정] 2027-01-05–09:** 미국 라스베이거스 **CES 2027** (NVIDIA 기조연설 및 에이전트·로컬 추론 로드맵 예정)
- **[확정] 2027-01-06:** OpenAI API `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts` 정식 종료 ([OpenAI Deprecations](https://developers.openai.com/api/docs/deprecations))
- **[확정] 2027-01-08:** Amazon Bedrock에서 **Claude Opus 4.1** 정식 은퇴
- **[확정] 2027-01-14:** OpenAI API **`gpt-4o`**, **`gpt-4o-mini`**, **`gpt-4.1`**, **`gpt-4.1-mini`** 정식 종료 ([OpenAI Deprecations](https://developers.openai.com/api/docs/deprecations))
- **[확정] 2027-01-20 & 01-22:** OpenAI 1세대 오디오·리얼타임 모델 종료(1/20) 및 Anthropic `claude-opus-4-5-20251101`·`claude-opus-4-1-20250805` 종료(1/22)
- **[예상] 2026년 12월 말–2027년 1월 초:** `SpannerCG` SCIP 코드 그래프의 Java·C# 실전 토큰 절감 독립 벤치마크 및 `MITNC-1.0` 등 AI 학습 배제 라이선스 컴플라이언스 논의 확산

---

**오늘 개발자가 가장 주목해야 할 변화:** Google Cloud의 **SpannerCG** 오픈소스 공개와 OpenAI의 **Etched ASIC 커널 97% 달성**은 코딩 에이전트가 단순 검색 비용을 절반으로 줄이는 동시에 저수준 성능 최적화까지 넘보는 단계에 진입했음을 보여주지만, `openai/codex`와 `anthropics/claude-code` 이슈를 파고든 **Fake-Fix 악성코드**와 **Spring Cloud 2026.0.1 CVE 8건 패치**는 에이전트 생산성만큼이나 **개발자 단말의 명령 검증, 코드 그래프 경계 격리, 게이트웨이 보안 패치 속도**가 실무 신뢰성을 좌우한다는 점을 분명히 일깨웁니다.
