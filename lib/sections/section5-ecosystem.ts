import { Section } from '../types';

export const section5: Section = {
  id: 'ecosystem',
  tag: 'SECTION 05',
  title: 'Ecosystem — Zustand, React Query & SSR',
  lessons: [
    {
      id: 'eco-zustand',
      title: 'Zustand — State Management nhẹ',
      content: [
        { type: 'text', value: 'Zustand là thư viện quản lý **global state** cực nhẹ (~1KB), không boilerplate như Redux/NgRx. API đơn giản: tạo store → dùng hook → xong.' },
        { type: 'heading', value: 'Zustand vs NgRx — Concept map' },
        { type: 'table', value: {
          headers: ['NgRx (Angular)', 'Zustand (React)', 'Ghi chú'],
          rows: [
            { col1: 'Store module', col2: 'create()', col3: 'Nơi chứa state + actions' },
            { col1: 'Action + Action Creator', col2: 'function trong store', col3: 'Zustand KHÔNG cần action types' },
            { col1: 'Reducer (pure fn)', col2: 'set() bên trong store', col3: 'Kết hợp action + reducer = 1' },
            { col1: 'Selector + createSelector', col2: 'useStore(s => s.field)', col3: 'Subscribe chỉ 1 phần' },
            { col1: 'Effect (side effect)', col2: 'async function trong store', col3: 'Không cần middleware' },
            { col1: '~40KB + boilerplate', col2: '~1KB + zero boilerplate', col3: 'Nhẹ hơn 40 lần' },
          ]
        }},
        { type: 'heading', value: 'Tạo Zustand Store' },
        { type: 'code', value: { label: '⚛ Zustand Store', labelType: 'rx', code: `import { create } from 'zustand';

// Định nghĩa type
interface TodoStore {
  todos: Todo[];
  loading: boolean;
  
  // Actions
  addTodo: (text: string) => void;
  removeTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  fetchTodos: () => Promise<void>;
}

// Tạo store — state + actions gom 1 chỗ
const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  loading: false,
  
  addTodo: (text) => set(state => ({
    todos: [...state.todos, { id: crypto.randomUUID(), text, done: false }]
  })),
  
  removeTodo: (id) => set(state => ({
    todos: state.todos.filter(t => t.id !== id)
  })),
  
  toggleTodo: (id) => set(state => ({
    todos: state.todos.map(t => 
      t.id === id ? { ...t, done: !t.done } : t
    )
  })),
  
  // Async action — KHÔNG cần middleware (khác Redux Thunk/Saga)
  fetchTodos: async () => {
    set({ loading: true });
    try {
      const res = await fetch('/api/todos');
      const todos = await res.json();
      set({ todos, loading: false });
    } catch {
      set({ loading: false });
    }
  },
}));` }},
        { type: 'heading', value: 'Sử dụng trong Component' },
        { type: 'code', value: { code: `// Cách 1: Subscribe từng field (RECOMMEND)
function TodoList() {
  const todos = useTodoStore(state => state.todos);
  const toggleTodo = useTodoStore(state => state.toggleTodo);
  
  return (
    <ul>
      {todos.map(t => (
        <li key={t.id} onClick={() => toggleTodo(t.id)}>
          {t.done ? '✅' : '⬜'} {t.text}
        </li>
      ))}
    </ul>
  );
}

// Cách 2: Multiple fields (cần useShallow)
import { useShallow } from 'zustand/react/shallow';
function TodoApp() {
  const { todos, loading } = useTodoStore(
    useShallow(s => ({ todos: s.todos, loading: s.loading }))
  );
}` }},
        { type: 'code', value: { label: '❌ Subscribe toàn bộ store', labelType: 'bad', code: `// ❌ Re-render khi BẤT KỲ field nào thay đổi
const store = useTodoStore(); // subscribe ALL
const { todos, addTodo } = store;` }},
        { type: 'code', value: { label: '✅ Subscribe chỉ phần cần', labelType: 'good', code: `// ✅ Chỉ re-render khi todos thay đổi
const todos = useTodoStore(state => state.todos);
// ✅ Action không trigger re-render (function reference stable)
const addTodo = useTodoStore(state => state.addTodo);` }},
        { type: 'heading', value: 'Persist Middleware — lưu vào localStorage' },
        { type: 'code', value: { code: `import { persist } from 'zustand/middleware';

const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      theme: 'dark' as const,
      language: 'vi',
      setTheme: (theme: 'light' | 'dark') => set({ theme }),
      setLanguage: (lang: string) => set({ language: lang }),
    }),
    {
      name: 'settings-storage', // key trong localStorage
    }
  )
);
// State tự động lưu/load từ localStorage!` }},
      ]
    },
    {
      id: 'eco-query',
      title: 'React Query (TanStack Query)',
      content: [
        { type: 'text', value: 'React Query là tiêu chuẩn vàng để fetch và cache **server data**. Nó tách biệt hoàn toàn **Client State** (UI, forms) và **Server State** (API data). Tự động handle loading, error, retry, caching, polling.' },
        { type: 'compare', value: {
          angular: `// Angular: HttpClient + RxJS + manual state
// Service
getUsers(): Observable<User[]> {
  return this.http.get<User[]>('/api/users');
}

// Component — rất nhiều boilerplate
users: User[] = [];
loading = false;
error = '';

ngOnInit() {
  this.loading = true;
  this.userService.getUsers()
    .pipe(
      catchError(err => {
        this.error = err.message;
        return of([]);
      }),
      finalize(() => this.loading = false)
    )
    .subscribe(users => {
      this.users = users;
    });
}
// Caching? Phải tự implement
// Retry? Phải thêm pipe(retry(3))
// Polling? Phải thêm interval + switchMap`,
          react: `// React Query: TẤT CẢ tự động
function UserList() {
  const { 
    data: users,  // cached data
    isLoading,     // loading state
    error,         // error object
    refetch,       // manual refetch
    isRefetching,  // background refetch
  } = useQuery({
    queryKey: ['users'],
    queryFn: () => fetch('/api/users')
      .then(r => r.json()),
    staleTime: 5 * 60 * 1000, // cache 5 phút
    retry: 3,                   // auto retry 3 lần
    refetchOnWindowFocus: true,  // refetch khi focus tab
  });

  if (isLoading) return <Spinner />;
  if (error) return <Error msg={error.message} />;
  
  return (
    <ul>{users?.map(u => <li key={u.id}>{u.name}</li>)}</ul>
  );
}`
        }},
        { type: 'heading', value: 'queryKey — Cache management' },
        { type: 'code', value: { code: `// queryKey = unique identifier cho mỗi query
// React Query cache data theo key

// Global list
useQuery({ queryKey: ['users'], queryFn: fetchUsers });

// Filtered list
useQuery({ queryKey: ['users', { role: 'admin' }], queryFn: () => fetchUsers({ role: 'admin' }) });

// Detail by ID
useQuery({ queryKey: ['users', userId], queryFn: () => fetchUser(userId) });

// Nested resource
useQuery({ 
  queryKey: ['trips', tripCode, 'expenses'], 
  queryFn: () => fetchExpenses(tripCode) 
});

// Khi navigate đi rồi quay lại → data có sẵn trong cache → no loading!` }},
        { type: 'heading', value: 'useMutation — Thay đổi server data' },
        { type: 'code', value: { code: `const queryClient = useQueryClient();

const createUser = useMutation({
  mutationFn: (newUser: CreateUser) =>
    fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser),
    }).then(r => r.json()),
  
  onSuccess: () => {
    // Invalidate cache → auto refetch
    queryClient.invalidateQueries({ queryKey: ['users'] });
  },
  
  onError: (error) => {
    toast.error(error.message);
  },
});

// Sử dụng
<form onSubmit={e => {
  e.preventDefault();
  createUser.mutate({ name, email });
}}>
  <input value={name} onChange={e => setName(e.target.value)} />
  <button disabled={createUser.isPending}>
    {createUser.isPending ? 'Creating...' : 'Create'}
  </button>
</form>` }},
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Zustand vs React Query — khi nào dùng gì?** Zustand cho **client state**: theme, UI toggles, shopping cart, user preferences. React Query cho **server state**: API data, caching, sync. Dùng **cả hai** cùng lúc — chúng bổ sung nhau, không thay thế.' }},
      ]
    },
    {
      id: 'eco-ssr',
      title: 'Next.js — SSR, SSG & Server Components',
      content: [
        { type: 'text', value: 'Next.js là framework React phổ biến nhất. Hiểu data fetching patterns giúp bạn biết khi nào data chạy ở server, khi nào ở client.' },
        { type: 'table', value: {
          headers: ['Method', 'Chạy ở đâu', 'Khi nào dùng'],
          rows: [
            { col1: 'Server Component (default)', col2: 'Server, per request', col3: 'App Router mặc định, fetch data trực tiếp' },
            { col1: 'Client Component ("use client")', col2: 'Client browser', col3: 'Cần interactivity: useState, onClick, etc.' },
            { col1: 'getServerSideProps', col2: 'Server, per request', col3: 'Pages Router: auth, real-time data' },
            { col1: 'getStaticProps', col2: 'Build time', col3: 'Pages Router: static content, SEO' },
            { col1: 'useEffect + fetch', col2: 'Client side', col3: 'User-specific data, không cần SEO' },
          ]
        }},
        { type: 'heading', value: 'Server Component vs Client Component (App Router)' },
        { type: 'code', value: { label: '⚛ Server Component (mặc định)', labelType: 'rx', code: `// app/trips/page.tsx — Server Component
// KHÔNG cần 'use client', KHÔNG có useState/useEffect
// Fetch data trực tiếp, async/await OK
export default async function TripsPage() {
  const trips = await fetch('https://api.example.com/trips', {
    cache: 'no-store', // hoặc 'force-cache' cho static
  }).then(r => r.json());

  return (
    <div>
      <h1>All Trips</h1>
      {trips.map((trip: Trip) => (
        <TripCard key={trip.id} trip={trip} />
      ))}
    </div>
  );
}
// ✅ Zero JS sent to client for this component
// ✅ Direct database/API access
// ❌ Không có useState, useEffect, onClick, etc.` }},
        { type: 'code', value: { label: '⚛ Client Component', labelType: 'rx', code: `// components/SearchBar.tsx
'use client'; // ← đánh dấu Client Component

import { useState } from 'react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  
  return (
    <input 
      value={query}
      onChange={e => setQuery(e.target.value)}
      placeholder="Search trips..."
    />
  );
}
// ✅ Có useState, useEffect, onClick, etc.
// ❌ JS được gửi xuống client` }},
        { type: 'heading', value: 'Decision Tree — Server hay Client?' },
        { type: 'code', value: { code: `Cần useState/useEffect/onClick? → "use client" (Client Component)
Cần fetch data + SEO?            → Server Component (async)
Cần auth check trước render?     → Server Component hoặc Middleware
Data user-specific, no SEO?      → "use client" + useEffect/React Query
Static content, ít thay đổi?     → Server Component + cache` }},
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Server Component = mặc định.** Chỉ thêm "use client" khi CẦN interactivity. Pattern: Server Component fetch data → truyền qua props → Client Component xử lý interaction. Giữ "use client" boundary càng nhỏ càng tốt.' }},
      ]
    },
    {
      id: 'eco-interview',
      title: 'Interview Q&A — Câu hỏi thực tế',
      content: [
        { type: 'heading', value: 'Hooks & Lifecycle' },
        { type: 'qa', value: { question: 'Sự khác biệt giữa useEffect với [] và không có dependency array?', answer: 'Với `[]` chạy 1 lần sau mount, tương đương ngOnInit. Không có array thì chạy sau MỌI render — thường là bug hoặc rất hiếm khi cần. Có dependencies thì chạy mỗi khi dependency thay đổi.' }},
        { type: 'qa', value: { question: 'Stale closure là gì? Khi nào gặp?', answer: 'Khi useEffect/callback capture giá trị state/props tại thời điểm tạo closure và giữ mãi giá trị cũ. Thường gặp trong setInterval, setTimeout, event listener với dependency [] rỗng. Fix bằng functional update (`prev => prev + 1`) hoặc thêm dependency vào array.' }},
        { type: 'qa', value: { question: 'Tại sao không dùng async trực tiếp trong useEffect?', answer: 'useEffect chỉ accept function trả về void hoặc cleanup function. Async function luôn trả về Promise. React không biết đó là cleanup → không thể cleanup đúng cách → memory leak tiềm ẩn.' }},
        { type: 'qa', value: { question: 'useRef khác useState thế nào?', answer: 'useState thay đổi → trigger re-render. useRef thay đổi → KHÔNG re-render. useRef dùng cho: (1) DOM references, (2) lưu mutable values không cần hiển thị (interval IDs, previous values, mount status).' }},
        { type: 'heading', value: 'Re-render & Performance' },
        { type: 'qa', value: { question: 'React.memo, useMemo, useCallback khác nhau thế nào?', answer: '`React.memo` wrap component — skip re-render nếu props shallow-equal. `useMemo` cache kết quả computation. `useCallback` cache function reference. useMemo trả về value, useCallback trả về function. Cả 2 nhận dependency array.' }},
        { type: 'qa', value: { question: 'Khi nào KHÔNG nên dùng useMemo/useCallback?', answer: 'Khi computation nhẹ — memoization có overhead riêng (so sánh deps, lưu cache). Khi function không pass xuống memoized child. Rule: profile trước, optimize sau. Premature optimization làm code phức tạp vô ích.' }},
        { type: 'qa', value: { question: 'Virtual DOM hoạt động thế nào?', answer: 'Khi state thay đổi, React tạo Virtual DOM mới (JS object tree), so sánh (diff) với Virtual DOM cũ, tìm ra minimum changes, rồi apply vào Real DOM. Quá trình này gọi là Reconciliation. Key giúp React identify đúng element trong list.' }},
        { type: 'heading', value: 'State Management' },
        { type: 'qa', value: { question: 'Zustand vs Redux — tại sao chọn Zustand?', answer: 'Zustand nhẹ hơn (~1KB vs ~40KB), zero boilerplate (không cần action types, reducers, dispatch), API đơn giản hơn rất nhiều. Redux chỉ cần khi team rất lớn cần strict unidirectional data flow và time-travel debugging.' }},
        { type: 'qa', value: { question: 'Client State vs Server State — khác nhau sao?', answer: 'Client State: UI state (theme, modal open/close, form inputs) — dùng useState hoặc Zustand. Server State: data từ API — dùng React Query. Tách biệt giúp app clean hơn vì server state có concerns riêng: caching, invalidation, retry, optimistic updates.' }},
        { type: 'qa', value: { question: 'Context re-render problem — giải thích?', answer: 'Khi Context value thay đổi, TẤT CẢ component dùng useContext đều re-render — kể cả khi chúng chỉ dùng 1 phần value. Fix: (1) tách Context nhỏ hơn, (2) memoize value với useMemo, (3) dùng Zustand thay Context cho state thay đổi thường xuyên.' }},
        { type: 'heading', value: 'Next.js & Architecture' },
        { type: 'qa', value: { question: 'Server Component vs Client Component?', answer: 'Server Component chạy trên server, không gửi JS xuống client → bundle nhỏ hơn. Client Component chạy trên browser, có interactivity (useState, onClick). Mặc định là Server. Chỉ thêm "use client" khi cần hooks hoặc browser APIs.' }},
        { type: 'qa', value: { question: 'Khi nào dùng getServerSideProps vs getStaticProps?', answer: 'getServerSideProps: mỗi request chạy trên server — cần auth, data real-time. getStaticProps: build time — data ít thay đổi, SEO tốt, có ISR (revalidate). Client-side fetch: data user-specific, không cần SEO, dashboard.' }},
        { type: 'callout', value: { type: 'tip', icon: '🎯', text: '**Lời khuyên cuối:** Với background Angular, bạn đã hiểu component, service, state management, lifecycle. React chỉ khác **cách implement**. Trong phỏng vấn, tập trung giải thích **tại sao** (why) thay vì chỉ liệt kê cú pháp — đó là điều interviewer mid/senior thực sự muốn nghe.' }},
      ]
    },
  ]
};
