---
title: "[2026-12-15] 위장 Claude Skill 보안 경고와 Copilot 도구 호출"
description: "Claude Code Skills로 위장한 MopsStealer 악성코드와 스캔 우회 사례가 보고됐습니다. Interoperable Context 공동 서한, Copilot programmatic tool calling 프리뷰까지 정리합니다."
pubDate: 2026-12-15
tags: ["AI", "데일리브리핑", "보안", "ClaudeCode", "GitHubCopilot", "MCP"]
---

> **브리핑 기준일:** 2026년 12월 15일(KST) · 최근(12/11–12/15 오전) 주요 AI 보안·도구 이슈

## 1. 오늘의 AI 핵심 브리핑

| # | 이슈 | 날짜 | 중요도 |
|---|---|---|---|
| 1 | 가짜 Claude Code Skills 위장 Windows 인포스틸러 **MopsStealer** (TrojanPony 캠페인) | 11/26 집계, 12/2 후속 | 상 |
| 2 | **Interoperable Context** 에이전트 이식성 공동 서한 발표 (Anthropic 불참) | 12/7 | 중 |
| 3 | GitHub Copilot **programmatic tool calling** public preview | 12/10 | 중–상 |
| 4 | Gemini 4 라우팅 변경(12/15)·Copilot 모델 제거(12/14) 등 확정 일정 도래 | 12/14–15 | 중 |

### MopsStealer 위장 Skills 보안 경고
보안업체 AIR Security는 11월 26일 기준 487개의 공개 GitHub 저장소(악성 skill 포크 413개 포함)를 확인했다고 보도했습니다. 인기 skill의 'improved' 복제본을 올려 원본처럼 동작시키면서 Windows 트로이목마를 설치하는 방식이며, 원본 저장소는 영향이 없는 것으로 알려졌습니다.

