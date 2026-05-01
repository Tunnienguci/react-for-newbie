import { Section } from '../types';

export const section4: Section = {
  id: 'react-advanced',
  tag: 'SECTION 04',
  title: 'React Nâng Cao — Re-render & Optimization',
  lessons: [
    {
      id: 'ra-rerender',
      title: 'Re-render — Khi nào & Tại sao',
      content: [
        { type: 'text', value: 'Đây là phần Angular dev hay bị lạ nhất vì Angular dùng Zone.js tự detect changes. React **explicit hơn** — bạn phải hiểu khi nào component re-render để tránh bug và tối ưu performance.' },
        { type: 'heading', value: 'Khi nào component re-render?' },
        { type: 'list', value: [
          '**State thay đổi** (`setState` được gọi)',
          '**Props thay đổi** (parent truyền giá trị mới)',
          '**Parent re-render** → tất cả children re-render (DÙ props không đổi!)',
          '**Context value thay đổi** → tất cả consumer re-render',
        ]},
        { type: 'code', value: { code: `// Parent re-render → Child re-render DÙ props không đổi
function Parent() {
  const [count, setCount] = useState(0);
  
  console.log('Parent render');
  
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>
      <Child name="Tuan" />
      {/* ↑ re-render MỖI khi Parent render, dù name="Tuan" không đổi */}
    </>
  );
}

function Child({ name }: { name: string }) {
  console.log('Child render'); // log mỗi lần Parent click!
  return <div>{name}</div>;
}` }},
        { type: 'callout', value: { type: 'warn', icon: '⚠️', text: '**Quan trọng:** Re-render ≠ DOM update. React dùng Virtual DOM để diff — chỉ update DOM thật khi có thay đổi. Re-render = chạy lại function component = tốn CPU nếu component phức tạp, nhưng DOM không nhất thiết thay đổi.' }},
        { type: 'heading', value: 'Batching — React 18+' },
        { type: 'code', value: { code: `// React 18+: auto-batch TẤT CẢ setState calls
function handleClick() {
  setCount(c => c + 1); // không re-render ngay
  setName("Tuan");       // không re-render ngay
  setLoading(false);     // không re-render ngay
  // → chỉ 1 lần re-render sau khi function kết thúc
}

// Kể cả trong async/setTimeout (React 18 mới có!)
setTimeout(() => {
  setCount(c => c + 1); // batch
  setName("Tuan");       // batch
  // → vẫn chỉ 1 re-render
}, 0);

// React 17: KHÔNG batch trong async
// React 18+: LUÔN batch → ít re-render hơn = performance tốt hơn` }},
        { type: 'heading', value: 'State update là asynchronous' },
        { type: 'code', value: { label: '❌ Lỗi phổ biến', labelType: 'bad', code: `const [count, setCount] = useState(0);

const handleClick = () => {
  setCount(count + 1);
  console.log(count); // vẫn = 0! State chưa update
  
  // Muốn dùng giá trị mới ngay → tính trước
  const newCount = count + 1;
  setCount(newCount);
  console.log(newCount); // ✅ = 1
};` }},
      ]
    },
    {
      id: 'ra-memo',
      title: 'React.memo, useMemo, useCallback',
      content: [
        { type: 'text', value: 'Ba công cụ optimization chính. Map với Angular `ChangeDetectionStrategy.OnPush` — tư tưởng giống nhau: chỉ re-render khi input **thực sự** thay đổi.' },
        { type: 'table', value: {
          headers: ['Angular', 'React', 'Mục đích'],
          rows: [
            { col1: 'ChangeDetectionStrategy.OnPush', col2: 'React.memo(Component)', col3: 'Skip re-render nếu props không đổi' },
            { col1: 'pure pipe', col2: 'useMemo(() => val, [deps])', col3: 'Cache kết quả tính toán nặng' },
            { col1: 'N/A (không cần trong Angular)', col2: 'useCallback(fn, [deps])', col3: 'Cache function reference' },
          ]
        }},
        { type: 'heading', value: 'React.memo — Skip re-render' },
        { type: 'code', value: { code: `// Wrap component: chỉ re-render khi props thay đổi (shallow compare)
const ExpensiveChild = React.memo(function ExpensiveChild({ name, count }: Props) {
  console.log('ExpensiveChild render');
  return <div>{name}: {count}</div>;
});

// Parent re-render → ExpensiveChild KHÔNG re-render nếu name + count giữ nguyên
function Parent() {
  const [other, setOther] = useState(0);
  return (
    <>
      <button onClick={() => setOther(o => o + 1)}>Other: {other}</button>
      <ExpensiveChild name="Tuan" count={5} /> {/* ✅ skip re-render */}
    </>
  );
}` }},
        { type: 'code', value: { label: '⚠️ memo bị bypass bởi function props', labelType: 'bad', code: `// Vấn đề: function tạo mới mỗi render → memo vô dụng
function Parent() {
  const handleDelete = (id: string) => { ... }; // MỚI mỗi render!
  
  return <TripCard onDelete={handleDelete} />; // memo bị bypass
  // Vì: handleDelete lần 1 !== handleDelete lần 2 (khác reference)
}` }},
        { type: 'heading', value: 'useCallback — Stable function reference' },
        { type: 'code', value: { label: '✅ Fix với useCallback', labelType: 'good', code: `function Parent() {
  // useCallback giữ cùng function reference giữa các render
  const handleDelete = useCallback((id: string) => {
    setTrips(prev => prev.filter(t => t.id !== id));
  }, []); // [] = function không bao giờ thay đổi
  
  return <TripCard onDelete={handleDelete} />; // ✅ memo hoạt động
}

// Nếu callback cần dùng state/prop → thêm vào deps
const handleSearch = useCallback((query: string) => {
  const filtered = items.filter(i => 
    i.name.toLowerCase().includes(query.toLowerCase())
  );
  setResults(filtered);
}, [items]); // re-create khi items thay đổi` }},
        { type: 'heading', value: 'useMemo — Cache tính toán nặng' },
        { type: 'code', value: { code: `function ExpenseSummary({ expenses, currency }: Props) {
  // ❌ Tính lại MỖI render dù expenses không đổi
  const total = expenses.reduce((sum, e) =>
    sum + convertCurrency(e.amount, e.currency, currency), 0);

  // ✅ Chỉ tính lại khi expenses HOẶC currency thay đổi
  const total = useMemo(() =>
    expenses.reduce((sum, e) =>
      sum + convertCurrency(e.amount, e.currency, currency), 0),
    [expenses, currency] // deps
  );

  // useMemo cho complex object (tránh tạo mới mỗi render)
  const chartData = useMemo(() => ({
    labels: expenses.map(e => e.category),
    values: expenses.map(e => e.amount),
  }), [expenses]);

  return <Chart data={chartData} />;
}` }},
        { type: 'callout', value: { type: 'warn', icon: '⚠️', text: '**Đừng over-optimize!** memo, useMemo, useCallback đều có overhead riêng. Chỉ dùng khi: (1) component render chậm **đo được**, hoặc (2) cần stable reference cho memoized child. Profile trước khi optimize.' }},
      ]
    },
    {
      id: 'ra-context',
      title: 'Context API & Custom Hooks',
      content: [
        { type: 'text', value: 'Context truyền data xuyên component tree không cần prop-drilling. Custom Hooks tách logic reusable ra khỏi component — thay thế Angular Services.' },
        { type: 'compare', value: {
          angular: `// Angular: Service + DI
@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme: 'light' | 'dark' = 'dark';
  
  toggle() {
    this.theme = this.theme === 'dark' 
      ? 'light' : 'dark';
  }
}

// Component — inject via constructor
constructor(public ts: ThemeService) {}
// Template: {{ ts.theme }}`,
          react: `// React: Context + Provider
const ThemeContext = createContext<{
  theme: 'light' | 'dark';
  toggle: () => void;
}>({ theme: 'dark', toggle: () => {} });

// Provider component
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState<'light'|'dark'>('dark');
  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  
  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Dùng trong bất kỳ child nào
const { theme, toggle } = useContext(ThemeContext);`
        }},
        { type: 'heading', value: 'Custom Hooks — Thay Angular Service' },
        { type: 'code', value: { label: '⚛ Custom Hook pattern', labelType: 'rx', code: `// hooks/useTripData.ts — logic tách riêng, reusable
function useTripData(tripCode: string) {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false; // prevent setState after unmount
    
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(\`/api/trips/\${tripCode}\`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        if (!cancelled) setTrip(data);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Error');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    
    load();
    return () => { cancelled = true; }; // cleanup
  }, [tripCode]);

  return { trip, loading, error };
}

// Sử dụng — clean như Angular service
function TripPage({ tripCode }: { tripCode: string }) {
  const { trip, loading, error } = useTripData(tripCode);
  
  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  return <TripDetail trip={trip!} />;
}` }},
        { type: 'code', value: { code: `// Thêm ví dụ custom hooks phổ biến:

// useLocalStorage — persist state
function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue] as const;
}

// useDebounce — delay search input
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  
  return debounced;
}

// Sử dụng
const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, 300);
// API call chỉ fire sau 300ms ngừng gõ` }},
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Quy tắc đặt tên:** Custom hook PHẢI bắt đầu bằng `use`. Không chỉ convention — ESLint React plugin dùng prefix này để enforce Hooks Rules bên trong. `useXxx` = hook, `getXxx` = plain function.' }},
      ]
    },
    {
      id: 'ra-react19',
      title: 'React 19 — Tính năng mới',
      content: [
        { type: 'text', value: 'React 19 mang đến nhiều cải tiến giúp code ngắn gọn hơn và xử lý server-client interaction tốt hơn. Đây là các tính năng quan trọng nhất.' },
        { type: 'heading', value: 'useTransition — Non-blocking UI updates' },
        { type: 'code', value: { label: '⚛ useTransition', labelType: 'rx', code: `// Đánh dấu state update là "low priority"
// UI vẫn responsive trong khi xử lý heavy computation
const [isPending, startTransition] = useTransition();

const handleSearch = (query: string) => {
  // Input update ngay lập tức (high priority)
  setSearchText(query);
  
  // Kết quả filter được wrap trong transition (low priority)
  startTransition(() => {
    const filtered = hugeList.filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  });
};

return (
  <>
    <input onChange={e => handleSearch(e.target.value)} />
    {isPending && <Spinner />}
    <Results data={results} />
  </>
);` }},
        { type: 'heading', value: 'useOptimistic — Instant UI feedback' },
        { type: 'code', value: { code: `// Cập nhật UI ngay trước khi server phản hồi
const [optimisticMessages, addOptimisticMessage] = useOptimistic(
  messages, // actual state
  (state, newMessage: string) => [
    ...state,
    { text: newMessage, sending: true } // optimistic entry
  ]
);

async function sendMessage(formData: FormData) {
  const msg = formData.get('message') as string;
  addOptimisticMessage(msg); // UI update NGAY
  
  await fetch('/api/messages', {
    method: 'POST',
    body: JSON.stringify({ text: msg }),
  });
  // Sau khi server respond, React tự revert optimistic → dùng actual data
}` }},
        { type: 'heading', value: 'use() — Đọc Promise & Context trong conditions' },
        { type: 'code', value: { code: `// use() KHÁC mọi hook khác: CÓ THỂ gọi trong if/loop!
import { use } from 'react';

// Đọc Promise — suspend cho đến khi resolve
function UserProfile({ userPromise }: { userPromise: Promise<User> }) {
  const user = use(userPromise);
  return <div>{user.name}</div>;
}

// Đọc Context — thay useContext, nhưng conditional OK
function ThemeButton({ showTheme }: { showTheme: boolean }) {
  if (showTheme) {
    const theme = use(ThemeContext); // ✅ trong if — chỉ use() cho phép!
    return <button className={theme}>Themed</button>;
  }
  return <button>Default</button>;
}` }},
        { type: 'heading', value: 'Form Actions — Server-side forms' },
        { type: 'code', value: { code: `// React 19: <form action={fn}> thay onSubmit
function CreateTripForm() {
  const [state, formAction, isPending] = useActionState(
    async (prevState, formData: FormData) => {
      const name = formData.get('name') as string;
      const result = await createTrip({ name });
      if (result.error) return { error: result.error };
      return { success: true };
    },
    { error: null, success: false }
  );

  return (
    <form action={formAction}>
      <input name="name" required />
      <button disabled={isPending}>
        {isPending ? 'Creating...' : 'Create Trip'}
      </button>
      {state.error && <p className="error">{state.error}</p>}
    </form>
  );
}` }},
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**React 19 vs Angular:** Form Actions cho phép xử lý form submissions + server mutations mà không cần state management phức tạp. Angular cần ReactiveForms + HttpClient + error handling thủ công để đạt tương tự.' }},
      ]
    },
  ]
};
