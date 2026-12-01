# 빌더 저장소 스킬

모든 트랙 대화창이 이 저장소를 열면 자동으로 쓰는 스킬입니다. **저장소 규칙(CLAUDE.md, docs/CORE.md)이 스킬보다 우선**합니다 — 예: 브랜치·PR·병합은 CLAUDE.md의 트랙 절차를 따르고, 스킬이 main 병합을 권해도 따르지 않습니다.

| 스킬 | 출처 (커밋) | 라이선스 | 쓰는 때 |
|---|---|---|---|
| writing-plans | obra/superpowers (22f0b46) | MIT | 큰 기능 시작 전 계획 작성 |
| systematic-debugging | obra/superpowers (22f0b46) | MIT | 버그·테스트 실패 원인 추적 |
| test-driven-development | obra/superpowers (22f0b46) | MIT | 계산 로직(구조·물량·공정) 수정 시 테스트 먼저 |
| verification-before-completion | obra/superpowers (22f0b46) | MIT | PR 올리기 전 실제 동작 확인 |
| requesting-code-review / receiving-code-review | obra/superpowers (22f0b46) | MIT | 허브 PR 검토 요청·대응 |
| ifc-data-extraction | datadrivenconstruction/ddc_skills_for_ai_agents_in_construction (410ed1e) | MIT | IfcOpenShell로 IFC 데이터 추출 (서버 단계) |

- 원본 라이선스: `_licenses/`. 스킬 문서는 수정하지 않고 그대로 두었습니다(업데이트 시 덮어쓰기).
- 빼둔 것: superpowers의 executing-plans·subagent-driven-development(별도 스크립트 의존), finishing-a-development-branch(병합 절차가 빌더 PR 규칙과 충돌), DDC의 ifc-qto-extraction·rvt-to-ifc·ifc-to-excel(Windows 전용 변환 실행 파일 의존), DDC CWICR 단가 DB(CC BY-NC — 상용 불가).
- 추가·교체는 허브(core) 트랙에서 합니다.
