// 이 파일만 다르게 해서 두 앱을 만듦 (나머지 코드는 똑같음)
// - 추천템 노트: cnstkal/Review  → CHINA_APP = false
// - 중국 위시리스트: cnstkal/China → CHINA_APP = true (빨강·금색 디자인, 추천·비추만, 위안 가격)
export const CHINA_APP = true;
export const APP_TITLE = '중국 위시리스트';
export const OTHER_APP = null; // 다른 앱으로 가는 버튼 없음

// Firebase 웹 앱 설정 (중국 앱 전용 프로젝트)
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCdk6unbuAzwbgK0_STJjDVdZXuDo_py3w",
  authDomain: "china-a08b7.firebaseapp.com",
  projectId: "china-a08b7",
  storageBucket: "china-a08b7.firebasestorage.app",
  messagingSenderId: "865828489224",
  appId: "1:865828489224:web:7a8625e745fb1ef44a29bd"
};

// 기본 카테고리 (생활용품·전자기기·구강·헤어·주방·입욕제·의류는 뺌)
export const DEFAULT_CATEGORIES = ['식품', '화장품', '식당', '관광지', '패션', '기타'];
// '식당·장소' 탭에 모이는 카테고리 (나머지는 '먹거리' 탭)
export const PLACE_CATS = ['식당', '관광지'];
// 빠른 선택 없음
export const QUICK_SHOPS = [];
// 위안 → 원 환율: 2026-12-18 환율로 고정. 바꾸려면 rate 숫자만 고치면 돼요
export const CNY_RATE = { rate: 200.39, date: '2026-12-18' };
