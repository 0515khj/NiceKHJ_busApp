# khj-bus

## 프로젝트 개요
Vite + React + TypeScript 프론트엔드 프로젝트.
- src/ : 화면 코드 (컴포넌트, 페이지)
- api/ : Vercel 서버리스 함수 (서버에서 실행됨). 경기도 버스도착정보 공공 API를 BUS_API_KEY로 대신 호출하는 중계 역할.
- public/ : 정적 파일
- dist/ : 빌드 결과물 (직접 수정 금지)

## 명령어
- 개발 서버: npm run dev
- 린트: npm run lint
- 타입 검사: npm run typecheck
- 빌드: npm run build

## 작업 규칙
- 코드를 수정한 뒤에는 반드시 `npm run lint`와 `npm run typecheck`를 실행하고, 에러가 없을 때까지 고친다.
- 큰 변경(구조 변경, 라이브러리 추가)은 바로 수정하지 말고 먼저 계획을 설명하고 확인받는다.
- 새 라이브러리는 설치 전에 이유를 설명하고 확인받는다.
- 컴포넌트는 함수형 + TypeScript로 작성하고, `any` 사용을 피한다.
- 스타일 간격은 rem, border는 px를 사용한다.
- 스타일은 styled-components로 작성한다. 별도 CSS 파일을 새로 만들지 않는다.
- src/ 의 API 호출은 axios를 사용하고, 공공 API가 아니라 /api/bus 를 호출한다.
- api/ 는 서버 코드이므로 내장 fetch를 그대로 사용한다. API 키는 process.env 로만 읽고 코드에 직접 쓰지 않는다.
- 아이콘은 react-icons에서 가져온다. 새 아이콘 라이브러리를 설치하지 않는다.

## 하지 말 것
- .env, .env.local 파일을 읽거나 수정하지 않는다. (비밀 키 보관용)
- dist/, node_modules/ 안의 파일을 수정하지 않는다.
- git push는 하지 않는다. 커밋까지만 하고 push는 사람이 한다.