이어 12월 2일 [Corgea 보고서](https://corgea.com/research/trojanpony-fake-coding-agent-skills-mopsstealer-december-2026)에 따르면 `skills.sh`에 12개 skill이 여전히 올라 있었고, 그중 하나는 보안 스캔 3개를 통과했습니다. 주요 감염 징후는 `~/.claude/skills`와 `~/.claude/plugins` 경로 안의 `.exe` 파일, `gup.xml`, `libcurl.dll`입니다. Skills·Plugin 설치는 곧 코드 실행 권한 부여이므로 '스캔 통과 = 안전'으로 간주해서는 안 됩니다. 별개로 [Trend Micro](https://www.trendmicro.com/en_us/research/26/d/claude-code-remains-a-lure-what-defenders-should-do.html)는 '유출된 Claude Code' 미끼 저장소로 Vidar·GhostSocks를 배포하는 별도 캠페인을 추적 중입니다([Notebookcheck 보도](https://notebookcheck.net/Fake-Claude-Code-skills-install-a-Windows-password-stealer.1462721.0.html)).

### Interoperable Context 공동 서한
12월 7일 Nvidia·Microsoft·OpenAI·Notion이 에이전트 간 skills·문서·플러그인 이식성을 강조하는 공동 서한(`interoperable-context.org`)을 공개하고 다른 기업의 working group 참여를 초청했습니다. Anthropic은 불참했으며, 대화 기록·메모리·개인화 데이터는 각 플랫폼에 남을 수 있다고 선을 그었습니다([SiliconANGLE](https://siliconangle.com/2026/12/07/nvidia-microsoft-openai-and-notion-form-ai-data-interoperability-consortium/), [ITPro](https://itpro.com/artificial-intelligence/agentic-ai/nvidia-openai-and-microsoft-team-up-on-agent-interoperability-consortium)).

업계 일각에서는 명세·거버넌스·일정이 없어 기술 표준이 아닌 '정치적 약속' 수준이라는 평가도 나옵니다. Skills·MCP 호환은 도구 선택의 락인을 줄이는 방향이지만, 현재로서는 구현 일정이 없는 초기 선언 단계입니다.

> GitHub Copilot의 programmatic tool calling 상세 내용은 아래 3절에서 다룹니다.

## 2. AI 산업 및 모델 동향

| 중요도 | 내용 | 개발자 관점 |
|---|---|---|
| 중 | Google **Nano Banana 3** 이미지 모델 (12/8 보도): 객체 단위 편집, 레이어 분리 | 이미지 편집 파이프라인 검토 대상 (공식 문서 별도 확인 필요) |
| 하 | OpenAI API `gpt-5`·`o3` 계열 종료 (12/11, 트래커 보도) | 해당 모델 ID 사용 중이라면 공식 deprecations 페이지로 즉시 점검 |
| 하 | 미국 제2연방항소법원(Second Circuit), Raw Story·AlterNet의 OpenAI 상대 DMCA 청구 부활 (보도) | 학습 데이터 소송 동향 추적용 |
| 하 | Apple iOS 27.3 beta Siri AI 일일 한도 320 → 20 조정 (보도) | 일반 개발 영향 낮음 |

한편 일부 모델 출시 트래커 간에 GPT-6.3 Astra 상태가 엇갈려 표기되는 사례(12/9 스냅샷 미발표 vs Artificial Analysis 2위 등)가 관찰됩니다. 12월 11일 출시 발표와의 불일치는 트래커 갱신 시차로 보이며, 정확한 가용 여부는 공식 페이지에서 확인하는 것이 안전합니다.

## 3. AI 개발 기술 및 도구 업데이트

### 3-1. GitHub Copilot: Programmatic tool calling 프리뷰
기존에는 도구 호출 결과가 매번 모델 컨텍스트로 돌아왔습니다. 보도에 따르면 새 모드에서는 모델이 짧은 JavaScript 코드를 작성해 `run_program` 도구로 실행하고, 반복·연쇄 호출을 수행한 뒤 최종 결과만 반환합니다([ai-tldr](https://ai-tldr.dev/releases/github-copilot-programmatic-tool-calling/), [GCN](https://gcn.com/github-copilot-lets-write-code-instead/23930/)).

- **지원 환경:** Copilot CLI, Copilot 앱, VS Code, Copilot SDK에서 public preview로 제공되며 기본값은 꺼짐입니다. Business·Enterprise는 조직 정책을 따릅니다.
- **보안 모델:** 각 프로그램과 내부 도구 호출은 기존 권한 프롬프트·hooks·sandbox를 그대로 거친다고 알려졌습니다.
- **활성화 방법:** CLI에서 `/settings programmaticToolCalling on` (Copilot CLI v1.0.123 이상, 보도 기준이며 공식 changelog에서 정확한 옵션명 확인 필요).
- **한계:** 토큰·지연 절감 수치나 GA 일정은 아직 공개되지 않았습니다. 여러 파일이나 이슈를 순회하는 작업에서 왕복 횟수를 줄일 가능성이 있으나 실제 효과는 직접 검증이 필요합니다.

### 3-2. 기타 도구 동향
- **Copilot Fusion (12/7 보도):** 전 플랜에서 사용 가능해졌다고 보도됐으나 상세 기능은 불명확하므로 공식 changelog 확인이 필요합니다.

## 4. Skills·Plugins 보안 점검과 개발 꿀팁

이번 브리핑에서는 MopsStealer 사례로 인해 **신규 Skills·Plugins 추천을 보류**합니다. 새 도구를 설치하기보다 이미 설치된 항목의 출처와 파일을 먼저 감사하는 것을 권장합니다.

### 4-1. 설치된 Skills·Plugins 감사 (Windows PowerShell)
텍스트 기반 skill에는 보통 실행 파일이나 DLL이 포함되지 않습니다. 아래 읽기 전용 명령 예시로 보도된 징후(`.exe`, `.dll`, `gup.xml`)가 있는지 빠르게 확인할 수 있습니다(환경에 맞게 경로 확인 필요).

```powershell
# 홈의 Claude skills/plugins 폴더에서 실행 파일·DLL 탐색
Get-ChildItem "$HOME\.claude\skills","$HOME\.claude\plugins" -Recurse -Include *.exe,*.dll,gup.xml -ErrorAction SilentlyContinue |
  Select-Object FullName, Length, LastWriteTime
```

- **주의:** 결과가 비어 있다고 완전히 안전하다는 뜻은 아닙니다.
- **권장 습관:** 'improved'·'enhanced' 포크보다 **원 저장소**를 사용하고, 설치 전 `SKILL.md`와 동봉 스크립트를 직접 읽으세요. 포크 계정의 생성일·스타·커밋 이력을 함께 확인하며 마켓플레이스 스캔 통과를 유일한 신뢰 근거로 삼지 않아야 합니다.

### 4-2. Copilot programmatic tool calling 시험
```text
/settings programmaticToolCalling on    # Copilot CLI v1.0.123+ 보도 기준
```
- **시험 과제:** "이 저장소의 TODO 주석을 전부 모아 파일별 개수 표로 정리" 같은 순회형 작업을 기능 활성화 전후로 비교해 왕복 수와 소요 시간을 측정해 보세요.
- **주의:** 프리뷰 기능이며 기본값은 꺼짐입니다. 내부 호출까지 권한 승인 화면이 어떻게 표시되는지 직접 확인한 뒤 활용하세요.

## 5. 오늘 바로 시도해 볼 것 (10분): Skill 폴더 감사

1. 위 4-1절의 PowerShell 명령을 실행해 홈 디렉터리의 `skills`·`plugins` 폴더를 점검합니다.
2. 결과 목록에서 `.exe`·`.dll` 파일 유무와 각 skill의 출처 저장소를 대조합니다.
3. 의심 항목이 발견되면 실행하지 말고 폴더를 별도 위치로 격리한 뒤 원 저장소와 파일 목록을 비교합니다. 자격증명 노출이 의심되면 토큰을 즉시 폐기·재발급하세요.
4. '출처가 확인된 skill 목록' 문서를 만들어 팀과 공유합니다.

## 6. 앞으로 주목할 이슈

| 날짜 | 내용 | 상태 |
|---|---|---|
| 12/15 (오늘) | `gemini-4-argon` → Carbon 자동 라우팅 | 확정 |
| 12/15–16 | QCon AI New York | 확정 |
| 12/17 | Claude Desktop gateway 설정 4개 미지원 | 확정 |
| 12/30 | Copilot 리뷰 과금 기본값 변경 | 확정 |
| 12/31 | LangSmith Plus 무료 제공 종료 | 확정 |
| 2027-01-01 | Gemini 3.8 Flash·3.6 Flash API 가격 2배 | 확정 |
| 미정 | Interoperable Context 명세·참여사 확대, Anthropic 참여 여부 | 미확인 |
| 미정 | Copilot programmatic tool calling GA | 미확인 |

**향후 추적 포인트:** 악성 skill 캠페인 후속(`skills.sh` 정리 여부) · Interoperable Context 실제 명세 · programmatic tool calling 효과 측정 사례.

## 7. 주요 출처

- **보안:** [Corgea](https://corgea.com/research/trojanpony-fake-coding-agent-skills-mopsstealer-december-2026), [Notebookcheck](https://notebookcheck.net/Fake-Claude-Code-skills-install-a-Windows-password-stealer.1462721.0.html), [Trend Micro](https://www.trendmicro.com/en_us/research/26/d/claude-code-remains-a-lure-what-defenders-should-do.html)
- **업계:** [SiliconANGLE](https://siliconangle.com/2026/12/07/nvidia-microsoft-openai-and-notion-form-ai-data-interoperability-consortium/), [ITPro](https://itpro.com/artificial-intelligence/agentic-ai/nvidia-openai-and-microsoft-team-up-on-agent-interoperability-consortium), [MarketingProfs 주간 정리](https://www.marketingprofs.com/opinions/2026/56501/ai-update-december-11-2026-ai-news-and-views-from-the-past-week)
- **도구:** [ai-tldr Copilot](https://ai-tldr.dev/releases/github-copilot-programmatic-tool-calling/), [GCN](https://gcn.com/github-copilot-lets-write-code-instead/23930/), [모델 릴리스 트래커](https://ai-tldr.dev/releases/archive/2026-12/)

---

**오늘 개발자가 가장 주목해야 할 변화:** 가장 실무적인 변화는 **Skills·Plugin이 새로운 공급망 공격 표면이 되었다**는 점입니다. 인기 skill의 '개선판' 포크로 Windows 인포스틸러를 퍼뜨린 캠페인이 보도됐고 마켓플레이스 스캔을 통과한 사례도 있어, 설치 전 직접 검토가 필수입니다. 한편 업계는 Interoperable Context 선언과 Copilot의 programmatic tool calling처럼 skills 이식성과 도구 호출 효율화 쪽으로 움직이고 있지만, 둘 다 아직 명세·효과 수치가 없는 초기 단계입니다. 이번 주에는 새 도구를 늘리기보다 이미 설치한 skill 목록을 출처 기준으로 정리하는 것이 가장 비용 대비 효과가 큰 조치입니다.
