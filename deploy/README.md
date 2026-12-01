# 빌더 독립 웹앱(PWA) 배포

빌더는 두 곳에서 동작합니다.
- **Claude 아티팩트** (계정 저장·Claude 연동) — 허브가 `app/`을 게시
- **독립 웹앱(PWA)** — PC·폰에 앱으로 설치, 오프라인 동작, 파일 다운로드 정상. 데이터는 그 기기 브라우저에 저장(서버 단계 전까지)

## 배포 절차 (허브)
1. `node scripts/build-pwa.mjs` — `app/precache.json`(오프라인 캐시 목록·버전) 갱신
2. 배포 저장소(gitaq2130/builder-app, 공개, Settings → Pages → Source: GitHub Actions)의 루트에 `app/` 내용과 `deploy/pages-repo/.github/`를 복사해 push
3. GitHub Actions가 Pages로 배포 → https://gitaq2130.github.io/builder-app/

같은 저장소(Bim)의 Pages는 안건톡이 쓰고 있어 별도 저장소를 씁니다.
