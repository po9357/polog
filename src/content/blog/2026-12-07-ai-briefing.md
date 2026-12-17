---
title: "[2026-12-07] Chrome P-256 CA 차단 예고와 에이전트 Hook 실패 처리"
description: "AI의 암호 약점 발견으로 앞당겨진 PQC 전환과 Chrome P-256 CA 차단 일정, 에이전트 hook의 fail-open 동작, Qwen4-35B-A3B 공개, openai-java 5.0 변경점을 정리합니다."
pubDate: 2026-12-07
tags: ["AI", "데일리브리핑", "PQC", "보안", "AgentHook", "Qwen"]
---

> **브리핑 기준일:** 2026년 12월 7일(KST) · 주말(12/4–12/7) 주요 AI 개발 동향과 보안·SDK 업데이트를 정리했습니다.

## 1. 오늘의 AI 핵심 브리핑

1. **AI가 찾은 암호 약점과 Chrome P-256 CA 신뢰 중단 예고** (12/2–12/5, 적용 2027-03-15 · 중요도 상 · 공식 발표)
   Anthropic과 OpenAI는 미공개 모델 시험 중 인터넷 암호 일부의 **수학적 약점**을 각각 발견해 미국 정부에 보고했다고 [공동 성명](https://www.anthropic.com/news/joint-statement-cryptography)(12/5)을 냈습니다. NIST PQC 표준에는 영향이 없고 즉각적 위협은 아니며 구체적인 알고리즘은 밝히지 않았습니다. 그러나 [Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/)(12/3)이 2027-03-15부터 ECDSA P-256 **CA 키**로 이어지는 인증서를 차단할 예정이라 실제 인프라 작업 일정이 생겼습니다.
2. **에이전트 hook은 실패하면 통과할 수 있음** (12/5 · 중요도 상 · 공식 발표)
   [Antigravity CLI 1.5.25](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.25)는 사용자·워크스페이스 `PreToolUse` hook이 실행 오류를 내면 **통과(fail open)** 하도록 변경했습니다. Claude Code도 기본값은 대부분 통과이며 `onFailure: "block"`을 지정해야 막습니다([공식 문서](https://code.claude.com/docs/en/hooks)). 안전장치로 둔 스크립트가 경로 오타나 timeout만으로 무력해질 수 있어 주의가 필요합니다.
3. **Qwen4-35B-A3B 오픈 웨이트 공개** (12/4 · 중요도 중 · 공식 발표)
   Apache 2.0 라이선스, 1M 컨텍스트를 지원하며 총 35B 중 3B 활성인 MoE 구조에 별도 20B n-gram embedding이 포함돼 있습니다. vision도 지원합니다([model card](https://huggingface.co/Qwen/Qwen4-35B-A3B)). 로컬·사내 호스팅 선택지가 늘었지만 성능은 자체 과제로 검증해야 합니다.
4. **에이전트 메모리: 가공 저장보다 원본 로그 검색이 낫다는 실험** (글 12/2, 화제 12/6 · 중요도 중 · 커뮤니티)
   대화 원본을 쌓아 두고 에이전트가 SQL·전문 검색으로 찾게 한 방식이 전용 메모리 시스템과 같거나 나았다는 [실험 결과](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory)가 주목받았습니다. Vector DB와 요약 파이프라인 없이 시작해 볼 근거가 됩니다.
5. **AI 시장 변동성: OpenAI 매출 목표 미달 보도와 NVIDIA 10-Q 연기** (12/4 · 중요도 중 · 보도)
   [Guardian](https://www.theguardian.com/technology/2026/dec/04/openai-missing-revenue-targets-tech-sell-off)은 WSJ를 인용해 OpenAI의 11월 말 연환산 매출 $50bn이 4분기 내부 목표보다 약 1/5 낮다고 보도했습니다. NVIDIA는 상원 청문회(12/3) 뒤 내부통제의 중대한 취약점을 이유로 분기 보고서 제출을 연기했습니다([Axios](https://www.axios.com/2026/12/04/nvidia-jensen-huang-scandal-10q)). 가격·사용량 정책 변화에 대비해 공급자 교체 가능성을 확보할 필요성을 보여줍니다.

## 2. AI 산업 및 모델 동향

| 중요도 | 내용 | 개발자 관점 |
|---|---|---|
| 상 | **Claude Sonnet 4.5 API 종료**(11/30 적용), **Opus 4.8 fast mode 제거** ([release notes](https://platform.claude.com/docs/en/release-notes/overview)) | `claude-sonnet-4-5*` 호출과 Opus 4.8의 `speed: "fast"` 요청은 모두 오류 발생. 설정 파일을 검색해 교체 필요 |
| 중 | [MAI Transcribe 2.5](https://microsoft.ai/news/mai-transcribe-2-5/) — 65개 언어, keyword 최대 1만 개, 오디오 시간당 $0.10(Microsoft 발표 기준) | 회의록·콜센터 후보. 한국어 지원 여부와 정확도는 확인되지 않음 |
| 하 | Anthropic Jared Kaplan의 [pacing 지표 글](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)(12/4): pretraining loss만으로 제한하면 우회가 쉽다는 취지 | 정책 논의 단계로 당장 영향 없음 |
| 하 | ChatGPT·Codex 사용량을 12월부터 하나의 token 한도로 합친다는 [2차 보도](https://www.digitalapplied.com/blog/chatgpt-codex-token-allowances-december) | OpenAI 공식 페이지에서는 이 일정이 확인되지 않음. Settings의 사용량 화면 직접 확인 권장 |

주말 동안 OpenAI·Anthropic·Google의 확인된 신규 범용 모델 출시는 없습니다.

## 3. AI 개발 기술 트렌드

### 3-1. 암호 교체 가능성(crypto agility)이 당장의 과제

PQC 전환이 먼 미래에서 지금의 과제로 당겨졌습니다. Anthropic과 OpenAI는 자사 시스템 전환을 2027년 상반기로 앞당긴다고 밝혔습니다. 앞서 격자(lattice) 연구에 대해서는 긴급 교체 근거가 없다는 평가가 있었으나, 256-bit 타원곡선은 상황이 달라졌습니다.

- **Chrome 공식 발표:** 2027-03-15부터 P-256 CA 인증서 차단을 예고했으며, 서버 키도 P-256에서 옮기고 hybrid key exchange `X25519MLKEM768`을 사용하라고 권고했습니다.
- **전문가 해석:** 암호 엔지니어 [Filippo Valsorda](https://words.filippo.io/nsa-advisory/)(12/2)는 NSA 권고를 P-256뿐 아니라 **X25519·Ed25519까지 포함한 256-bit 곡선에서 벗어나라**는 뜻으로 해석했습니다. 다만 NSA는 알고리즘을 명시하지 않았습니다.
- **개발자 점검 항목:** ① 인증서 체인 점검 ② TLS의 PQ key exchange 지원 확인 ③ SSH·서명 키 목록화 ④ JWT `ES256`이나 코드 서명처럼 코드에 고정된 알고리즘 검색
- **.NET Framework·SQL Server:** TLS가 OS(SChannel) 설정에 의존하는 경우가 많습니다. 사용 중인 Windows 버전의 PQ 지원 여부는 Microsoft 공식 문서로 확인해야 하며, 앞단 reverse proxy에서 먼저 전환하는 방식이 현실적일 수 있습니다.

### 3-2. 게이트는 실패 시 차단까지 설계해야 게이트

12/3–12/4에 이어진 '규칙을 기계로 강제'하는 흐름의 후속으로, 도구마다 hook 실패 시 기본 동작이 다릅니다.

| 도구 | hook 실패 시 | 차단하려면 |
|---|---|---|
| Claude Code | 대부분 통과 | `"onFailure": "block"` (v2.1.295+) |
| Antigravity CLI 1.5.25+ | 사용자·워크스페이스 `PreToolUse`는 통과 | script가 `exit 0` + `{"decision":"deny"}` 출력. 조직 필수 hook은 fail-closed |
| Codex 0.173+ | 기본값은 미확인 | 동기 command·MCP tool hook에 `onFailure: "block"` |

### 3-3. 메모리 설계: 압축은 나중에

불변의 원본 event log를 쌓고 자주 쓰는 값은 cache, 요약은 index로만 두는 방식입니다. 정보를 저장 시점에 추출해 Vector DB에 넣던 기존 방식과 반대로, 저장 시점에 버리지 않고 질의 시점에 고릅니다. 대신 질의마다 검색 호출이 늘어 지연이 커진다는 한계가 있습니다. 구체적인 SQL Server 적용 예시는 7절 팁 2에 정리했습니다.

## 4. AI 개발 도구 업데이트

| 도구 | 변화 | 실무 영향 | 중요도 |
|---|---|---|---|
| [Codex CLI 0.174.0](https://github.com/openai/codex/releases/tag/rust-v0.174.0) (12/4) | `codex --cloud`, `codex resume --cloud` 추가. `codex exec`가 설정된 승인 정책을 따르고 대화형 승인이 필요하면 거절. read-only 세션이 resume 뒤에도 제한 유지, symlink·junction 우회 경로에도 sandbox 적용 | **CI에서 `codex exec`를 쓰면 업데이트 후 승인 거절 여부 확인 필요**. Windows junction 사용 저장소는 업데이트 권장 | 상 |
| [Copilot CLI 1.0.121](https://github.com/github/copilot-cli/releases/tag/v1.0.121) (12/4) | branch·tag 생성/수정/삭제 명령이 **read-only 취급에서 일반 승인 대상**으로 변경. plan mode에서 변경 요청을 승인으로 간주하던 문제 수정. marketplace plugin의 ZIP 설치(SHA-256 검증은 선택) | 업데이트 권장. ZIP plugin은 해시 지정 필수 | 중 |
| [Antigravity CLI 1.5.24](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.24) (12/4) | `default`·`accept-edits`·`auto` 모드가 `.env`·`.git` 등 민감 경로 보호와 사용자 `Ask` 규칙을 건너뛰던 버그 수정. 기업 MCP allowlist의 fail-open 수정 | **즉시 업데이트 권장** | 상(사용자) |
| [Claude Code 2.1.337](https://github.com/anthropics/claude-code/releases/tag/v2.1.337) (12/4) | `/plugin install <git 주소>`, hook에 MCP 서버 `built_in` 정보 전달, skill 백그라운드 실행(Desktop·cloud 등). `--allowedTools` 시작 중단 계열(2.1.333 회귀) 수정 | 임의 git 주소 설치는 편리하지만 **내용 확인 후** 설치 필요 | 중 |
| [VS Code Copilot 11월분](https://github.blog/changelog/2026-12-04-github-copilot-in-visual-studio-code-november-2026-releases/) (12/4 정리) | **Browser Use**(preview): 로그인된 Chrome/Edge를 에이전트가 조작. 병렬 세션용 Inbox mode(실험) | 상세 내용은 6절 참고 | 중 |
| [Cursor / Build](https://cursor.com/changelog/multiplayer-slack) (12/7) | Slack·Teams·Linear·GitHub·Jira에서 `@Build`로 Cloud Agent 호출, 팀 service account 실행. **12/7부터 `@Cursor` → `@Build`** | 팀 자동화 문구 수정 필요 | 중 |
| [OpenCode 2.4.5](https://github.com/anomalyco/opencode/releases) (12/4) | MCP 연결이 끊겨도 도구 목록 유지, 다음 호출 때 재연결 | 불안정한 원격 MCP 환경에 유용 | 하 |
| [GitHub 토큰 정책](https://github.blog/changelog/2026-12-04-require-expiring-user-tokens-for-new-github-apps-and-oauth-apps-ga-ga/) | **2027-01-05**부터 신규 GitHub/OAuth App의 user token은 8시간 만료 필수 | 새 앱은 refresh token 흐름 구현 필요 | 중 |

*알려진 커뮤니티 제보:* 11/26–12/2 Codex 신규 이슈 중 58건이 'cybersecurity 위험' 차단 메시지를 언급했고 .NET 디버깅 같은 일상 작업이 포함됐다는 [개인 집계](https://dev.to/abheesht_builds/2331-github-issues-in-one-week-what-broke-in-claude-code-codex-and-gemini-cli-1bpl)가 있습니다(키워드 기반 집계라 정확도에 한계 있음).

### .NET 업데이트

- **[MCP C# SDK 2.4.1](https://github.com/modelcontextprotocol/csharp-sdk/releases/tag/v2.4.1)** (12/4, 중요도 상): 2.4.0에서 `annotations`가 있는 tool 결과가 직렬화 오류를 내던 버그 등 3건을 수정했습니다. 이제 `structuredContent`의 `null` 속성을 **생략하지 않으므로** 이에 맞춰 둔 우회 코드를 점검해야 합니다.
- **[Semantic Kernel dotnet-1.83.0](https://github.com/microsoft/semantic-kernel/releases/tag/dotnet-1.83.0)** (12/4, 중요도 중): OpenAPI plugin의 URL 검증이 강화됐습니다. 사내 주소를 호출하던 구성은 차단될 수 있으므로 시험이 필요합니다.

### Java 업데이트

- **[openai-java 5.0.0](https://github.com/openai/openai-java/releases/tag/v5.0.0)** (12/6, 중요도 상): **호환성이 깨지는 메이저 릴리스**입니다. getter가 `Optional`을 반환하며, Assistants·Threads·Videos·Evals binding이 제거되고 Responses 전용 artifact `openai-java-responses`가 추가됐습니다. Java 8+, Kotlin 앱은 **2.3+** 가 필요합니다([migration guide](https://github.com/openai/openai-java/blob/v5.0.0/docs/v5-migration/README.md)).

  ```java
  String id = response.id();         // v4
  String id = response.idOrThrow();  // v5 (response.id()는 Optional)
  ```

  테스트의 `assertEquals("x", response.id())`는 **컴파일은 되지만 실패**할 수 있습니다. Assistants를 사용 중이라면 업그레이드 전에 Responses 전환이 선행돼야 합니다.
- **[anthropic-sdk-java 3.17.0](https://github.com/anthropics/anthropic-sdk-java/releases/tag/v3.17.0)** (12/3, 중요도 하): 민감 값이 `toString()`에서 `REDACTED`로 표시됩니다.
- Spring AI·LangChain4j·MCP Java SDK는 신규 릴리스가 없었습니다.

## 5. 개발자 실무 경험 및 커뮤니티 논쟁

*반응 수는 12/7 조회 시점 Hacker News 기준이며, 인기가 사실이나 합의를 뜻하지는 않습니다.*

### 논쟁 1. 전용 에이전트 메모리가 필요한가

- **원문:** [Arjun Kumar 글](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory)(12/2) · [HN 토론](https://news.ycombinator.com/item?id=50779419) (553점)
- **저자 주장·측정:** DolphinBench에서 원본 로그 검색 85.7%($4.73), Mem0 70.7%($96.21)을 기록했습니다. 약한 모델에는 사후 요약(wiki)이 도움이 됐지만 최상위 모델에서는 효과가 사라졌다는 결과입니다.
- **공감:** 자동 메모리가 불필요한 내용을 쌓아 세션마다 큰 context를 주입한다는 경험담과, 텍스트 파일과 git만으로 충분했다는 댓글이 달렸습니다.
- **반론·한계:** vector 검색을 **함께** 쓴 비교가 없고, 발언의 시점·범위를 분류하지 않으면 원본 검색도 잘못 일반화한다는 지적이 있습니다. 저자가 평가 서비스 업체 소속으로 보이며 비교 수치 일부는 타사 자체 보고이고 독립 재현은 없습니다.
- **적용 판단:** 로그 보관부터 시작해 볼 가치가 있습니다. 단, 개인정보 보존 기간과 삭제 요구 처리를 먼저 정해야 합니다.

### 논쟁 2. 로컬 모델이면 충분한가

- **원문:** [블로그 글](https://www.potluria.com/blog/local-models-are-good-enough-now) · [HN 토론](https://news.ycombinator.com/item?id=50783316) (493점)
- **작성자 경험:** Qwen3.8-27B로 자기 영역의 거의 모든 작업을 해결해 구독을 줄였으며, 24GB GPU면 시작할 수 있다고 전했습니다.
- **반론:** 이 경험이 일반적이지 않으며 체감은 Haiku급이라는 의견(`Aurornis`), 비용만으로는 GPU 회수가 어렵고 개인정보 보호가 주된 이유라는 댓글, 반복 사고 loop 문제를 겪었다는 경험담이 이어졌습니다.
- **실무 조언:** 자체 eval을 만들어 충분함을 정의하되(`alexhans`), pass/fail이 아니라 점수 척도로 구성하라는 반론이 붙었습니다. 데이터 반출이 금지된 환경이면 PoC 가치가 있고, 비용 절감만이 목적이면 하드웨어 감가부터 계산해야 합니다.

### 논쟁 3. 예산 알림은 안전장치가 아니다

- **원문:** [Reddit 사례](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/) · [HN 토론](https://news.ycombinator.com/item?id=50760520) (620점, 12/4)
- **사례와 확인 범위:** Vertex AI 알림이 약 10시간 늦게 와 $76K가 청구됐다는 주장입니다. 원문 본문은 로그인 장벽으로 직접 확인되지 않아 사실 여부는 미확인 상태이며, 신빙성을 의심하는 댓글도 있습니다.
- **주요 발언:** Simon Willison은 예산 알림보다 hard cap을 선호한다고 밝혔습니다("This is why I hate budget alerts over hard caps.").
- **확인된 사실:** Google Cloud에는 [spend cap budget](https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps)이 있어 추정 비용이 한도를 넘으면 해당 서비스를 일시 중지합니다. 다만 진행 중 요청은 끝까지 처리·과금되고 지연으로 인한 초과분은 사용자 책임입니다.
- **적용 판단:** 알림만 걸어 둔 프로젝트에는 hard cap과 **애플리케이션 쪽 호출·token 한도**를 함께 두어야 합니다. cap이 걸리면 서비스가 멈추므로 운영 프로젝트는 fallback이 필요합니다.

## 6. 개발자 추천 · Skills / Plugins / MCP

### ① SivaLabs Agent Skills + 빌드 게이트 (Java/Spring Boot, 커뮤니티 비공식)

- **링크:** [저장소](https://github.com/sivaprasadreddy/sivalabs-agent-skills)(MIT, star 약 200, 마지막 push 12/1) · [설계 글](https://www.sivalabs.in/blog/harness-engineering-for-java-and-spring-boot-applications/)(10/29, JetBrains 12월 소식 소개)
- **해결하는 문제:** 패키지 구조·REST·JPA·테스트 규칙을 프롬프트마다 반복 설명하는 작업
- **주요 기능:** `spring-boot`(**4.x 기준**), `java-code-review`, `spring-modulith-verifier`, `jspecify` 등(`SKILL.md`를 읽는 코딩 에이전트 지원)
- **설치:**
  ```bash
  npx skills add https://github.com/sivaprasadreddy/sivalabs-agent-skills --skill spring-boot
  ```
- **장단점과 보안:** 첫 초안의 규칙 위반이 줄어들 수 있으나 효과 측정치는 없습니다. 개인 취향이 강하고 Spring Boot 2.x·3.x 프로젝트에는 맞지 않을 수 있으므로 A/B로 확인하는 것이 좋습니다. 무료이지만 context token이 늘어나며, skill은 에이전트 지시문이고 `npx`는 원격 패키지를 실행하므로 내용과 버전을 검토한 뒤 프로젝트 범위에만 설치하세요.

### ② VS Code Browser Use (공식, preview)

- **용도:** 화면 이동 확인·스크린샷 같은 UI 점검을 Copilot에 위임
- **설정:** GitHub Copilot 브라우저 확장 설치 → Node.js 22+ → `chat.agentHost.browserUse.enabled` 켜고 재시작 → 로컬 Copilot harness 세션에서 `/plugin enable browser-use` ([공지](https://github.blog/changelog/2026-12-04-github-copilot-in-visual-studio-code-november-2026-releases/))
- **장단점과 주의:** 기존 로그인 상태를 그대로 쓰는 것이 장점이자 위험입니다. 반복 가능한 회귀 테스트는 Playwright 코드가 낫습니다. **운영 관리자 계정이 로그인된 프로필에서는 사용하지 말고**, 테스트 전용 프로필과 좁은 사이트 접근 승인을 사용하세요.

## 7. 오늘의 AI 개발 꿀팁

*아래 코드와 설정은 공식 문서 기준 예시이며 환경에 따라 옵션 확인이 필요합니다.*

### 팁 1. 보안 hook을 고장 나도 막는 상태로 만들기 (Claude Code)

`.claude/settings.json`

```json
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "Bash",
        "hooks": [ { "type": "command", "command": "node",
          "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/check-command.js"],
          "timeout": 30, "onFailure": "block" } ] }
    ]
  }
}
```

`.claude/hooks/check-command.js` (예시, 서버 이름은 환경에 맞게 변경)

```javascript
let s = '';
process.stdin.on('data', d => s += d).on('end', () => {
  const cmd = JSON.parse(s).tool_input?.command ?? '';
  if (/PRODDB01/i.test(cmd)) { console.error('운영 DB 접근 금지'); process.exit(2); }
});
```

- **검증 방법:** 스크립트 파일 이름을 잠시 바꾸고 `ls`를 요청해 **차단되는지** 확인합니다.
- **주의:** `Stop`·`SubagentStop` hook에는 `onFailure`가 **효과가 없습니다.** 스크립트가 시작조차 못 하면 통과하므로 CI 게이트가 반드시 필요합니다. 위 matcher는 `Bash`만 검사하므로 PowerShell·MCP 도구는 따로 지정해야 하며, 문자열 검사는 우회할 수 있어 실제 통제는 DB 계정 권한으로 해야 합니다.

### 팁 2. Vector DB 없이 SQL Server 전문 검색으로 에이전트 기록 찾기

```sql
-- Full-Text Search 기능이 설치되어 있어야 합니다
CREATE TABLE dbo.AgentEvent (
  Id BIGINT IDENTITY CONSTRAINT PK_AgentEvent PRIMARY KEY,
  SessionId UNIQUEIDENTIFIER NOT NULL,
  OccurredAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  Kind VARCHAR(20) NOT NULL,           -- user / assistant / tool
  Body NVARCHAR(MAX) NOT NULL
);
CREATE FULLTEXT CATALOG AgentFt;
CREATE FULLTEXT INDEX ON dbo.AgentEvent (Body LANGUAGE 1042)  -- 한국어
  KEY INDEX PK_AgentEvent ON AgentFt;
```

- 에이전트에는 `search(keyword)`와 `read(sessionId, fromId, toId)` 두 tool만 **parameterized query, 읽기 전용 계정**으로 노출하고 모델이 만든 SQL을 그대로 실행하지 마세요.
- 사용자·tenant 필터는 모델 인자가 아니라 **서버 코드에서** 강제합니다.
- SQLite FTS5로 적용한다면 기본 tokenizer는 한국어 조사 때문에 재현율이 떨어질 수 있어 `trigram`을 비교해 보세요.

## 8. 주목할 AI 개발 워크플로

### Java: skill로 초안, 빌드로 판정

1. Skill로 구조 규칙을 안내합니다(지침, 강제 아님).
2. `./mvnw spotless:apply`로 포맷을 자동 정리합니다.
3. `./mvnw verify`에 ArchUnit(계층 규칙), JaCoCo(coverage 하한), 동작 테스트를 묶습니다.
4. 같은 명령을 GitLab CI에서 다시 실행해 최종 게이트로 삼습니다.

리뷰어가 반복 지적하던 항목을 실행 가능한 규칙으로 옮기는 접근입니다. Siva Katamreddy는 "PR을 반려할 만큼 중요한 지침이면 실행 규칙으로 만들라"는 기준을 제시했습니다. 다만 측정치는 없으며 coverage 80% 같은 하한은 의미 없는 테스트를 늘릴 수 있어 diff 검토는 여전히 필요합니다. .NET 환경에서는 `.editorconfig`, analyzer, 아키텍처 테스트(예: NetArchTest), coverage 게이트 조합으로 대응할 수 있으며 .NET Framework 지원 버전은 각 패키지에서 확인해야 합니다.

## 9. 오늘 바로 시도해 볼 것 (10–15분): 256-bit 곡선 점검

**준비:** Git for Windows의 Git Bash, OpenSSL 3.5+(`openssl version`), 점검할 **자사** 도메인과 GitLab 주소

**1) 인증서 체인의 키 확인**

```bash
HOST=gitlab.example.com
openssl s_client -connect $HOST:443 -servername $HOST -showcerts </dev/null 2>/dev/null > chain.pem
openssl storeutl -noout -text -certs chain.pem 2>/dev/null | grep -E "Subject:|Issuer:|NIST CURVE|Public-Key"
```

첫 인증서는 서버 키, 나머지는 CA입니다. **CA에 P-256이 있으면** Chrome 차단 대상이 될 수 있습니다. 루트 CA는 서버가 보내지 않을 수 있으므로 브라우저의 인증서 경로에서도 확인하세요. 실제로 `github.com` 같은 대형 서비스도 접속 경로에 따라 중간 CA에 P-256 키가 확인되는 경우가 있어 교체가 남의 일이 아닙니다.

**2) TLS의 PQ key exchange 지원 확인**

```bash
openssl s_client -connect $HOST:443 -servername $HOST -groups X25519MLKEM768 </dev/null 2>&1 | grep -E "Negotiated TLS1.3 group|alert"
```

`X25519MLKEM768`이면 지원, handshake failure면 해당 접점에서 미지원입니다.

**3) SSH 확인**

```bash
ssh -v -T git@gitlab.example.com 2>&1 | grep "kex: algorithm"
ssh-add -L | grep -E "nistp256|25519"
```

첫 줄이 `mlkem768x25519-sha256`이면 PQ 교환 중이며, 둘째 줄에 나오는 키는 장기 교체 후보입니다. 설정을 넣을 때 지시어는 `KexAlgorithms ^mlkem768x25519-sha256`입니다. 12/4의 한 [안내 글](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys)에 적힌 `KeyExchange`는 OpenSSH가 거부하므로 주의하세요.

**효과 확인:** '호스트 / CA 곡선 / PQ 지원 / 담당자' 표 한 장이 나오면 성공입니다. **키 교체는 바로 진행하지 말고** 서버·hardware key·password manager 호환을 확인한 뒤 진행하세요. 사내 TLS 검사 proxy가 있으면 proxy의 인증서가 보일 수 있습니다.

## 10. 앞으로 주목할 이슈

| 일정 | 내용 | 구분 |
|---|---|---|
| 12/7 | Cursor `@Cursor` → `@Build` | 확정 |
| 12/11 | OpenAI `gpt-5`·`o3` 스냅샷 종료 | 확정 |
| 12/14 | 독립형 Claude Design 종료 | 공지 |
| 12/15 | OpenAI fine-tuning 생성 제한 | 확정 |
| 12/15–16 | QCon AI New York | 확정 |
| 12/17 | 미 상원 상무장관 청문회(대중 반도체 수출) | 보도 |
| 12/30 | Copilot 리뷰 과금 기본값 변경 | 확정 |
| 12월 중 | '모두의 AI' 순차 출시([11/27 보도](https://biz.heraldcorp.com/article/10951707)), ChatGPT·Codex 한도 통합 | 예상 |
| 2027-01-05 / 01-12 | GitHub 토큰 만료 필수·플랫폼 한도 / Copilot model rules 제거 | 확정 |
| 2027-01-22 | AI기본법 과태료 계도기간 종료 | 보도 |
| **2027-03-15** | Chrome, P-256 CA 인증서 차단 | 공식 예고 |
| 2027-03-30 | 다음 MCP 규격 목표일 | 목표 |

계속 추적할 항목은 암호 약점의 공개 범위, Chrome 일정 변경, CA의 대체 체인 제공, Windows·.NET의 PQ 지원, Qwen4 소형 모델의 독립 평가입니다. 참고로 OpenAI의 [mcpfs](https://github.com/openai/mcpfs)(MCP 서버를 파일 시스템으로 mount)는 흥미롭지만 **Linux 전용 demo이며 운영용이 아닙니다**.

---

**오늘 개발자가 가장 주목해야 할 변화:** AI의 암호 분석 능력이 일반 개발자의 인프라 일정표에 들어왔습니다. 약점의 구체적 내용은 공개되지 않았고 당장 공황에 빠질 상황은 아니라는 것이 발표 측 설명이지만, Chrome의 2027-03-15 P-256 CA 차단 예고는 날짜가 박힌 실무 과제입니다. 남은 기간은 약 100일이며 연말·연초 변경 동결을 빼면 더 짧습니다. 이번 주에는 9절의 점검으로 **인증서 체인과 SSH 키 목록**부터 만들고, 함께 에이전트의 안전 hook이 **고장 났을 때도 차단하는지** 5분만 시험해 보시기 바랍니다.
