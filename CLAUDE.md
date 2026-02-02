# 에듀똑 (Eduttok) - React Native 프로젝트 요구사항

## 📋 프로젝트 개요

**에듀똑**은 학원 알림장 앱입니다. 선생님, 학생, 학부모 3가지 역할을 지원하며, 출결/숙제/잔류 관리가 핵심 기능입니다.

### 핵심 가치
- "단순 알림장이 아닌, 학습 성장을 돕는 학원 파트너"
- 경쟁사 대비 차별점: **잔류 알림**, **질문 노트**, **오답 노트**

---

## 🛠 기술 스택

```
Frontend (Mobile):
- React Native with Expo (SDK 50+)
- Expo Router (파일 기반 라우팅)
- TypeScript (strict mode)
- Zustand (상태관리)
- React Query (서버 상태)
- React Hook Form + Zod (폼 검증)

Backend:
- Supabase (Auth, Database, Realtime, Storage)
- Supabase Edge Functions (서버리스)

Push Notification:
- Expo Push Notifications

Styling:
- NativeWind (Tailwind CSS for RN) 또는
- StyleSheet + 커스텀 테마 시스템
```

---

## 📁 디렉토리 구조

```
eduttok/
├── app/                          # Expo Router 페이지
│   ├── (auth)/                   # 인증 관련 (로그인, 회원가입)
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   ├── role-select.tsx
│   │   └── connect-academy.tsx
│   ├── (teacher)/                # 선생님 탭
│   │   ├── _layout.tsx           # 탭 네비게이터
│   │   ├── index.tsx             # 대시보드
│   │   ├── attendance.tsx        # 출결 관리
│   │   ├── homework/
│   │   │   ├── index.tsx         # 숙제 목록
│   │   │   ├── create.tsx        # 숙제 등록
│   │   │   └── [id].tsx          # 숙제 상세/완료현황
│   │   ├── stay.tsx              # 잔류 관리
│   │   └── settings.tsx
│   ├── (student)/                # 학생 탭
│   │   ├── _layout.tsx
│   │   ├── index.tsx             # 홈 (오늘 할 일)
│   │   ├── homework.tsx          # 숙제 목록
│   │   ├── stay.tsx              # 잔류 신청
│   │   ├── questions.tsx         # 질문 노트
│   │   └── grades.tsx            # 성적/오답
│   ├── (parent)/                 # 학부모 탭
│   │   ├── _layout.tsx
│   │   ├── index.tsx             # 홈 (자녀 현황)
│   │   ├── homework.tsx          # 숙제 현황
│   │   ├── attendance.tsx        # 출결 현황
│   │   └── notifications.tsx     # 알림 내역
│   ├── _layout.tsx               # 루트 레이아웃
│   └── index.tsx                 # 스플래시/리다이렉트
├── components/
│   ├── ui/                       # 기본 UI 컴포넌트
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Avatar.tsx
│   │   ├── Badge.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── Checkbox.tsx
│   │   └── BottomSheet.tsx
│   ├── common/                   # 공통 컴포넌트
│   │   ├── Header.tsx
│   │   ├── TabBar.tsx
│   │   ├── ListItem.tsx
│   │   ├── EmptyState.tsx
│   │   └── LoadingSpinner.tsx
│   └── features/                 # 기능별 컴포넌트
│       ├── homework/
│       │   ├── HomeworkCard.tsx
│       │   └── HomeworkList.tsx
│       ├── attendance/
│       │   ├── AttendanceItem.tsx
│       │   └── AttendanceCalendar.tsx
│       └── stay/
│           ├── StayRequestCard.tsx
│           └── TimeSelector.tsx
├── hooks/
│   ├── useAuth.ts
│   ├── useHomework.ts
│   ├── useAttendance.ts
│   ├── useStay.ts
│   └── usePushNotification.ts
├── lib/
│   ├── supabase.ts               # Supabase 클라이언트
│   ├── api.ts                    # API 함수들
│   └── utils.ts                  # 유틸리티
├── stores/
│   ├── authStore.ts              # 인증 상태
│   └── uiStore.ts                # UI 상태
├── types/
│   ├── database.ts               # Supabase 타입 (자동생성)
│   ├── auth.ts
│   └── index.ts
├── constants/
│   ├── theme.ts                  # 디자인 토큰
│   └── config.ts
└── assets/
    ├── images/
    └── fonts/
```

