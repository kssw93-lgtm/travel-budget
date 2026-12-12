# CI·자동화 파일 보관

## `rates-workflow.yml` — 환율 매일 자동 갱신 (아직 활성화 전)

이 파일은 원래 `.github/workflows/rates.yml` 로 두어 매일 08:30 KST 에 환율표를 갱신하려던 워크플로입니다.
연결된 GitHub 앱(Pickle)에 **Workflows 권한이 없어** 이 경로의 파일을 푸시할 수 없습니다(`refusing to allow a GitHub App to create or update workflow ... without workflows permission`).

활성화 방법(둘 중 하나):
1. GitHub 앱 권한에 `Workflows: Read and write` 를 추가한 뒤, 이 파일을 `.github/workflows/rates.yml` 로 옮겨 커밋한다.
2. 저장소 관리자가 GitHub 웹 편집기로 `.github/workflows/rates.yml` 을 직접 추가한다.

그때까지는 Pickle 예약 작업 `🔄 howmuchthere 환율 자동 갱신`(매일 08:30)이 같은 스크립트(`scripts/rates-update.mjs`)를 돌려 커밋·배포합니다.
