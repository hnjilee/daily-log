# 데일리 로그 앱

## 프로젝트 소개

Firebase Auth와 Firestore를 활용해 사용자별 로그를 관리할 수 있는 데일리 로그 앱  
[데모 사용해보기]()

### 핵심 포인트

- Firebase Auth 기반 로그인 및 로그인 상태 유지
- Protected Route를 통해 인증 상태에 따라 페이지 접근 제어
- Firestore 기반 사용자별 로그 CRUD
- 캘린더 UI로 날짜별 로그 필터링
- Loading / Error / Retry 상태를 고려한 비동기 UX 설계
- Custom Hook(useLogs)을 통한 상태 및 비즈니스 로직 분리

## 프로젝트 설계

### 전체 구조

```
UI Components
↓
Pages (LoginPage / LogsPage)
↓
Custom Hooks (useLogs)
↓
Firebase APIs (logs.js)
↓
Firestore

────────────────────

AuthContext
↓
Firebase Auth
↓
ProtectedRoute
↓
페이지 접근 제어
```

### 컴포넌트 구조 및 역할

```
 App
├─ AuthContext
├─ Router
│
├─ LoginPage
│   └─ 로그인 UI
│
└─ LogsPage
    ├─ useLogs
    │   ├─ 로그 상태
    │   ├─ CRUD 로직
    │   └─ Loading / Error / Retry
    │
    ├─ Header
    ├─ Calendar
    ├─ LogList
    └─ LogEditor

logs API
└─ Firestore
```

## 주요 문제해결

### 1. ProtectedRoute 구현 방식 개선

[2026-05-14 로그](docs/dev-log/2026-05-14.md)

- 문제: ProtectedRoute 내부에서 직접 페이지를 렌더링해서 재사용성이 떨어짐
- 결정: children을 통해 렌더링할 컴포넌트를 외부에서 전달받는 방식으로 변경
- 이유: ProtectedRoute는 보호 역할만 하도록 책임을 분리하고, 재사용이 가능하게 만들기 위해

### 2. login 중복 제거

- 문제: 로그인 시 LoginPage와 onAuthStateChanged가 모두 사용자 상태를 변경함
- 결정: LoginPage는 로그인 요청만 수행하고, 실제 사용자 상태 업데이트는 onAuthStateChanged가 담당하도록 변경
- 이유: 인증 상태의 source를 Firebase Auth로 일원화 → 중복 상태 흐름 제거

### 3. 서버와 로컬의 로그 날짜 데이터 불일치 해결

[2026-06-04 로그](docs/dev-log/2026-06-04.md)

- 문제: Timestamp 적용 과정에서 Firestore에는 Timestamp가 저장되지만, 로컬 상태에는 문자열이 저장되어 데이터 일관성이 깨지는 문제 발생
- 결정: API 성공 후 로컬 상태를 직접 업데이트하지 않고 fetchLogs를 통해 다시 동기화하도록 변경
- 이유: Firestore 데이터를 Source of Truth으로 유지하고, 서버와 클라이언트 간 데이터 타입 불일치를 방지하기 위해