---

## 🎨 디자인 시스템

### 컬러 팔레트

```typescript
// constants/theme.ts
export const colors = {
  // Primary - Mint
  mint: {
    50: '#e8f5f3',
    100: '#d4f1ec',
    200: '#a8e6cf',
    300: '#7ecec4',   // Main
    400: '#5bb5a9',   // Dark
    500: '#4a9a95',
  },
  
  // Secondary - Peach
  peach: {
    50: '#fff8f0',
    100: '#ffecd2',   // Light
    200: '#fcb69f',   // Main
    300: '#ff9a9e',   // Coral
  },
  
  // Neutral
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  
  // Semantic
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  
  // Text
  text: {
    primary: '#2d3748',
    secondary: '#718096',
    tertiary: '#a0aec0',
    inverse: '#ffffff',
  },
  
  // Background
  background: {
    primary: '#ffffff',
    secondary: '#f9fafb',
    tertiary: '#f3f4f6',
  },
} as const;

export const gradients = {
  mint: ['#7ecec4', '#5bb5a9'],
  peach: ['#ffecd2', '#fcb69f'],
  mintLight: ['#e8f5f3', '#d4f1ec', '#ffecd2'],
} as const;
```

### 타이포그래피

```typescript
export const typography = {
  // Font Family (Pretendard 권장, 없으면 시스템 폰트)
  fontFamily: {
    regular: 'Pretendard-Regular',
    medium: 'Pretendard-Medium',
    semibold: 'Pretendard-SemiBold',
    bold: 'Pretendard-Bold',
  },
  
  // Font Sizes
  fontSize: {
    xs: 10,
    sm: 12,
    base: 14,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
    '4xl': 28,
    '5xl': 32,
  },
  
  // Line Heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;
```

### 간격 & 레이아웃

```typescript
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

export const borderRadius = {
  none: 0,
  sm: 6,
  md: 10,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999,
} as const;

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 5,
  },
} as const;
```

---

## 🗄 데이터베이스 스키마 (Supabase)

