import { Section } from '../types';

export const section3: Section = {
  id: 'react-basic',
  tag: 'SECTION 03',
  title: 'React Basics — Cấu trúc & Lifecycle',
  lessons: [
    {
      id: 'rb-react-lifecycle',
      title: 'React Lifecycle & Rendering Flow',
      content: [
        {
          type: 'text',
          value: 'React lifecycle không còn là lifecycle của class component như Angular (`ngOnInit`, `ngOnDestroy`) nữa. Trong React hiện đại, lifecycle thực chất là **render cycle + hooks execution**. Để hiểu React sâu, bạn phải hiểu: component function được gọi lại như thế nào, state update trigger ra sao và React re-render hoạt động thế nào.'
        },

        {
          type: 'heading',
          value: 'Mental Model — React thực sự làm gì?'
        },

        {
          type: 'code',
          value: {
            code: `// Bạn nghĩ React component là object...
<Component />

// Nhưng React thực tế chỉ gọi function:
App(props)

// Và function đó return JSX object:
{
  type: 'div',
  props: {
    children: 'Hello'
  }
}`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'tip',
            icon: '💡',
            text: '**React component chỉ là function.** Mỗi lần state/props thay đổi → React gọi lại function từ đầu để tạo UI mới.'
          }
        },

        {
          type: 'heading',
          value: 'Angular Lifecycle vs React Lifecycle'
        },

        {
          type: 'compare',
          value: {
            angular: `// Angular lifecycle
constructor()

ngOnChanges()

ngOnInit()

ngAfterViewInit()

ngOnDestroy()

// Component instance tồn tại lâu dài`,
            react: `// React functional lifecycle
Render()

Commit DOM

useEffect()

Cleanup

Re-render()

// Function bị gọi lại liên tục`
          }
        },

        {
          type: 'heading',
          value: 'React Render Flow'
        },

        {
          type: 'code',
          value: {
            code: `const App = () => {
  console.log('1. Component render');

  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('3. useEffect run');

    return () => {
      console.log('4. cleanup');
    };
  }, [count]);

  console.log('2. JSX created');

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
};`
          }
        },

        {
          type: 'text',
          value: 'Flow thực tế khi component mount:'
        },

        {
          type: 'code',
          value: {
            code: `1. React gọi component function
2. useState tạo state
3. JSX được tạo
4. React diff Virtual DOM
5. React update DOM thật
6. Browser paint UI
7. useEffect chạy`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'warn',
            icon: '⚠️',
            text: '**useEffect KHÔNG chạy ngay khi render.** Nó chạy SAU khi React update DOM và browser paint xong.'
          }
        },

        {
          type: 'heading',
          value: 'Mount → Update → Unmount'
        },

        {
          type: 'table',
          value: {
            headers: ['Phase', 'Meaning', 'React Hook'],
            rows: [
              {
                col1: 'Mount',
                col2: 'Component xuất hiện lần đầu',
                col3: 'useEffect(() => {}, [])'
              },
              {
                col1: 'Update',
                col2: 'State hoặc props thay đổi',
                col3: 'useEffect(() => {}, [deps])'
              },
              {
                col1: 'Unmount',
                col2: 'Component bị remove khỏi DOM',
                col3: 'return cleanup'
              }
            ]
          }
        },

        {
          type: 'heading',
          value: 'Mount Phase'
        },

        {
          type: 'code',
          value: {
            code: `const App = () => {
  useEffect(() => {
    console.log('Mounted');

    fetchUsers();

  }, []); // [] => chỉ chạy 1 lần

  return <div>Hello</div>;
};`
          }
        },

        {
          type: 'compare',
          value: {
            angular: `// Angular
ngOnInit() {
  this.fetchUsers();
}`,

            react: `// React
useEffect(() => {
  fetchUsers();
}, []);`
          }
        },

        {
          type: 'heading',
          value: 'Update Phase'
        },

        {
          type: 'code',
          value: {
            code: `const App = ({ userId }) => {

  useEffect(() => {
    console.log('userId changed');

    fetchUser(userId);

  }, [userId]);

  return <div>Hello</div>;
};`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'tip',
            icon: '💡',
            text: '**Dependency array = subscribe dependencies.** Khi dependency đổi → effect chạy lại.'
          }
        },

        {
          type: 'heading',
          value: 'Unmount Phase & Cleanup'
        },

        {
          type: 'code',
          value: {
            code: `const App = () => {

  useEffect(() => {

    const interval = setInterval(() => {
      console.log('Running...');
    }, 1000);

    return () => {
      console.log('Cleanup');

      clearInterval(interval);
    };

  }, []);

  return <div>Hello</div>;
};`
          }
        },

        {
          type: 'compare',
          value: {
            angular: `// Angular
ngOnDestroy() {
  clearInterval(this.interval);
}`,

            react: `// React
useEffect(() => {

  return () => {
    clearInterval(interval);
  };

}, []);`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'danger',
            icon: '🚨',
            text: '**Nếu không cleanup → memory leak.** Đây là lỗi rất phổ biến khi dùng event listener, interval hoặc websocket.'
          }
        },

        {
          type: 'heading',
          value: 'Virtual DOM hoạt động như thế nào?'
        },

        {
          type: 'text',
          value: 'React KHÔNG update DOM thật ngay lập tức. Thay vào đó React tạo Virtual DOM — một object JS mô tả UI hiện tại.'
        },

        {
          type: 'code',
          value: {
            code: `return (
  <div className="card">
    Hello
  </div>
);

// React convert thành:
{
  type: 'div',
  props: {
    className: 'card',
    children: 'Hello'
  }
}`
          }
        },

        {
          type: 'text',
          value: 'Khi state đổi:'
        },

        {
          type: 'code',
          value: {
            code: `1. React render lại component
2. Tạo Virtual DOM mới
3. So sánh với Virtual DOM cũ (diffing)
4. Tìm phần thay đổi nhỏ nhất
5. Update DOM thật tối thiểu`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'tip',
            icon: '⚡',
            text: '**Đây gọi là Reconciliation.** React optimize bằng cách update ít DOM nhất có thể.'
          }
        },

        {
          type: 'heading',
          value: 'Re-render Trigger'
        },

        {
          type: 'table',
          value: {
            headers: ['Trigger', 'Re-render?', ''],
            rows: [
              {
                col1: 'setState()',
                col2: '✅ Yes',
                col3: ''
              },
              {
                col1: 'props changed',
                col2: '✅ Yes',
                col3: ''
              },
              {
                col1: 'parent re-render',
                col2: '✅ Usually yes',
                col3: ''

              },
              {
                col1: 'ref.current changed',
                col2: '❌ No',
                col3: ''
              },
              {
                col1: 'normal variable changed',
                col2: '❌ No',
                col3: ''
              }
            ]
          }
        },
        {
          type: 'heading',
          value: 'Tại sao React re-render toàn bộ function?'
        },

        {
          type: 'text',
          value: 'Nhiều Angular developer nghĩ React re-render là chậm vì function chạy lại toàn bộ. Nhưng thực tế function execution rất rẻ — DOM manipulation mới đắt.'
        },

        {
          type: 'code',
          value: {
            code: `const App = () => {

  console.log('Render');

  return <div>Hello</div>;
};`
          }
        },

        {
          type: 'text',
          value: 'Mỗi state update → function chạy lại. Nhưng React chỉ update DOM nếu output khác.'
        },

        {
          type: 'callout',
          value: {
            type: 'tip',
            icon: '🧠',
            text: '**React optimize DOM, không optimize function execution.** Đây là mindset rất quan trọng.'
          }
        },

        {
          type: 'heading',
          value: 'React StrictMode — tại sao render 2 lần?'
        },

        {
          type: 'code',
          value: {
            code: `root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`
          }
        },

        {
          type: 'text',
          value: 'Trong development mode, React intentionally render component 2 lần để detect side effects không an toàn.'
        },

        {
          type: 'callout',
          value: {
            type: 'warn',
            icon: '⚠️',
            text: '**StrictMode chỉ chạy ở development.** Production không render double.'
          }
        },

        {
          type: 'heading',
          value: 'React State Queue & Batching'
        },

        {
          type: 'code',
          value: {
            code: `const App = () => {

  const [count, setCount] = useState(0);

  const handleClick = () => {

    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);

  };

  return (
    <button onClick={handleClick}>
      {count}
    </button>
  );
};`
          }
        },

        {
          type: 'text',
          value: 'Kết quả chỉ tăng +1 vì React batch update và closure vẫn giữ count cũ.'
        },

        {
          type: 'code',
          value: {
            code: `// ✅ Correct
setCount(prev => prev + 1);
setCount(prev => prev + 1);
setCount(prev => prev + 1);

// Result: +3`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'danger',
            icon: '🚨',
            text: '**Đây là stale closure problem.** React state update là async và queued.'
          }
        }
      ]
    },
    {
      id: 'rb-jsx',
      title: 'JSX & Component Structure',
      content: [
        { type: 'text', value: 'JSX là cú pháp mở rộng của JS giúp mô tả UI. Mỗi component là một **hàm thuần túy** nhận props và trả về JSX. Không có template file riêng, không có directive — chỉ có **JS thuần**.' },
        {
          type: 'compare', value: {
            angular: `// Angular: 3 files riêng biệt
// card.component.ts
@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {
  @Input() title = '';
  @Input() items: Item[] = [];
  isOpen = false;
  
  toggle() {
    this.isOpen = !this.isOpen;
  }
}

// card.component.html
<div class="card" *ngIf="isOpen">
  <h3>{{ title }}</h3>
  <ul>
    <li *ngFor="let item of items; trackBy: trackById">
      {{ item.name | uppercase }}
    </li>
  </ul>
  <button (click)="toggle()">Close</button>
</div>`,
            react: `// React: 1 file duy nhất
type CardProps = {
  title: string;
  items: Item[];
};

const Card = ({ title, items }: CardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>
        Toggle
      </button>
      {isOpen && (
        <div className="card">
          <h3>{title}</h3>
          <ul>
            {items.map(item => (
              <li key={item.id}>
                {item.name.toUpperCase()}
              </li>
            ))}
          </ul>
          <button onClick={() => setIsOpen(false)}>
            Close
          </button>
        </div>
      )}
    </>
  );
};`
          }
        },
        { type: 'heading', value: 'Angular Template → React JSX — Map nhanh' },
        {
          type: 'table', value: {
            headers: ['Angular Template', 'React JSX', 'Giải thích'],
            rows: [
              { col1: '*ngIf="show"', col2: '{show && <X />}', col3: 'Conditional render' },
              { col1: '*ngIf="x; else tpl"', col2: '{x ? <A /> : <B />}', col3: 'If/else' },
              { col1: '*ngFor="let i of items"', col2: '{items.map(i => <X key={i.id} />)}', col3: 'Loop render' },
              { col1: '*ngSwitch / *ngSwitchCase', col2: 'if/else hoặc object map', col3: 'Multi-condition' },
              { col1: '[class.active]="isActive"', col2: 'className={isActive ? "active" : ""}', col3: 'Dynamic class' },
              { col1: '[ngClass]="{a: x, b: y}"', col2: "className={`${x ? 'a' : ''} ${y ? 'b' : ''}`}", col3: 'Multiple classes' },
              { col1: '[style.color]="color"', col2: 'style={{ color }}', col3: 'Inline style' },
              { col1: '(click)="fn()"', col2: 'onClick={fn}', col3: 'Event binding' },
              { col1: '(input)="fn($event)"', col2: 'onChange={e => fn(e)}', col3: 'Input event' },
              { col1: '[(ngModel)]="name"', col2: 'value={name} onChange={...}', col3: 'Two-way → controlled' },
              { col1: '{{ title | uppercase }}', col2: '{title.toUpperCase()}', col3: 'Pipe → JS method' },
              { col1: '{{ date | date:"short" }}', col2: '{new Date(date).toLocaleDateString()}', col3: 'Date pipe → JS' },
              { col1: '<ng-content>', col2: '{children}', col3: 'Content projection' },
              { col1: '#ref / @ViewChild', col2: 'useRef()', col3: 'DOM reference' },
            ]
          }
        },
        { type: 'heading', value: 'JSX Rules cần nhớ' },
        {
          type: 'code', value: {
            code: `// 1. Phải return 1 root element — dùng Fragment nếu không muốn thêm DOM
return (
  <>           {/* React.Fragment — không tạo DOM node */}
    <h1>Title</h1>
    <p>Content</p>
  </>
);

// 2. class → className (vì class là JS reserved word)
<div className="container">

// 3. for → htmlFor
<label htmlFor="email">Email</label>
<input id="email" />

// 4. style = object, camelCase
<div style={{ backgroundColor: 'red', fontSize: '16px', marginTop: 8 }}>

// 5. Tất cả tags phải đóng
<img src="..." alt="..." />   {/* self-closing */}
<br />
<input />

// 6. JS expression trong {} — BẤT KỲ expression nào
<p>{2 + 2}</p>                        {/* 4 */}
<p>{user.name.toUpperCase()}</p>       {/* method call */}
<p>{isAdmin ? 'Admin' : 'User'}</p>   {/* ternary */}
<p>{formatDate(new Date())}</p>        {/* function call */}` }
        },
        { type: 'callout', value: { type: 'warn', icon: '⚠️', text: '**React KHÔNG có two-way binding.** Bạn phải tự handle cả `value` và `onChange`. Đây gọi là **Controlled Components** — React kiểm soát hoàn toàn form state. Tưởng phiền nhưng giúp predict được UI state 100%.' } },
      ]
    },
    {
      id: 'rb-usestate',
      title: 'useState — Quản lý State',
      content: [
        { type: 'text', value: '`useState` là hook cơ bản nhất — khai báo **reactive state** trong component. Khi state thay đổi, component **tự động re-render** với giá trị mới.' },
        {
          type: 'compare', value: {
            angular: `// Angular: property + Zone.js auto-detect
@Component({...})
export class CounterComponent {
  count = 0;
  
  increment() {
    this.count++; // Zone.js tự detect → re-render
  }
}`,
            react: `// React: useState + explicit setter
const Counter = () => {
  const [count, setCount] = useState(0);
  
  const increment = () => {
    setCount(count + 1); // explicit call → re-render
  };
  
  return <button onClick={increment}>{count}</button>;
};`
          }
        },
        { type: 'heading', value: 'useState API chi tiết' },
        {
          type: 'code', value: {
            code: `// Syntax: const [value, setValue] = useState(initialValue);
const [name, setName] = useState('');           // string
const [count, setCount] = useState(0);           // number
const [isOpen, setIsOpen] = useState(false);     // boolean
const [user, setUser] = useState<User | null>(null); // nullable object
const [items, setItems] = useState<Item[]>([]);  // array
const [form, setForm] = useState({ name: '', email: '' }); // object

// Lazy initialization — chỉ chạy 1 lần (cho computation nặng)
const [data, setData] = useState(() => {
  return expensiveComputation(); // chỉ chạy khi mount
});` }
        },
        { type: 'heading', value: 'Cập nhật State — Direct vs Functional Update' },
        {
          type: 'code', value: {
            label: '❌ Có thể gây bug', labelType: 'bad', code: `// Direct update — dùng giá trị hiện tại
setCount(count + 1);

// ⚠️ Nhiều lần trong cùng event → chỉ tăng 1!
const handleTripleClick = () => {
  setCount(count + 1); // count = 0 → set 1
  setCount(count + 1); // count vẫn = 0 → set 1 (đè lên)
  setCount(count + 1); // count vẫn = 0 → set 1 (đè lên)
  // Kết quả: count = 1, KHÔNG PHẢI 3!
};` }
        },
        {
          type: 'code', value: {
            label: '✅ Functional update — luôn đúng', labelType: 'good', code: `// Functional update — dùng giá trị mới nhất
setCount(prev => prev + 1);

// ✅ Nhiều lần → đúng!
const handleTripleClick = () => {
  setCount(prev => prev + 1); // prev=0 → 1
  setCount(prev => prev + 1); // prev=1 → 2
  setCount(prev => prev + 1); // prev=2 → 3
  // Kết quả: count = 3 ✅
};` }
        },
        { type: 'callout', value: { type: 'warn', icon: '⚠️', text: '**Quy tắc vàng:** Khi state mới phụ thuộc state cũ → LUÔN dùng functional update `prev => newValue`. Đặc biệt quan trọng trong `setInterval`, `setTimeout`, event batching.' } },
        { type: 'heading', value: 'Cập nhật Object & Array State' },
        {
          type: 'code', value: {
            code: `// ===== OBJECT =====
const [user, setUser] = useState({ name: '', email: '', age: 0 });

// Update 1 field
setUser(prev => ({ ...prev, name: 'Tuan' }));

// Update nhiều fields
setUser(prev => ({ ...prev, name: 'Tuan', age: 28 }));

// Nested update
const [form, setForm] = useState({ 
  personal: { name: '', age: 0 },
  address: { city: '', zip: '' }
});
setForm(prev => ({
  ...prev,
  personal: { ...prev.personal, name: 'Tuan' }
}));

// ===== ARRAY =====
const [items, setItems] = useState<Item[]>([]);

// Thêm
setItems(prev => [...prev, newItem]);           // cuối
setItems(prev => [newItem, ...prev]);           // đầu
setItems(prev => [...prev.slice(0, idx), newItem, ...prev.slice(idx)]); // vị trí idx

// Xóa
setItems(prev => prev.filter(i => i.id !== targetId));

// Update 1 item
setItems(prev => prev.map(i => 
  i.id === targetId ? { ...i, done: true } : i
));

// Sắp xếp (phải tạo array mới)
setItems(prev => [...prev].sort((a, b) => a.name.localeCompare(b.name)));` }
        },
      ]
    },
    {
      id: 'rb-useeffect',
      title: 'useEffect — Lifecycle & Side Effects',
      content: [
        { type: 'text', value: 'Angular có lifecycle hooks rõ ràng (`ngOnInit`, `ngOnDestroy`, `ngOnChanges`). React gom tất cả vào `useEffect` — **một hook làm nhiều việc** tùy dependency array.' },
        {
          type: 'table', value: {
            headers: ['Angular', 'React', 'Ý nghĩa'],
            rows: [
              { col1: 'ngOnInit', col2: 'useEffect(() => {}, [])', col3: 'Chạy 1 lần sau mount' },
              { col1: 'ngOnDestroy', col2: 'return () => {} trong useEffect', col3: 'Cleanup khi unmount' },
              { col1: 'ngOnChanges(changes)', col2: 'useEffect(() => {}, [dep])', col3: 'Phản ứng khi input thay đổi' },
              { col1: 'ngAfterViewInit', col2: 'useEffect + useRef', col3: 'Sau khi DOM render xong' },
              { col1: '@Input()', col2: 'props', col3: 'Nhận dữ liệu từ parent' },
              { col1: '@Output() EventEmitter', col2: 'callback prop (onXxx)', col3: 'Gửi event lên parent' },
            ]
          }
        },
        { type: 'heading', value: 'useEffect — 4 pattern cơ bản' },
        {
          type: 'code', value: {
            code: `// 1. Mount only (= ngOnInit) — chạy 1 lần sau khi component render lần đầu
useEffect(() => {
  console.log('Component mounted');
  fetchInitialData();
}, []); // ← [] = empty dependency = chỉ mount

// 2. Dependency change (= ngOnChanges)
useEffect(() => {
  console.log('tripCode changed:', tripCode);
  fetchTripData(tripCode);
}, [tripCode]); // ← chạy lại mỗi khi tripCode thay đổi

// 3. Cleanup (= ngOnDestroy)
useEffect(() => {
  const ws = new WebSocket('wss://api.example.com');
  ws.onmessage = (e) => setMessages(prev => [...prev, e.data]);
  
  return () => {
    ws.close(); // cleanup khi unmount HOẶC trước lần chạy tiếp
    console.log('WebSocket closed');
  };
}, []);

// 4. Every render — THƯỜNG LÀ BUG ⚠️
useEffect(() => {
  console.log('Chạy SAU MỖI render');
}); // ← KHÔNG có dependency array = chạy mọi lúc` }
        },
        { type: 'callout', value: { type: 'warn', icon: '⚠️', text: '**Quy tắc dependency array:** Mọi biến bên ngoài dùng trong useEffect mà có thể thay đổi → **phải có trong array**. Thiếu = stale closure bug. ESLint plugin `react-hooks/exhaustive-deps` sẽ cảnh báo tự động.' } },
        { type: 'heading', value: 'Stale Closure — Câu hỏi phỏng vấn #1' },
        {
          type: 'code', value: {
            label: '❌ BUG — count luôn = 0', labelType: 'bad', code: `const [count, setCount] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCount(count + 1); // count bị "đóng băng" = 0 mãi mãi
    // Vì closure capture count = 0 tại thời điểm useEffect chạy
  }, 1000);
  return () => clearInterval(interval);
}, []); // [] = chỉ chạy 1 lần = capture count = 0` }
        },
        {
          type: 'code', value: {
            label: '✅ FIX — functional update', labelType: 'good', code: `useEffect(() => {
  const interval = setInterval(() => {
    setCount(prev => prev + 1); // React inject giá trị mới nhất
    // Không đọc closure, React quản lý prev
  }, 1000);
  return () => clearInterval(interval);
}, []);` }
        },
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Giải thích phỏng vấn:** Khi useEffect chạy với `[]`, nó tạo closure capture `count = 0` và giữ mãi. setInterval callback luôn đọc `count = 0`. Dùng `prev => prev + 1` thì React tự inject giá trị mới nhất — không phụ thuộc closure.' } },
        { type: 'heading', value: 'Async trong useEffect' },
        {
          type: 'code', value: {
            label: '❌ Sai — useEffect không nhận async', labelType: 'bad', code: `// useEffect callback phải return void hoặc cleanup function
// async function luôn return Promise → React confused
useEffect(async () => {
  const data = await fetchData(); // ❌
}, []);` }
        },
        {
          type: 'code', value: {
            label: '✅ Define async function bên trong', labelType: 'good', code: `useEffect(() => {
  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/data');
      const data = await res.json();
      setData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  loadData();
}, []);

// Hoặc IIFE (ngắn hơn)
useEffect(() => {
  (async () => {
    const data = await fetchData();
    setData(data);
  })();
}, []);` }
        },
      ]
    },
    {
      id: 'rb-hooks-rules',
      title: 'Hooks Rules & useRef',
      content: [
        { type: 'text', value: 'React có **2 rules bất di bất dịch** cho hooks. Vi phạm = bug cực khó trace. Ngoài ra, `useRef` là hook quan trọng thứ 3 bạn cần nắm.' },
        { type: 'heading', value: 'Rule 1: Chỉ gọi Hooks ở top-level' },
        {
          type: 'code', value: {
            label: '❌ Vi phạm', labelType: 'bad', code: `// KHÔNG gọi hook trong if/loop/nested function
if (isLoggedIn) {
  const [data, setData] = useState(null); // ❌
}

for (let i = 0; i < 3; i++) {
  useEffect(() => { ... }); // ❌
}

const handler = () => {
  const [val, setVal] = useState(0); // ❌ nested function
};` }
        },
        {
          type: 'code', value: {
            label: '✅ Đúng — hooks ở top-level, logic ở bên trong', labelType: 'good', code: `const [data, setData] = useState(null);
const [count, setCount] = useState(0);

useEffect(() => {
  if (isLoggedIn) {
    fetchData(); // ✅ logic trong hook, không phải hook trong logic
  }
}, [isLoggedIn]);

// Conditional behavior → dùng early return sau hooks
const MyComponent = () => {
  const [loading, setLoading] = useState(true); // ✅ always called
  const [data, setData] = useState(null);       // ✅ always called
  
  if (loading) return <Spinner />;  // ✅ early return SAU hooks
  return <div>{data}</div>;
};` }
        },
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Lý do:** React track hooks theo **thứ tự gọi** (index). Nếu gọi trong if/loop, thứ tự thay đổi giữa các render → React gán sai state cho sai hook → crash.' } },
        { type: 'heading', value: 'Rule 2: Chỉ gọi Hooks trong React functions' },
        {
          type: 'code', value: {
            code: `// ✅ Gọi trong Function Component
function MyComponent() {
  const [x, setX] = useState(0); // ✅
}

// ✅ Gọi trong Custom Hook
function useMyHook() {
  const [x, setX] = useState(0); // ✅
  return x;
}

// ❌ KHÔNG gọi trong plain function
function helper() {
  const [x, setX] = useState(0); // ❌
}

// ❌ KHÔNG gọi trong class component
class MyClass {
  render() {
    const [x, setX] = useState(0); // ❌
  }
}` }
        },
        { type: 'heading', value: 'useRef — DOM access & mutable values' },
        {
          type: 'compare', value: {
            angular: `// Angular: @ViewChild
@ViewChild('inputEl')
inputEl!: ElementRef;

ngAfterViewInit() {
  this.inputEl.nativeElement.focus();
}

// template: <input #inputEl />`,
            react: `// React: useRef
const inputRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  inputRef.current?.focus();
}, []);

// JSX: <input ref={inputRef} />`
          }
        },
        { type: 'heading', value: 'useRef cho mutable values (không trigger re-render)' },
        {
          type: 'code', value: {
            code: `// useRef có 2 công dụng:
// 1. DOM reference (như trên)
// 2. Lưu giá trị mà KHÔNG trigger re-render

// Ví dụ: lưu interval ID
const intervalRef = useRef<number | null>(null);

useEffect(() => {
  intervalRef.current = window.setInterval(() => {
    syncData();
  }, 5000);
  
  return () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };
}, []);

// Ví dụ: lưu previous value
function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

// Ví dụ: track mount status
const isMountedRef = useRef(true);
useEffect(() => {
  return () => { isMountedRef.current = false; };
}, []);

// Safe setState
const safeSetData = (data: Data) => {
  if (isMountedRef.current) setData(data);
};` }
        },
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**useState vs useRef:** useState thay đổi → re-render. useRef thay đổi → KHÔNG re-render. Dùng useRef khi cần lưu giá trị mà UI không cần hiển thị (interval IDs, previous values, DOM nodes).' } },
      ]
    },
  ]
};
