# 목표

```
로그인 + 간단 CRUD + API 연동
```

- 프로젝트1이랑 비슷한데,
- “로그인 기능” → 핵심 목표
  - Firebase OAuth, 실시간 데이터베이스?
- 페이지(React Router) 구현
- CRUD → Daily Log 앱
- fetch 대신 axios 사용

# 주요 기능

- 로그인(OAuth)
- 로그 생성 / 접근 / 수정 / 삭제
- 날짜 기준 필터링

<img src="wireframe.jpg" width="350">

# 상태 구조 및 데이터 흐름

## 디렉토리 구조

```
pages/
    LoginPage.jsx
    LogsPage.jsx

components/
    Header.jsx
    Calendar.jsx
    LogList.jsx
    LogEditor.jsx

apis/
    auth.js
    logs.js
    hooks/
```

## 컴포넌트 구조 및 역할

```
App: 전역 → 토큰/사용자 관리
├─ LoginPage: 로그인 UI
├─ LogsPage: 로그 상태 + API 로직
│   ├─ Header: 사용자 표시 + 로그아웃 UI
│   ├─ Calendar: 필터링 UI
│   ├─ LogList: 목록 렌더링 + 로그 생성/접근 UI
│   ├─ LogEditor: 로그 저장/삭제 UI
```

## 상태 구조

- App: currentUser
- LoginPage
  - context: currentUser, login
- LogsPage: logs, draftLog, selectedDate
  - context: currentUser, logout
  - derived: filteredLogs, validDates
- Header
  - props: currentUser, onLogout
- LogList
  - props: logs, onClickLog, onClickNewBtn
- LogEditor
  - props: draftLog, onChangeDraft, onSaveLog, onDeleteLog
- Calendar
  - props: dates, selectedDate, onClickDate

## 데이터 흐름

### 로그인 / 로그아웃

- 로그인 버튼 클릭 → 서버에 로그인 요청 → 응답 받으면 storeCredentials & setCurrentUser 실행 → LogsPage 렌더링
- 로그아웃 버튼 클릭 → 토큰 삭제 & 상태 초기화 → 서버에 로그아웃 요청 → LoginPage 렌더링

### CRUD

**Create**

- New 버튼 클릭 → draftLog 생성 후 setDraftLog 실행 → Editor 렌더링
- form 입력 → setDraftLog 실행
- 저장 버튼 클릭 → createLog API 호출 → setLogs 실행 → List 렌더링

**Read**

- LogsPage 마운트 → getLogs API 호출 → setLogs 실행 → List 렌더링

**Update**

- 로그 클릭 → setDraftLog 실행 → Editor 렌더링
- form 입력 → setDraftLog 실행
- 저장 버튼 클릭 → updateLog API 호출 → setLogs 실행 → List 렌더링

**Delete**

- 로그 클릭 → setDraftLog 실행 → Editor 렌더링
- 삭제 버튼 클릭 → deleteLog API 호출 → setLogs 실행 → List 렌더링

### 필터링

- 날짜 클릭 → setSelectedDate 실행 → Calendar & List 렌더링

## APIs

### auth.js

- login
- logout

### logs.js

- getLogs
- createLogs
- updateLogs
- deleteLogs