```sql
-- 사용자 프로필 (Supabase Auth와 연동)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('teacher', 'student', 'parent')),
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 학원
CREATE TABLE academies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT,
  phone TEXT,
  invite_code TEXT UNIQUE NOT NULL,
  owner_id UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 학원 멤버십 (N:M)
CREATE TABLE academy_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID REFERENCES academies(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('teacher', 'student', 'parent')),
  -- 학부모인 경우 연결된 학생
  linked_student_id UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(academy_id, user_id)
);

-- 반 (Class)
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID REFERENCES academies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  teacher_id UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 반 학생 (N:M)
CREATE TABLE class_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID REFERENCES classes(id) ON DELETE CASCADE,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(class_id, student_id)
);

-- 출결
CREATE TABLE attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID REFERENCES academies(id) ON DELETE CASCADE,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  check_in_at TIMESTAMPTZ,
  check_out_at TIMESTAMPTZ,
  status TEXT CHECK (status IN ('present', 'absent', 'late', 'excused')),
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(academy_id, student_id, date)
);

-- 숙제
CREATE TABLE homework (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID REFERENCES academies(id) ON DELETE CASCADE,
  class_id UUID REFERENCES classes(id),
  teacher_id UUID REFERENCES profiles(id),
  title TEXT NOT NULL,
  description TEXT,
  due_date DATE NOT NULL,
  notify_parent BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 숙제 완료 상태
CREATE TABLE homework_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  homework_id UUID REFERENCES homework(id) ON DELETE CASCADE,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ,
  parent_confirmed BOOLEAN DEFAULT false,
  parent_confirmed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(homework_id, student_id)
);

-- 잔류 신청
CREATE TABLE stay_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID REFERENCES academies(id) ON DELETE CASCADE,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  until_time TIME NOT NULL,
  reason TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'cancelled')),
  parent_confirmed BOOLEAN DEFAULT false,
  parent_confirmed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(academy_id, student_id, date)
);

-- 질문 노트
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID REFERENCES academies(id) ON DELETE CASCADE,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  teacher_id UUID REFERENCES profiles(id),
  subject TEXT,
  content TEXT NOT NULL,
  answer TEXT,
  answered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 시험
CREATE TABLE exams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID REFERENCES academies(id) ON DELETE CASCADE,
  class_id UUID REFERENCES classes(id),
  title TEXT NOT NULL,
  date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 성적
CREATE TABLE grades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id UUID REFERENCES exams(id) ON DELETE CASCADE,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(exam_id, student_id)
);

-- 오답 노트
CREATE TABLE wrong_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  grade_id UUID REFERENCES grades(id) ON DELETE CASCADE,
  question_number INTEGER NOT NULL,
  category TEXT, -- '연산 실수', '개념 부족', '문제 이해'
  question_text TEXT,
  hint TEXT,
  image_url TEXT,
  reviewed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 알림
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- 'attendance', 'homework', 'stay', 'grade', 'question'
  title TEXT NOT NULL,
  body TEXT,
  data JSONB,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS 정책 활성화
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE academies ENABLE ROW LEVEL SECURITY;
ALTER TABLE academy_members ENABLE ROW LEVEL SECURITY;
-- ... (모든 테이블에 RLS 적용)
```

---

## 📱 화면별 상세 요구사항

### 공통 (Auth)

#### C1. 스플래시
- 앱 로고 + 이름 표시
- 자동 로그인 체크 → 역할별 홈으로 리다이렉트
- 애니메이션: 로고 페이드인 + 스케일업

#### C2. 로그인
- 이메일/비밀번호 입력
- 소셜 로그인: 카카오, Google
- "회원가입" 링크
- 유효성 검사: 이메일 형식, 비밀번호 최소 8자

#### C3. 회원가입
- 이메일, 비밀번호, 비밀번호 확인, 이름
- 약관 동의 체크박스
- 실시간 유효성 검사

#### C4. 역할 선택
- 선생님 / 학생 / 학부모 3개 카드
- 선택 시 하이라이트 + 다음 버튼 활성화

#### C5. 학원 연결
- **학생/학부모**: 6자리 초대코드 입력
- **선생님**: "학원 새로 등록" 또는 "기존 학원 참여"
- 코드 입력 시 자동 포커스 이동

---

### 선생님 (Teacher)

#### T1. 대시보드
- 오늘 날짜 표시
- 통계 카드: 출석 / 결석 / 잔류
- 미완료 숙제 프로그레스 바
- 새 질문 목록 (최대 3개)
- "숙제 등록하기" 버튼

#### T2. 출결 관리
- 반 선택 필터
- 학생 목록: 아바타 + 이름 + 등원시간
- 액션 버튼: 등원/하원/결석
- 실시간 업데이트 (Supabase Realtime)

#### T3. 숙제 등록
- 대상 반 다중 선택 (Chip)
- 숙제 내용 (필수)
- 마감일 (DatePicker)
- 상세 설명 (선택)
- 학부모 알림 토글

#### T4. 숙제 완료 현황
- 완료/미완료 통계
- 완료 학생 Chip 목록
- 미완료 학생 리스트 + 개별 알림 버튼
- "일괄 알림" 버튼

#### T5. 잔류 관리 ⭐ 킬러 기능
- 오늘 잔류 학생 수 대형 표시
- 학생별: 이름 + 반 + 예정시간 + 학부모 확인 상태
- 미확인 학생 일괄 알림

---

### 학생 (Student)

