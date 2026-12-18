# 중국 위시리스트

[추천템 노트](https://github.com/cnstkal/Review)와 같은 코드로 만든, 중국에서 사고 싶은 위시템을 모아 두는 앱입니다. 추천·비추만 있고(애매 없음, 처음엔 추천템만 보임) 빨강·금색 디자인이에요. 단점만 적으면 자동으로 비추템이 돼요.

- 주소: https://cnstkal.github.io/China/
- 데이터는 중국 앱 전용 Firebase(`china-a08b7`)에 저장돼요. 가격은 위안으로 적으면 `src/app.js`의 고정 환율로 원화를 계산해요.
- 두 앱은 코드가 같고 `src/app.js`(Firebase 설정·카테고리·환율)만 다릅니다. 기능을 고치면 두 저장소에 같이 반영하세요.

```bash
npm install
npm run dev
```

`main`에 푸시하면 GitHub Actions가 빌드해서 GitHub Pages에 올립니다. (저장소 Settings → Pages → Source를 **GitHub Actions**로)
