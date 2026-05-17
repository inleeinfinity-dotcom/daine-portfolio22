# 다인 포트폴리오 사이트

React + Vite + Firebase + Vercel 배포용 프로젝트입니다.

## Vercel 설정

- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

## 접속 주소

- 공개 페이지: `https://배포주소.vercel.app`
- 관리자 페이지: `https://배포주소.vercel.app/#/admin`

## Firebase 설정

### Authentication
Firebase Console → Authentication → Sign-in method → Google → 사용 설정

### Firestore Rules

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /portfolio/main {
      allow read: if true;
      allow write: if request.auth != null
        && request.auth.token.email == "in.leeinfinity@gmail.com"
        && request.auth.token.email_verified == true;
    }
  }
}
```

## 배포 후 Google 로그인이 안 될 때

Firebase Console → Authentication → Settings → Authorized domains에서
Vercel 배포 도메인 예: `daine-portfolio.vercel.app` 을 추가하세요.


## 2026-05 수정
Firestore가 아직 응답하지 않아도 공개 페이지가 멈추지 않도록 수정했습니다.
Firebase 연결이 늦으면 기본 예시 데이터가 먼저 표시되고, Firestore가 연결되면 자동으로 원격 데이터로 바뀝니다.


## 스타일 깨짐 수정
Tailwind가 루트의 App.jsx/main.jsx 파일을 스캔하도록 `tailwind.config.js`를 수정했습니다.

```js
content: [
  "./index.html",
  "./*.{js,jsx,ts,tsx}",
  "./src/**/*.{js,jsx,ts,tsx}"
]
```