#### S1. 홈 (오늘 할 일)
- 인사 메시지: "안녕, {이름}! 👋"
- 오늘의 숙제 카드 (체크박스 포함)
- 잔류 신청 버튼
- 질문하기 버튼

#### S2. 숙제 목록
- 탭: 할 일 / 완료
- 숙제 카드: 제목 + 과목 + 마감일 (D-day)
- "완료했어요!" 버튼

#### S3. 숙제 완료 확인
- 축하 애니메이션 (confetti)
- "부모님께 알림 전송됨" 메시지
- "선생님께 질문하기" 버튼

#### S4. 잔류 신청 ⭐
- 일러스트 + 안내 문구
- 시간 선택 (19:00, 20:00, 21:00, 22:00)
- 이유 입력 (선택)
- 신청 버튼

#### S5. 잔류 신청 완료
- 확인 애니메이션
- 선택한 시간 표시
- 부모님 확인 상태 (대기중 → 확인됨)
- 취소 버튼

#### S6. 질문 노트 (Phase 2)
- 과목 필터
- 채팅 형식 UI (내 질문 / 선생님 답변)
- 입력창 + 전송 버튼

---

### 학부모 (Parent)

#### P1. 홈 (자녀 현황)
- 자녀 선택 드롭다운 (다자녀 지원)
- 출석 상태 배지
- 미완료 숙제 수
- **잔류 알림 카드** (확인 필요 시 강조)
- 숙제 요약 (최근 2개)
- 최근 성적

#### P2. 잔류 알림 (푸시) ⭐
- 푸시 알림 형태 디자인
- "확인" / "전화하기" 버튼
- 앱 내에서도 동일 UI

#### P3. 숙제 현황
- 이번 주 완료율 (원형 프로그레스)
- 미완료 / 완료 섹션 분리
- 각 숙제별 완료 시간 표시

#### P4. 출결 현황
- 월간 캘린더 뷰
- 출석/지각/결석 색상 구분
- 오늘 등원/하원 시간

---

## 🔔 푸시 알림

### 알림 유형
```typescript
type NotificationType = 
  | 'attendance_checkin'    // 등원 알림 (→ 학부모)
  | 'attendance_checkout'   // 하원 알림 (→ 학부모)
  | 'homework_new'          // 새 숙제 (→ 학생, 학부모)
  | 'homework_completed'    // 숙제 완료 (→ 학부모)
  | 'homework_reminder'     // 숙제 마감 임박 (→ 학생)
  | 'stay_request'          // 잔류 신청 (→ 학부모) ⭐
  | 'stay_approved'         // 잔류 승인 (→ 학생, 선생님)
  | 'question_answered'     // 질문 답변 (→ 학생)
  | 'grade_posted';         // 성적 등록 (→ 학생, 학부모)
```

### 알림 메시지 템플릿
```typescript
const notificationTemplates = {
  stay_request: {
    title: '🏫 {studentName}이(가) 학원에 남아있고 싶대요!',
    body: '{untilTime}까지 · 사유: {reason}',
  },
  attendance_checkin: {
    title: '✅ {studentName}이(가) 출석했어요',
    body: '{time} 등원',
  },
  homework_completed: {
    title: '📚 {studentName}이(가) 숙제를 완료했어요',
    body: '{homeworkTitle}',
  },
};
```

---

## ⚙️ 코딩 컨벤션

### TypeScript
```typescript
// 1. 컴포넌트는 함수 선언문 + export default
export default function HomeworkCard({ homework }: HomeworkCardProps) {
  // ...
}

// 2. Props 타입은 컴포넌트 위에 정의
interface HomeworkCardProps {
  homework: Homework;
  onComplete?: (id: string) => void;
}

// 3. 훅은 use 접두사
function useHomework(classId: string) {
  // ...
}

// 4. 유틸 함수는 camelCase
function formatDate(date: Date): string {
  // ...
}

// 5. 상수는 SCREAMING_SNAKE_CASE
const MAX_HOMEWORK_TITLE_LENGTH = 100;
```

