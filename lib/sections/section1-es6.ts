import { Section } from '../types';

export const section1: Section = {
  id: 'es6',
  tag: 'SECTION 01',
  title: 'Javascript ES6 — Lấy lại gốc',
  lessons: [
    {
      id: 'es6-vars',
      title: 'let / const / var',
      content: [
        { type: 'text', value: 'Tổng hợp các syntax ES6+ quan trọng mà React developer dùng hàng ngày. Bắt đầu với cách khai báo biến hiện đại.' },
        {
          type: 'compare',
          value: {
            leftTitle: 'Dùng const và let',
            leftType: 'warn',
            left: `const name = "Alice";   // không reassign được
let age = 25;          // có thể thay đổi

// const với object: bản thân biến không đổi
// nhưng property bên trong ĐỔI được
const user = { name: "Bob" };
user.name = "Alice";  // ✅ OK
user = {};            // ❌ TypeError!

// Block scope — chỉ sống trong {}
if (true) {
  let x = 10;
}
console.log(x); // ❌ ReferenceError`,
            rightTitle: 'Tránh var',
            rightType: 'bad',
            right: `var name = "Alice"; // function scope

// var bị hoisting (đẩy lên đầu)
console.log(x); // undefined (không lỗi!)
var x = 5;

// Bug kinh điển với var trong loop:
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// In ra: 3, 3, 3 (bug!)
// Dùng let thì in: 0, 1, 2 ✅`
          }
        },
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Lời khuyên:** Luôn dùng `const` cho mọi biến trừ khi bạn chắc chắn cần reassign nó, lúc đó mới dùng `let`. Tuyệt đối không dùng `var` trong React hiện đại.' } },
      ]
    },
    {
      id: 'es6-arrow',
      title: 'Arrow Functions & Context this',
      content: [
        { type: 'text', value: 'Arrow function không chỉ là cú pháp rút gọn — điểm quan trọng nhất là nó **không tạo context `this` riêng** mà kế thừa từ scope cha. Đây là lý do React dùng arrow function gần như mọi nơi.' },
        { type: 'heading', value: 'Các dạng viết Arrow Function' },
        {
          type: 'code', value: {
            code: `// 1. Đầy đủ — có body {}
const greet = (name: string) => {
  const msg = "Hello " + name;
  return msg;
};

// 2. Implicit return — 1 dòng, không cần {}
const double = (x: number) => x * 2;

// 3. Return object — phải wrap ()
const createUser = (name: string) => ({ name, role: 'user' });

// 4. Không tham số
const now = () => Date.now();

// 5. 1 tham số — bỏ ()
const square = x => x * x;
// Nhưng với TypeScript nên giữ ()
const square2 = (x: number): number => x * x;` }
        },
        {
          type: 'compare', value: {
            angular: `// Angular class method — cần 'this'
@Component({...})
export class AppComponent {
  name = 'Tuan';
  items: string[] = [];
  
  handleClick() {
    // 'this' trỏ tới AppComponent
    console.log(this.name);
  }
  
  // Cần bind this trong setTimeout
  delayLog() {
    setTimeout(() => {
      // arrow fn để giữ this
      console.log(this.name);
    }, 1000);
  }
}`,
            react: `// React functional — không cần 'this'
const App = () => {
  const name = 'Tuan';
  const [items, setItems] = useState<string[]>([]);
  
  const handleClick = () => {
    // name là biến local, không cần this
    console.log(name);
  };
  
  // Không cần lo về this
  const delayLog = () => {
    setTimeout(() => {
      console.log(name); // closure, luôn đúng
    }, 1000);
  };
  
  return <button onClick={handleClick}>Click</button>;
};`
          }
        },
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Tại sao React không cần `this`?** Vì React dùng functional components — mọi thứ là biến local trong function scope. Không có class, không có `this` confusion. Đây là paradigm shift lớn nhất từ Angular sang React.' } },
        { type: 'heading', value: 'Arrow Function trong Event Handlers' },
        {
          type: 'code', value: {
            code: `// Cách 1: Inline arrow (đơn giản, nhưng tạo fn mới mỗi render)
<button onClick={() => setCount(count + 1)}>+</button>

// Cách 2: Define riêng (recommend cho logic phức tạp)
const handleIncrement = () => setCount(prev => prev + 1);
<button onClick={handleIncrement}>+</button>

// Cách 3: Truyền tham số — cần wrap arrow
<button onClick={() => deleteItem(item.id)}>Delete</button>

// ❌ SAI — gọi ngay lập tức, không phải truyền reference
<button onClick={deleteItem(item.id)}>Delete</button>` }
        },
        { type: 'callout', value: { type: 'warn', icon: '⚠️', text: '**Lỗi phổ biến:** `onClick={fn()}` sẽ **gọi function ngay** khi render, không phải khi click. Phải viết `onClick={() => fn()}` hoặc `onClick={fn}` (không có ()).' } },
      ]
    },
    {
      id: 'es6-destruct',
      title: 'Destructuring & Spread Operator',
      content: [
        { type: 'text', value: 'Destructuring giúp bóc tách dữ liệu từ Object/Array. Spread operator (`...`) giúp copy/merge dữ liệu mà **không mutate gốc** — nguyên tắc bất biến (Immutability) tối thượng của React.' },
        { type: 'heading', value: 'Object Destructuring' },
        {
          type: 'code', value: {
            code: `const user = { name: 'Tuan', age: 28, role: 'dev', city: 'HCMC' };

// Basic destructuring
const { name, age } = user;
console.log(name); // 'Tuan'

// Đổi tên biến
const { name: userName, role: userRole } = user;
console.log(userName); // 'Tuan'

// Giá trị mặc định
const { country = 'Vietnam' } = user;
console.log(country); // 'Vietnam' (không có trong user)

// Nested destructuring
const trip = { destination: { city: 'Da Lat', country: 'VN' } };
const { destination: { city } } = trip;
console.log(city); // 'Da Lat'

// Rest operator — lấy phần còn lại
const { name: n, ...rest } = user;
console.log(rest); // { age: 28, role: 'dev', city: 'HCMC' }` }
        },
        { type: 'heading', value: 'Destructuring Props trong React' },
        {
          type: 'code', value: {
            label: '⚛ React Pattern', labelType: 'rx', code: `// ✅ Destructuring trực tiếp từ props
const UserProfile = ({ name, age, role }: UserProps) => {
  return <div>{name} - {age} - {role}</div>;
};

// ✅ Với default value
const Button = ({ size = 'md', variant = 'primary', children }: ButtonProps) => {
  return <button className={\`btn-\${variant} btn-\${size}\`}>{children}</button>;
};

// ✅ Rest props — truyền xuống child element
const Input = ({ label, error, ...inputProps }: InputProps) => {
  return (
    <div>
      <label>{label}</label>
      <input {...inputProps} /> {/* spread tất cả props còn lại */}
      {error && <span className="error">{error}</span>}
    </div>
  );
};
// Sử dụng: <Input label="Email" type="email" placeholder="..." />` }
        },
        { type: 'heading', value: 'Array Destructuring' },
        {
          type: 'code', value: {
            code: `const colors = ['red', 'green', 'blue'];

// Basic
const [first, second] = colors;
console.log(first); // 'red'

// Skip phần tử
const [, , third] = colors;
console.log(third); // 'blue'

// Rest
const [head, ...tail] = colors;
console.log(tail); // ['green', 'blue']

// Swap values — không cần biến tạm
let a = 1, b = 2;
[a, b] = [b, a]; // a = 2, b = 1

// Đây chính là pattern của useState!
const [count, setCount] = useState(0);
//     ↑value  ↑setter    ↑hook trả về [value, setter]` }
        },
        { type: 'heading', value: 'Spread Operator — Vũ khí chính của React state' },
        {
          type: 'code', value: {
            label: '❌ Sai — mutate trực tiếp', labelType: 'bad', code: `const [user, setUser] = useState({ name: 'Admin', role: 'Dev' });

// ❌ Angular style: mutate trực tiếp
user.name = 'Tuan';
setUser(user); // UI KHÔNG re-render! 
// Vì React so sánh reference: user === user → true → skip render

// ❌ Array mutate
const [items, setItems] = useState(['a', 'b']);
items.push('c');
setItems(items); // UI KHÔNG re-render!` }
        },
        {
          type: 'code', value: {
            label: '✅ Đúng — tạo object/array mới', labelType: 'good', code: `// ✅ Object: spread + override
setUser(prev => ({ ...prev, name: 'Tuan' }));

// ✅ Array: thêm phần tử
setItems(prev => [...prev, newItem]);      // thêm cuối
setItems(prev => [newItem, ...prev]);      // thêm đầu

// ✅ Array: xóa phần tử
setItems(prev => prev.filter(i => i.id !== targetId));

// ✅ Array: update 1 phần tử
setItems(prev => prev.map(item => 
  item.id === targetId 
    ? { ...item, done: true }  // tạo object mới cho item cần update
    : item                      // giữ nguyên reference cho item không đổi
));

// ✅ Nested object update
setUser(prev => ({
  ...prev,
  address: { ...prev.address, city: 'Ha Noi' }
}));` }
        },
        { type: 'callout', value: { type: 'warn', icon: '⚠️', text: '**Angular dev hay mắc lỗi này:** Angular dùng mutable data (`this.items.push(x)`) và Zone.js tự detect changes. React yêu cầu **tạo reference mới** để trigger re-render. Đây là nguyên tắc Immutability — không bao giờ sửa trực tiếp state.' } },
      ]
    },
    {
      id: 'es6-async',
      title: 'Promises & Async/Await',
      content: [
        { type: 'text', value: 'Xử lý bất đồng bộ là core skill. Async/Await biến code async trông như sync — dễ đọc hơn callback hell và `.then()` chains.' },
        { type: 'heading', value: 'Promise cơ bản' },
        {
          type: 'code', value: {
            code: `// Promise = lời hứa sẽ có kết quả trong tương lai
// 3 trạng thái: pending → fulfilled (resolve) | rejected (reject)

// Tạo Promise
const fetchUser = (id: number): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: 'Tuan' });
      else reject(new Error('Invalid ID'));
    }, 1000);
  });
};

// Dùng .then/.catch
fetchUser(1)
  .then(user => console.log(user.name))
  .catch(err => console.error(err))
  .finally(() => console.log('Done'));

// Promise.all — chạy song song, đợi tất cả
const [users, trips] = await Promise.all([
  fetch('/api/users').then(r => r.json()),
  fetch('/api/trips').then(r => r.json()),
]);

// Promise.race — lấy kết quả nhanh nhất
const result = await Promise.race([
  fetch('/api/fast'),
  new Promise((_, reject) => 
    setTimeout(() => reject('Timeout'), 5000)
  ),
]);` }
        },
        { type: 'heading', value: 'Async/Await — Cú pháp hiện đại' },
        {
          type: 'compare', value: {
            angular: `// Angular: RxJS Observable
// Service
getUsers(): Observable<User[]> {
  return this.http.get<User[]>('/api/users')
    .pipe(
      map(users => users.filter(u => u.active)),
      catchError(err => {
        console.error(err);
        return of([]);
      })
    );
}

// Component
ngOnInit() {
  this.userService.getUsers()
    .subscribe(users => {
      this.users = users;
    });
}
// Phải unsubscribe trong ngOnDestroy!`,
            react: `// React: Async/Await + fetch
const loadUsers = async () => {
  try {
    setLoading(true);
    const res = await fetch('/api/users');
    
    if (!res.ok) throw new Error('Failed');
    
    const users: User[] = await res.json();
    setUsers(users.filter(u => u.active));
  } catch (err) {
    setError(err.message);
    setUsers([]);
  } finally {
    setLoading(false);
  }
};

// Gọi trong useEffect
useEffect(() => {
  loadUsers();
}, []); // Không cần unsubscribe`
          }
        },
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Khác biệt lớn:** Angular "phát cuồng" RxJS Observables — mọi thứ là stream. React thiên về Promises cho request đơn giản. Với React Query, bạn có caching/retry/polling mạnh mẽ mà không cần RxJS.' } },
        { type: 'heading', value: 'Error Handling pattern trong React' },
        {
          type: 'code', value: {
            code: `// Pattern hay dùng: try/catch wrapper
const safeFetch = async <T>(url: string): Promise<{ data?: T; error?: string }> => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    const data = await res.json();
    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Unknown error' };
  }
};

// Sử dụng
const { data: users, error } = await safeFetch<User[]>('/api/users');
if (error) console.error(error);
else console.log(users);` }
        },
      ]
    },
    {
      id: 'es6-template-optional',
      title: 'Template Literals & Optional Chaining',
      content: [
        { type: 'text', value: 'Hai tính năng ES6+ dùng cực nhiều trong React hàng ngày. Template literals cho string interpolation, optional chaining để truy cập data an toàn.' },
        { type: 'heading', value: 'Template Literals (Backtick strings)' },
        {
          type: 'code', value: {
            code: `// Interpolation — nhúng biến/expression
const greeting = \`Hello, \${user.name}!\`;
const apiUrl = \`/api/trips/\${tripCode}/expenses\`;
const className = \`btn btn-\${variant} \${isActive ? 'active' : ''}\`;

// Multi-line string
const html = \`
  <div>
    <h1>\${title}</h1>
    <p>\${description}</p>
  </div>
\`;

// Expression bên trong \${}
const info = \`Total: \${items.length} items, \${items.filter(i => i.done).length} done\`;
const price = \`\${(amount * rate).toFixed(2)} \${currency}\`;

// Tagged template literals (advanced — dùng trong styled-components)
const Button = styled.button\`
  color: \${props => props.primary ? 'white' : 'black'};
  background: \${props => props.primary ? 'blue' : 'gray'};
\`;` }
        },
        { type: 'heading', value: 'Optional Chaining (?.)' },
        {
          type: 'code', value: {
            code: `// Truy cập nested property an toàn — tránh "Cannot read property of undefined"
const user = { profile: { address: { city: 'HCMC' } } };

// ❌ Cũ — verbose
const city = user && user.profile && user.profile.address && user.profile.address.city;

// ✅ Optional chaining
const city = user?.profile?.address?.city; // 'HCMC' hoặc undefined

// Với array
const firstItem = data?.items?.[0]?.name;

// Với function
const result = obj?.method?.(); // gọi nếu method tồn tại

// Trong React — dùng cực nhiều vì data thường null ban đầu
const TripDetail = ({ trip }: { trip?: Trip }) => {
  return (
    <div>
      <h1>{trip?.name ?? 'Loading...'}</h1>
      <p>{trip?.destination?.city}</p>
      <p>Members: {trip?.members?.length ?? 0}</p>
    </div>
  );
};` }
        },
        { type: 'heading', value: 'Nullish Coalescing (??) vs OR (||)' },
        {
          type: 'code', value: {
            code: `// ?? — fallback CHỈ khi null hoặc undefined
const count = data?.count ?? 0;
// data.count = 0   → 0 (giữ nguyên!)
// data.count = null → 0 (fallback)
// data.count = undefined → 0 (fallback)

// || — fallback khi falsy (0, '', false, null, undefined)
const count2 = data?.count || 0;
// data.count = 0   → 0 (⚠️ fallback! vì 0 là falsy)
// data.count = ''  → 0 (⚠️ fallback!)

// Ví dụ thực tế: hiển thị rating
const rating = review?.rating ?? 'N/A';    // ✅ rating = 0 → hiển thị 0
const rating2 = review?.rating || 'N/A';   // ❌ rating = 0 → hiển thị 'N/A'` }
        },
        { type: 'callout', value: { type: 'warn', icon: '⚠️', text: '**Dùng `??` thay `||` khi giá trị 0 hoặc empty string là hợp lệ!** Đây là lỗi logic phổ biến — rating 0 sao, quantity 0, empty string đều bị `||` coi là falsy.' } },
      ]
    },
    {
      id: 'es6-modules',
      title: 'ES Modules & Array Methods',
      content: [
        { type: 'text', value: 'ES Modules (`import`/`export`) là cách React tổ chức code. Array methods như `map`, `filter`, `reduce` dùng **cực nhiều** trong JSX để render lists — thay thế hoàn toàn `*ngFor` và Angular pipes.' },
        { type: 'heading', value: 'Import / Export' },
        {
          type: 'code', value: {
            code: `// ===== Named Export =====
// components/Button.tsx
export const Button = () => <button>Click</button>;
export const IconButton = () => <button>🔥</button>;

// Import — phải đúng tên
import { Button, IconButton } from './components/Button';

// Import với alias
import { Button as Btn } from './components/Button';

// ===== Default Export =====
// pages/HomePage.tsx
export default function HomePage() { return <div>Home</div>; }

// Import — đặt tên tùy ý
import HomePage from './pages/HomePage';
import MyHome from './pages/HomePage'; // cũng OK

// ===== Mixed =====
// lib/utils.ts
export default function formatDate(d: Date) { ... }
export const parseDate = (s: string) => { ... };

import formatDate, { parseDate } from './lib/utils';

// ===== Re-export (barrel file) =====
// components/index.ts
export { Button } from './Button';
export { Card } from './Card';
export { default as Modal } from './Modal';

// Import gọn
import { Button, Card, Modal } from './components';` }
        },
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Convention React:** Mỗi component 1 file, dùng default export. Hooks và utils dùng named export. Barrel files (`index.ts`) để gom re-export cho clean import paths.' } },
        { type: 'heading', value: 'Array Methods — Core của React rendering' },
        {
          type: 'code', value: {
            label: '⚛ React JSX', labelType: 'rx', code: `// .map() — render list (thay thế *ngFor)
const UserList = ({ users }: { users: User[] }) => (
  <ul>
    {users.map(user => (
      <li key={user.id}>
        {user.name} — {user.email}
      </li>
    ))}
  </ul>
);

// .filter() + .map() — lọc rồi render
const ActiveUsers = ({ users }: { users: User[] }) => (
  <ul>
    {users
      .filter(u => u.active)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(u => (
        <li key={u.id}>{u.name}</li>
      ))}
  </ul>
);` }
        },
        {
          type: 'code', value: {
            code: `// .reduce() — tính toán tổng hợp
const total = expenses.reduce((sum, e) => sum + e.amount, 0);

// .reduce() — group by category
const grouped = expenses.reduce((acc, e) => {
  const key = e.category;
  acc[key] = acc[key] || [];
  acc[key].push(e);
  return acc;
}, {} as Record<string, Expense[]>);

// .find() — tìm 1 phần tử
const admin = users.find(u => u.role === 'admin');

// .some() / .every() — kiểm tra điều kiện
const hasAdmin = users.some(u => u.role === 'admin');    // true nếu ít nhất 1
const allActive = users.every(u => u.active);             // true nếu tất cả

// .includes() — kiểm tra tồn tại
const validRoles = ['admin', 'editor', 'viewer'];
if (validRoles.includes(user.role)) { ... }

// .findIndex() — tìm vị trí
const idx = items.findIndex(i => i.id === targetId);

// .flat() / .flatMap() — làm phẳng array
const nested = [[1, 2], [3, 4]];
nested.flat(); // [1, 2, 3, 4]

const tags = posts.flatMap(p => p.tags); // gom tất cả tags` }
        },
        { type: 'callout', value: { type: 'warn', icon: '⚠️', text: '**Luôn có `key` prop khi `.map()`!** React dùng key để track phần tử nào thay đổi/thêm/xóa. Không có key = re-render toàn bộ list. Dùng **unique ID**, KHÔNG dùng array index (trừ khi list static và không bao giờ reorder).' } },
        { type: 'heading', value: 'Kết hợp Array Methods trong thực tế' },
        {
          type: 'code', value: {
            label: '⚛ Ví dụ thực tế', labelType: 'rx', code: `// Expense summary component
const ExpenseSummary = ({ expenses }: { expenses: Expense[] }) => {
  // Tính tổng theo category
  const categoryTotals = expenses
    .reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {} as Record<string, number>);

  // Sắp xếp theo tổng giảm dần
  const sorted = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a);

  return (
    <div>
      <h3>Total: {expenses.reduce((s, e) => s + e.amount, 0).toLocaleString()} VND</h3>
      {sorted.map(([category, total]) => (
        <div key={category}>
          {category}: {total.toLocaleString()} VND
        </div>
      ))}
    </div>
  );
};` }
        },
      ]
    },
    {
      id: 'es6-ternary-short',
      title: 'Ternary, Short-circuit & Conditional Rendering',
      content: [
        { type: 'text', value: 'React không có `*ngIf` hay `*ngSwitch`. Thay vào đó, dùng **JS expressions** trực tiếp trong JSX. Đây là 3 pattern chính cho conditional rendering.' },
        { type: 'heading', value: 'Ternary Operator (condition ? a : b)' },
        {
          type: 'code', value: {
            label: '⚛ React JSX', labelType: 'rx', code: `// Thay *ngIf / *ngIf else
const UserStatus = ({ user }: { user: User | null }) => (
  <div>
    {user 
      ? <span className="online">{user.name} is online</span>
      : <span className="offline">No user logged in</span>
    }
  </div>
);

// Nested ternary (cẩn thận readability)
const Badge = ({ role }: { role: string }) => (
  <span className={
    role === 'admin' ? 'badge-red' 
    : role === 'editor' ? 'badge-blue' 
    : 'badge-gray'
  }>
    {role}
  </span>
);` }
        },
        { type: 'heading', value: 'Short-circuit (&&) — Render hoặc không render' },
        {
          type: 'code', value: {
            code: `// Chỉ render khi điều kiện true
{isLoggedIn && <Dashboard />}
{error && <ErrorMessage message={error} />}
{items.length > 0 && <ItemList items={items} />}

// ⚠️ CẨN THẬN với số 0
{count && <span>{count} items</span>}
// Khi count = 0 → render "0" trên màn hình! (0 là falsy nhưng là valid JSX)

// ✅ Fix: so sánh explicit
{count > 0 && <span>{count} items</span>}` }
        },
        { type: 'callout', value: { type: 'danger', icon: '🚨', text: '**Bug phổ biến với &&:** `{count && <Component />}` khi count = 0 sẽ render số 0 trên UI vì React render falsy numbers. Luôn viết `{count > 0 && ...}` hoặc dùng ternary.' } },
        { type: 'heading', value: 'Pattern cho nhiều điều kiện' },
        {
          type: 'code', value: {
            code: `// Thay thế *ngSwitch — dùng object map hoặc early return
// Pattern 1: Object map
const statusIcons: Record<string, ReactNode> = {
  loading: <Spinner />,
  error: <ErrorIcon />,
  success: <CheckIcon />,
  idle: null,
};
return <div>{statusIcons[status]}</div>;

// Pattern 2: Early return trong component
const StatusDisplay = ({ status }: { status: Status }) => {
  if (status === 'loading') return <Spinner />;
  if (status === 'error') return <ErrorMessage />;
  if (status === 'idle') return null;
  return <SuccessMessage />;
};` }
        },
      ]
    },
    {
      id: 'es6-destructuring',
      title: 'Destructuring — Extract Data Cleanly',
      content: [
        {
          type: 'text',
          value: 'Destructuring giúp tách dữ liệu từ object/array một cách ngắn gọn và readable. React dùng destructuring ở khắp mọi nơi: props, hooks, API response, Zustand store, React Query data...'
        },

        {
          type: 'heading',
          value: 'Object Destructuring'
        },

        {
          type: 'code',
          value: {
            code: `const user = {
  id: 1,
  name: 'Tuan',
  role: 'admin',
  address: {
    city: 'Ha Noi'
  }
};

// Cách cũ
const nameOld = user.name;

// ES6 destructuring
const { name, role } = user;

console.log(name); // Tuan
console.log(role); // admin

// Rename variable
const { name: userName } = user;

console.log(userName);

// Nested destructuring
const {
  address: { city }
} = user;

console.log(city);`
          }
        },

        {
          type: 'heading',
          value: 'Array Destructuring'
        },

        {
          type: 'code',
          value: {
            code: `const colors = ['red', 'blue', 'green'];

const [first, second] = colors;

console.log(first); // red
console.log(second); // blue

// Skip item
const [, , third] = colors;

console.log(third); // green;

// Swap variable
let a = 1;
let b = 2;

[a, b] = [b, a];

console.log(a); // 2
console.log(b); // 1`
          }
        },

        {
          type: 'compare',
          value: {
            angular: `// Angular thường access trực tiếp
@Component({...})
export class UserComponent {
  user = {
    name: 'Tuan',
    role: 'admin'
  };

  ngOnInit() {
    console.log(this.user.name);
    console.log(this.user.role);
  }
}`,

            react: `// React thường destructure ngay
type Props = {
  user: {
    name: string;
    role: string;
  };
};

const UserCard = ({ user }: Props) => {
  const { name, role } = user;

  return (
    <div>
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
};`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'tip',
            icon: '💡',
            text: '**React Hooks dùng destructuring rất nhiều:** `const [count, setCount] = useState(0)` thực chất là array destructuring.'
          }
        },

        {
          type: 'heading',
          value: 'Default Values'
        },

        {
          type: 'code',
          value: {
            code: `const user = {
  name: 'Tuan'
};

// role chưa có -> dùng default
const {
  name,
  role = 'user'
} = user;

console.log(role); // user

// Function params
const createUser = ({
  name,
  age = 18
}) => {
  console.log(name, age);
};

createUser({ name: 'Tuan' });`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'warn',
            icon: '⚠️',
            text: '**Lỗi phổ biến:** Nếu destructure object bị `undefined` → app crash. Thường dùng optional chaining hoặc default object để tránh.'
          }
        },

        {
          type: 'code',
          value: {
            code: `// ❌ Crash nếu user undefined
const { name } = user;

// ✅ Safe
const { name } = user || {};

// ✅ Better
const name = user?.name;`
          }
        }
      ]
    },
    {
      id: 'es6-spread-rest',
      title: 'Spread & Rest Operator',
      content: [
        {
          type: 'text',
          value: 'Spread (`...`) và Rest (`...`) nhìn giống nhau nhưng mục đích khác nhau. Đây là syntax cực kỳ quan trọng trong React vì state phải immutable.'
        },

        {
          type: 'heading',
          value: 'Spread Operator'
        },

        {
          type: 'code',
          value: {
            code: `// Array copy
const arr = [1, 2, 3];

const newArr = [...arr, 4];

// Object copy
const user = {
  name: 'Tuan',
  age: 28
};

const updatedUser = {
  ...user,
  age: 29
};

// Merge object
const settings = {
  darkMode: true
};

const profile = {
  ...user,
  ...settings
};`
          }
        },

        {
          type: 'heading',
          value: 'React State Immutability'
        },

        {
          type: 'code',
          value: {
            code: `// ❌ SAI — mutate trực tiếp
items.push(newItem);
setItems(items);

// ✅ ĐÚNG — tạo array mới
setItems(prev => [...prev, newItem]);

// ❌ SAI
user.name = 'Tuan';
setUser(user);

// ✅ ĐÚNG
setUser(prev => ({
  ...prev,
  name: 'Tuan'
}));`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'danger',
            icon: '🚨',
            text: '**React detect changes bằng reference.** Nếu mutate object/array trực tiếp thì reference không đổi → React có thể không re-render.'
          }
        },

        {
          type: 'heading',
          value: 'Rest Parameters'
        },

        {
          type: 'code',
          value: {
            code: `// Rest parameters
const sum = (...numbers: number[]) => {
  return numbers.reduce((a, b) => a + b, 0);
};

console.log(sum(1, 2, 3, 4));

// Rest destructuring
const user = {
  id: 1,
  name: 'Tuan',
  role: 'admin'
};

const { role, ...rest } = user;

console.log(rest);

// {
//   id: 1,
//   name: 'Tuan'
// }`
          }
        },

        {
          type: 'compare',
          value: {
            angular: `// Angular thường mutate data
this.items.push(item);

// Nhưng với OnPush nên immutable
this.items = [...this.items, item];`,

            react: `// React gần như luôn immutable
setItems(prev => [...prev, item]);

setUser(prev => ({
  ...prev,
  name: 'Tuan'
}));`
          }
        }
      ]
    }, {
      id: 'es6-template-literal',
      title: 'Template Literals',
      content: [
        {
          type: 'text',
          value: 'Template literals giúp viết string dễ đọc hơn, hỗ trợ multi-line và interpolation. React JSX dùng template literals rất nhiều cho className, dynamic text và styles.'
        },

        {
          type: 'heading',
          value: 'Basic Usage'
        },

        {
          type: 'code',
          value: {
            code: `const name = 'Tuan';
const age = 28;

// Cách cũ
const oldMsg =
  'Hello ' + name + ', age ' + age;

// ES6 template literal
const message = \`Hello \${name}, age \${age}\`;

console.log(message);`
          }
        },

        {
          type: 'heading',
          value: 'Multi-line String'
        },

        {
          type: 'code',
          value: {
            code: `const html = \`
  <div>
    <h1>Hello</h1>
    <p>React Developer</p>
  </div>
\`;

console.log(html);`
          }
        },

        {
          type: 'heading',
          value: 'Dynamic className trong React'
        },

        {
          type: 'code',
          value: {
            code: `const isActive = true;

const className = \`
  btn
  \${isActive ? 'btn-active' : ''}
\`;

return (
  <button className={className}>
    Click
  </button>
);`
          }
        },

        {
          type: 'compare',
          value: {
            angular: `<!-- Angular -->
<div [class.active]="isActive">
  Hello
</div>`,

            react: `// React
<div className={\`
  card
  \${isActive ? 'active' : ''}
\`}>
  Hello
</div>`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'tip',
            icon: '💡',
            text: '**Tailwind + React dùng template literals rất nhiều** để toggle className conditionally.'
          }
        }
      ]
    },
    {
      id: 'es6-map-filter-reduce',
      title: 'Map, Filter & Reduce',
      content: [
        {
          type: 'text',
          value: 'Đây là bộ 3 quan trọng nhất trong React rendering. React UI render list gần như luôn dùng `map()`.'
        },

        {
          type: 'heading',
          value: 'map()'
        },

        {
          type: 'code',
          value: {
            code: `const users = [
  { id: 1, name: 'Tuan' },
  { id: 2, name: 'Anna' }
];

const names = users.map(user => user.name);

console.log(names);

// React render
return (
  <div>
    {users.map(user => (
      <UserCard
        key={user.id}
        user={user}
      />
    ))}
  </div>
);`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'warn',
            icon: '⚠️',
            text: '**React cần `key` unique** để optimize reconciliation và tránh bug render.'
          }
        },

        {
          type: 'heading',
          value: 'filter()'
        },

        {
          type: 'code',
          value: {
            code: `const products = [
  { id: 1, price: 100 },
  { id: 2, price: 500 }
];

const expensive = products.filter(
  item => item.price > 200
);

console.log(expensive);`
          }
        },

        {
          type: 'heading',
          value: 'reduce()'
        },

        {
          type: 'code',
          value: {
            code: `const cart = [
  { price: 100 },
  { price: 200 },
  { price: 300 }
];

const total = cart.reduce(
  (sum, item) => sum + item.price,
  0
);

console.log(total);`
          }
        },

        {
          type: 'compare',
          value: {
            angular: `<!-- Angular -->
<div *ngFor="let item of items">
  {{ item.name }}
</div>`,

            react: `// React
{items.map(item => (
  <div key={item.id}>
    {item.name}
  </div>
))}`
          }
        },

        {
          type: 'callout',
          value: {
            type: 'tip',
            icon: '💡',
            text: '**React rendering = array transformation.** `map()` là một trong những syntax quan trọng nhất khi học React.'
          }
        }
      ]
    }
  ]
};
