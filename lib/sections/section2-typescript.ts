import { Section } from '../types';

export const section2: Section = {
  id: 'typescript',
  tag: 'SECTION 02',
  title: 'TypeScript — Type Safety cho React',
  lessons: [
    {
      id: 'ts-basics',
      title: 'Primitive Types & Type Annotations',
      content: [
        { type: 'text', value: 'TypeScript trong React khác Angular: Angular **bắt buộc** TS và dùng decorators nặng nề (`@Component`, `@Injectable`). React dùng TS **nhẹ nhàng hơn** — chủ yếu để type props, state, và API responses.' },
        { type: 'heading', value: 'Các kiểu cơ bản' },
        { type: 'code', value: { code: `// Primitive types
let name: string = 'Tuan';
let age: number = 28;
let isActive: boolean = true;
let data: null = null;
let value: undefined = undefined;

// Array
let items: string[] = ['a', 'b', 'c'];
let numbers: Array<number> = [1, 2, 3]; // generic syntax

// Tuple — array có cố định kiểu từng vị trí
let pair: [string, number] = ['Tuan', 28];
// Đây chính là kiểu trả về của useState!
// const [count, setCount] = useState(0);
//        ↑number  ↑(n: number) => void

// Object
let user: { name: string; age: number } = { name: 'Tuan', age: 28 };

// Function
const add = (a: number, b: number): number => a + b;
const log = (msg: string): void => console.log(msg);

// Union — nhiều kiểu
let id: string | number = 'abc';
id = 123; // cũng OK

// Literal types
let direction: 'left' | 'right' | 'up' | 'down' = 'left';
let httpStatus: 200 | 404 | 500 = 200;` }},
        { type: 'heading', value: 'Type Inference — TS tự đoán kiểu' },
        { type: 'code', value: { code: `// TS tự infer, KHÔNG cần annotate mọi thứ
let name = 'Tuan';       // type: string (tự infer)
let count = 0;            // type: number
let items = ['a', 'b'];   // type: string[]

// TS infer return type
const double = (x: number) => x * 2; // return type: number (tự infer)

// ✅ Chỉ annotate khi cần thiết
const [user, setUser] = useState<User | null>(null);  // cần vì null không nói gì về User
const [items, setItems] = useState<string[]>([]);      // cần vì [] không nói gì về item type
const [count, setCount] = useState(0);                  // KHÔNG cần — TS biết là number

// ❌ Đừng annotate thừa
const name: string = 'Tuan'; // thừa — TS đã biết 'Tuan' là string` }},
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Nguyên tắc:** Chỉ annotate type khi TS không thể tự infer. Thường là: `useState` với giá trị khởi tạo `null` hoặc `[]`, function parameters, và API response types.' }},
      ]
    },
    {
      id: 'ts-type-interface',
      title: 'Types vs Interfaces',
      content: [
        { type: 'text', value: 'Hai cách định nghĩa custom types. Cả hai gần như tương đương nhưng có vài khác biệt quan trọng.' },
        { type: 'code', value: { code: `// ===== TYPE =====
// Linh hoạt hơn, dùng cho union, intersection, primitives

// Union type — CHỈ type làm được
type Status = 'idle' | 'loading' | 'success' | 'error';
type Theme = 'light' | 'dark';
type ID = string | number;

// Object type
type User = {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
};

// Intersection — kết hợp types
type Admin = User & { permissions: string[] };

// Function type
type ClickHandler = (event: React.MouseEvent) => void;
type FetchFn<T> = (url: string) => Promise<T>;

// Conditional type (advanced)
type IsString<T> = T extends string ? 'yes' : 'no';` }},
        { type: 'code', value: { code: `// ===== INTERFACE =====
// Dùng cho object shape, có thể extends và declaration merging

interface User {
  id: number;
  name: string;
  email: string;
}

// Extends — kế thừa
interface Admin extends User {
  permissions: string[];
  level: number;
}

// Multiple extends
interface SuperAdmin extends Admin {
  canDeleteUsers: boolean;
}

// Declaration merging — CHỈ interface làm được
// File 1:
interface Config { apiUrl: string; }
// File 2:
interface Config { timeout: number; }
// Kết quả: Config = { apiUrl: string; timeout: number; }

// Implements — dùng với class (ít dùng trong React)
class UserService implements IUserService {
  getUser(id: number): Promise<User> { ... }
}` }},
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Quy ước React community:** Dùng `type` cho props, union types, function types, và các kiểu nhỏ. Dùng `interface` khi cần extends hoặc cho các API contract lớn. Quan trọng nhất là **nhất quán** trong project.' }},
        { type: 'heading', value: 'Typing React Props — So sánh Angular vs React' },
        { type: 'compare', value: {
          angular: `// Angular: @Input() decorator
@Component({
  selector: 'app-card',
  template: \`
    <h3>{{title}}</h3>
    <p>Count: {{count}}</p>
    <button (click)="onAction()">Act</button>
    <ng-content></ng-content>
  \`
})
export class CardComponent {
  @Input() title: string = '';
  @Input() count?: number;
  @Input() onAction!: () => void;
  // ng-content = children
}

// Sử dụng
<app-card 
  [title]="myTitle"
  [count]="5"
  (onAction)="handleAction()">
  <p>Child content</p>
</app-card>`,
          react: `// React: Type trực tiếp trên props
type CardProps = {
  title: string;
  count?: number; // optional, mặc định undefined
  onAction: () => void;
  children: React.ReactNode; // = ng-content
};

const Card = ({ 
  title, 
  count = 0,      // default value
  onAction, 
  children 
}: CardProps) => {
  return (
    <div>
      <h3>{title}</h3>
      <p>Count: {count}</p>
      <button onClick={onAction}>Act</button>
      {children}
    </div>
  );
};

// Sử dụng
<Card title={myTitle} count={5} onAction={handleAction}>
  <p>Child content</p>
</Card>`
        }},
        { type: 'heading', value: 'Các React Types hay dùng' },
        { type: 'code', value: { code: `// Children types
type Props = {
  children: React.ReactNode;     // bất kỳ gì render được (string, number, JSX, null)
  children: React.ReactElement;  // chỉ JSX element
  children: string;               // chỉ text
  render: () => React.ReactNode; // render prop pattern
};

// Style types
type Props = {
  style?: React.CSSProperties;
  className?: string;
};

// HTML element types — kế thừa native attributes
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant: 'primary' | 'secondary';
};
// Tự động có onClick, disabled, type, etc.

// Component props type — lấy props type từ component
type MyButtonProps = React.ComponentProps<typeof Button>;` }},
      ]
    },
    {
      id: 'ts-generics',
      title: 'Generics & Utility Types',
      content: [
        { type: 'text', value: 'Generics cho phép tạo component/hook/function có thể làm việc với **nhiều kiểu dữ liệu** mà vẫn giữ type safety. Giống Angular generics trong services (`HttpClient.get<User>()`).' },
        { type: 'heading', value: 'Generic Functions' },
        { type: 'code', value: { code: `// Generic function — T là placeholder cho type
function identity<T>(value: T): T {
  return value;
}
identity<string>('hello'); // T = string
identity(42);              // T inferred = number

// Multiple generics
function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
pair('name', 42); // [string, number]

// Constrained generic — giới hạn T phải có property nào đó
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}
getLength('hello');   // OK — string có length
getLength([1, 2, 3]); // OK — array có length
// getLength(42);     // ❌ number không có length

// Generic với keyof
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { name: 'Tuan', age: 28 };
getProperty(user, 'name'); // type: string
getProperty(user, 'age');  // type: number
// getProperty(user, 'email'); // ❌ 'email' not in keyof User` }},
        { type: 'heading', value: 'Generic React Components' },
        { type: 'code', value: { label: '⚛ React Generic Component', labelType: 'rx', code: `// Generic List component — làm việc với bất kỳ type nào
type ListProps<T> = {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
  emptyMessage?: string;
};

function List<T>({ items, renderItem, keyExtractor, emptyMessage }: ListProps<T>) {
  if (items.length === 0) return <p>{emptyMessage ?? 'No items'}</p>;
  return (
    <ul>
      {items.map(item => (
        <li key={keyExtractor(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// Sử dụng — TS tự infer T
<List
  items={users}
  renderItem={user => <span>{user.name} ({user.email})</span>}
  keyExtractor={user => user.id.toString()}
/>

<List
  items={['Apple', 'Banana']}
  renderItem={fruit => <span>🍎 {fruit}</span>}
  keyExtractor={(_, i) => i.toString()}
/>` }},
        { type: 'heading', value: 'Generic Custom Hooks' },
        { type: 'code', value: { code: `// Generic fetch hook
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await fetch(url);
        const json: T = await res.json();
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [url]);

  return { data, loading, error };
}

// Sử dụng — type safe!
const { data: users } = useFetch<User[]>('/api/users');
// users type: User[] | null
users?.map(u => u.name); // ✅ TS biết u là User` }},
        { type: 'heading', value: 'Utility Types hay dùng' },
        { type: 'code', value: { code: `interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

// Partial<T> — tất cả fields thành optional
type UpdateUser = Partial<User>;
// { id?: number; name?: string; email?: string; ... }
// Dùng khi: update form chỉ gửi fields thay đổi

// Required<T> — tất cả fields thành required
type StrictUser = Required<User>;

// Pick<T, K> — chọn 1 số fields
type UserPreview = Pick<User, 'id' | 'name'>;
// { id: number; name: string }

// Omit<T, K> — bỏ 1 số fields
type CreateUser = Omit<User, 'id' | 'createdAt'>;
// { name: string; email: string; role: 'admin' | 'user' }
// Dùng khi: tạo mới không cần id (server tự generate)

// Record<K, V> — object map
type UserMap = Record<string, User>;         // { [key: string]: User }
type StatusMap = Record<Status, string>;     // map từ status → message

// Readonly<T> — không cho sửa
type ReadonlyUser = Readonly<User>;
// const u: ReadonlyUser = {...};
// u.name = 'x'; // ❌ Error

// ReturnType<T> — lấy return type của function
type FetchResult = ReturnType<typeof fetchUsers>;

// Parameters<T> — lấy parameter types
type FetchParams = Parameters<typeof fetchUsers>;

// Exclude / Extract — lọc union types
type NonAdmin = Exclude<User['role'], 'admin'>; // 'user'
type AdminOnly = Extract<User['role'], 'admin'>; // 'admin'` }},
        { type: 'heading', value: 'Typing Event Handlers & Hooks' },
        { type: 'code', value: { code: `// ===== Event Handlers =====
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setName(e.target.value);
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};

const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  console.log(e.clientX, e.clientY);
};

const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === 'Enter') submit();
};

// ===== useState =====
const [user, setUser] = useState<User | null>(null);  // nullable
const [items, setItems] = useState<string[]>([]);       // empty array
const [status, setStatus] = useState<Status>('idle');   // union type
const [count, setCount] = useState(0);                   // inferred number

// ===== useRef =====
const inputRef = useRef<HTMLInputElement>(null);
const divRef = useRef<HTMLDivElement>(null);
const intervalRef = useRef<number | null>(null); // mutable ref

// ===== useContext =====
const ThemeContext = createContext<Theme>('light');
const UserContext = createContext<User | null>(null);` }},
        { type: 'callout', value: { type: 'tip', icon: '💡', text: '**Mẹo nhớ nhanh Utility Types:** `Partial` = form update. `Omit` = form create (bỏ id). `Pick` = preview/card (chỉ vài fields). `Record` = dictionary/map. Đây là 4 cái dùng nhiều nhất trong React daily work.' }},
      ]
    },
  ]
};