### 컴포넌트 구조
```typescript
// 1. imports
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

// 2. types
interface Props {
  // ...
}

// 3. component
export default function MyComponent({ prop1, prop2 }: Props) {
  // 3.1 hooks
  const router = useRouter();
  const [state, setState] = useState();
  
  // 3.2 derived state
  const computedValue = useMemo(() => {}, []);
  
  // 3.3 effects
  useEffect(() => {}, []);
  
  // 3.4 handlers
  const handlePress = () => {};
  
  // 3.5 render
  return (
    <View>
      {/* ... */}
    </View>
  );
}

// 4. styles (if using StyleSheet)
const styles = StyleSheet.create({
  // ...
});
```

### 파일 네이밍
```
컴포넌트: PascalCase.tsx (Button.tsx, HomeworkCard.tsx)
훅: camelCase.ts (useAuth.ts, useHomework.ts)
유틸: camelCase.ts (formatDate.ts, api.ts)
타입: camelCase.ts (index.ts, database.ts)
상수: camelCase.ts (theme.ts, config.ts)
```

---

## 🚀 개발 순서 (권장)

### Phase 1: 기반 (1주)
1. Expo 프로젝트 초기화 + TypeScript 설정
2. 디렉토리 구조 생성
3. 테마 시스템 (colors, typography, spacing)
4. 기본 UI 컴포넌트 (Button, Card, Input, Avatar)
5. Supabase 연결 + 타입 생성

### Phase 2: 인증 (1주)
1. Supabase Auth 설정
2. 로그인/회원가입 화면
3. 역할 선택 + 학원 연결
4. 인증 상태 관리 (Zustand)
5. 보호된 라우트 설정

### Phase 3: 선생님 기능 (2주)
1. 선생님 탭 네비게이션
2. 대시보드
3. 출결 관리 (CRUD + Realtime)
4. 숙제 관리 (등록 + 현황)
5. 잔류 관리

### Phase 4: 학생 기능 (1주)
1. 학생 탭 네비게이션
2. 홈 (오늘 할 일)
3. 숙제 완료 체크
4. 잔류 신청

### Phase 5: 학부모 기능 (1주)
1. 학부모 탭 네비게이션
2. 홈 (자녀 현황)
3. 숙제/출결 현황
4. 잔류 알림 확인

### Phase 6: 푸시 알림 (1주)
1. Expo Push 설정
2. 토큰 저장
3. 알림 트리거 (Edge Functions)
4. 알림 수신 처리

---

## 🧪 테스트 시나리오

### 핵심 플로우
1. **회원가입 → 역할선택 → 학원연결 → 홈**
2. **선생님: 숙제 등록 → 학생에게 푸시 → 학생 완료 → 학부모에게 푸시**
3. **학생: 잔류 신청 → 학부모에게 푸시 → 학부모 확인 → 선생님에게 표시**
4. **선생님: 출결 체크 → 학부모에게 푸시**

---

## 💡 성능 최적화

1. **리스트 최적화**: FlatList + keyExtractor + getItemLayout
2. **이미지 최적화**: expo-image 사용
3. **번들 최적화**: 동적 import + 코드 스플리팅
4. **메모이제이션**: useMemo, useCallback 적극 활용
5. **Supabase 쿼리**: select 필드 명시, 페이지네이션

---

## 📝 참고 자료

- 화면 플로우: `에듀똑_화면플로우_Part1~5.html` 파일 참조
- 로고 컨셉: `에듀똑_로고_컨셉.html` 파일 참조
- 사업 기획서: `에듀똑_사업기획서.docx` 파일 참조

---

## ❓ 질문 시 참고

개발 중 막히면 다음 정보와 함께 질문해주세요:
1. 현재 작업 중인 화면/기능
2. 에러 메시지 (있다면)
3. 시도한 방법
4. 기대하는 동작

---

**이 문서를 기반으로 고품질 React Native 앱을 개발해주세요! 🚀**