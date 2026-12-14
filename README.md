# On — Find Your Way · GitHub 최종 업로드본

HTML, CSS, JavaScript로 제작했으며 별도 빌드 없이 GitHub Pages에서 실행됩니다.

## 업로드 순서

1. `01-web-files.zip`을 압축 해제합니다. 안의 모든 파일과 `web` 폴더를 GitHub 저장소 최상위에 업로드하고 Commit changes를 누릅니다.
2. `02-assets-part-01.zip`부터 나머지 ZIP을 각각 다른 폴더에 압축 해제합니다.
3. 각 압축 안의 `assets` 폴더를 같은 저장소 최상위에 차례로 업로드하고 매번 Commit changes를 누릅니다. 여러 묶음의 파일은 저장소의 `assets` 폴더 하나에 합쳐져야 합니다.
4. ZIP 파일 자체는 업로드하지 않습니다. 반드시 압축을 푼 파일·폴더를 올리세요.
5. Settings → Pages → Deploy from a branch → main → / (root) → Save로 설정합니다.
6. 배포가 끝나면 페이지에서 Ctrl + F5로 새로고침합니다.

기존 저장소를 갱신할 때는 같은 이름의 파일을 이 최종본으로 덮어씁니다.

## 최종 구조

```
index.html
style.css
script.js
interactions.css
interactions.js
.nojekyll
README.md
assets/
web/
  index.html
  style.css
  script.js
```

## 적용 내용

- 키비주얼: 지정한 피그마 타이틀의 심볼 드로잉·이동·글자 등장 모션.
- Slogan: 원본 벡터 구성 모션 반복 재생. 다시 재생 버튼 없음.
- Symbol Logo: 순서대로 그려지는 네 획의 애니메이션.
- Brand Overview, Campaign Goal, Mockups: 스크롤 등장·호버 확대·클릭 확대 보기.
- Design System 영상: 음소거 자동 반복 재생, 재생바 없음.
- 릴스: 원본 영상 3개 포함.
- Web Mockups: 제공된 노트북 목업의 화면 안에 지정한 웹 메인을 원근에 맞춰 표시. 아래로 자동 스크롤한 뒤 역방향 이동 없이 첫 메인 화면으로 전환.
- 하단 섹션 이동 바 제거.

웹 화면은 `web` 폴더를 사용하므로 해당 폴더도 반드시 업로드해야 합니다. 모든 로컬 경로는 상대 경로입니다. 글꼴은 Google Fonts와 Pretendard CDN에서 불러옵니다.
