# 중국 추천템 노트

[추천템 노트](https://github.com/cnstkal/Review)와 기능은 똑같고, 빨강·금색 디자인으로 중국에서 살 수 있는 템만 모아 보는 앱입니다.

- 주소: https://cnstkal.github.io/China/
- 데이터는 추천템 노트와 같은 Firebase를 씁니다. 여기서 등록한 템은 `china: true`로 저장되고, 추천템 노트에는 나오지 않아요.
- 두 앱은 코드가 같고 `src/app.js`만 다릅니다. 기능을 고치면 두 저장소에 같이 반영하세요.

```bash
npm install
npm run dev
```

`main`에 푸시하면 GitHub Actions가 빌드해서 GitHub Pages에 올립니다. (저장소 Settings → Pages → Source를 **GitHub Actions**로)
