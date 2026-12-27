# Roadmap Web Developer (React) 2026 cho Flutter Developer

> Cập nhật: 26/12/2026.
> Mục tiêu: đủ năng lực thiết kế, đánh giá, triển khai và vận hành một ứng dụng web thực tế. AI viết phần lớn code; bạn chịu trách nhiệm về quyết định và chất lượng.

## 1. Cách dùng roadmap

**Đã lược bỏ:** biến, vòng lặp, hàm, OOP, thuật toán nhập môn, Git cơ bản, học thuộc cú pháp.

**Vẫn giữ lại:** những chỗ JavaScript, trình duyệt và React hoạt động khác Dart/Flutter. Đây là nơi AI hay viết code trông đúng nhưng chạy sai, và bạn phải là người phát hiện.

**Mức ưu tiên**

| Ký hiệu | Ý nghĩa |
|---|---|
| 🔴 | Bắt buộc, thiếu là khó đi làm |
| 🟡 | Nên có, tạo khác biệt ở mức middle/senior |
| 🟢 | Chuyên sâu, học khi dự án hoặc công việc cần |

**Quy trình cho mỗi mục**

1. Hiểu vấn đề và cơ chế, so sánh với Flutter.
2. Tự quyết định hướng làm và ghi lại lý do.
3. Để AI viết code theo hướng đó.
4. Review: tìm lỗi, chạy thử, phá thử, viết test.
5. Tự giải thích lại không nhìn tài liệu. Giải thích được mới đánh dấu `[x]`.

Mỗi giai đoạn kết thúc bằng **Điều kiện qua bài**. Hãy đi tiếp khi đạt điều kiện, không theo số ngày.

## 2. Tổng quan

| GĐ | Chủ đề | Kết quả |
|---|---|---|
| 0 | Môi trường và quy trình làm việc với AI | Repo chuẩn, có CI và URL chạy thật |
| 1 | Nền tảng web: trình duyệt, HTTP, HTML/CSS, JS/TS | Debug được bằng DevTools |
| 2 | React cốt lõi | Review được code React |
| 3 | Hệ sinh thái SPA | Ứng dụng SPA hoàn chỉnh |
| 4 | Testing, accessibility, chất lượng code | Bộ test đáng tin cậy |
| 5 | Next.js, SSR, Server Components | Chọn đúng cách render |
| 6 | Backend, database, xác thực | Ứng dụng full-stack |
| 7 | Bảo mật | Tự audit được ứng dụng |
| 8 | Hiệu năng | Đạt Core Web Vitals |
| 9 | DevOps, CI/CD, triển khai | Release và rollback an toàn |
| 10 | Giám sát và vận hành | Phát hiện và xử lý sự cố |
| 11 | Kiến trúc và system design | Bảo vệ được quyết định kỹ thuật |
| 12 | Tích hợp AI vào sản phẩm | Tính năng AI chạy production |
| 13 | SEO, đa ngôn ngữ, analytics, pháp lý | Sản phẩm sẵn sàng ra mắt |
| 14 | Portfolio và phỏng vấn | Sẵn sàng ứng tuyển |

Bốn việc **làm xuyên suốt** từ sớm, không đợi đến giai đoạn riêng: bảo mật, test, accessibility và deploy. Giai đoạn riêng chỉ để đào sâu.

**Đường ngắn nhất để ứng tuyển:** các mục 🔴 của GĐ 0 → 7, thêm phần 🔴 của GĐ 8, 9 và 14. Phần còn lại học song song khi đi làm.

## 3. Dự án xuyên suốt: TeamBoard

Một SaaS quản lý công việc nhóm, giống Trello/Linear thu nhỏ. Mỗi giai đoạn bổ sung một lớp mới lên cùng dự án.

- **Lõi:** workspace, thành viên, board, task, bình luận, tìm kiếm, lọc.
- **Buộc phải học:** phân quyền theo workspace, kéo thả, optimistic update, realtime, upload file, email, thanh toán (sandbox), trợ lý AI.

Có thể đổi sang ý tưởng khác, miễn là có nhiều người dùng, phân quyền và dữ liệu thay đổi liên tục.

## 4. Từ Flutter sang Web

| Flutter | Web/React | Điểm dễ nhầm |
|---|---|---|
| Widget | Component | Component là hàm, chạy lại toàn bộ thân hàm mỗi lần render |
| `setState` | `useState` | State là snapshot của lần render, không đổi ngay sau khi set |
| `initState` / `dispose` | `useEffect` + cleanup | Effect dùng để đồng bộ với hệ thống bên ngoài, không phải lifecycle |
| `Key` | `key` | Dùng index làm key gây lỗi state khi danh sách đổi thứ tự |
| `InheritedWidget` | Context | Đổi value thì mọi nơi đọc context đều render lại |
| Riverpod/Bloc | TanStack Query + Zustand/Redux Toolkit | Web tách rõ server state và client state |
| `const` widget, `RepaintBoundary` | React Compiler, `memo` | Compiler tự ghi nhớ phần lớn, nhưng code phải thuần khiết |
| GoRouter | React Router, TanStack Router, Next App Router | URL là một phần của state: chia sẻ, reload, back đều phải đúng |
| Row/Column/Flexible | Flexbox, Grid | CSS có cascade, kế thừa và độ ưu tiên; không theo mô hình constraints của Flutter |
| `flutter_secure_storage` | Cookie `HttpOnly` | JS đọc được thì XSS cũng đọc được; không để token nhạy cảm trong `localStorage` |
| Kiểu dữ liệu sound, có lúc runtime | TypeScript bị xoá khi build | Dữ liệu từ API phải được kiểm tra bằng Zod hoặc tương đương |
| Isolate | Web Worker | Tác vụ nặng trên main thread làm đơ giao diện |
| `--dart-define`, flavor | Biến môi trường | Biến đưa vào bundle phía client là công khai |
| Phát hành qua store | Deploy trực tiếp | Release nhanh và rollback nhanh, nhưng người dùng có thể đang mở phiên bản cũ |

---

## GĐ 0. Môi trường và quy trình làm việc với AI

- [ ] 🔴 Node.js bản LTS, trình quản lý version (fnm/nvm), pnpm, ý nghĩa của lockfile và semver
- [ ] 🔴 VS Code, React DevTools, Chrome DevTools
- [ ] 🔴 Tạo project Vite + React + TypeScript strict, hiểu từng file cấu hình
- [ ] 🔴 Lint, format, type-check chạy bằng một lệnh
- [ ] 🔴 Quy trình Git nhóm: nhánh ngắn, pull request nhỏ, conventional commits, bảo vệ `main`
- [ ] 🔴 GitHub Actions tối thiểu: cài đặt → lint → type-check → build
- [ ] 🔴 Deploy bản đầu tiên lên Vercel/Netlify/Cloudflare, có preview cho mỗi pull request
- [ ] 🔴 Làm việc với AI: viết yêu cầu có tiêu chí nghiệm thu, chia nhỏ việc, bắt AI đọc tài liệu đúng phiên bản
- [ ] 🔴 File hướng dẫn cho agent (`CLAUDE.md`/`AGENTS.md`): quy ước, lệnh kiểm tra, điều cấm
- [ ] 🔴 Ranh giới an toàn: không đưa secret cho AI, đọc lệnh trước khi chạy, kiểm tra package AI gợi ý có thật và đáng tin
- [ ] 🟡 MCP, skill, hook; review code bằng AI và biết giới hạn của nó

**Thực hành:** khởi tạo TeamBoard, có CI xanh và URL công khai.

**Điều kiện qua bài:** một thay đổi đi từ nhánh → pull request → preview → production mà không cần thao tác tay ngoài review.

## GĐ 1. Nền tảng web

### 1.1 Trình duyệt và mạng
- [ ] 🔴 Từ khi gõ URL đến khi hiện trang: DNS, TCP/QUIC, TLS, HTTP, HTML, CSSOM, layout, paint, composite
- [ ] 🔴 HTTP: method, status code, header, idempotency, HTTP/2 và HTTP/3
- [ ] 🔴 Cache: `Cache-Control`, `ETag`, `stale-while-revalidate`, CDN cache khác browser cache ra sao
- [ ] 🔴 Origin, site, same-origin policy, CORS và preflight. CORS **không** thay thế được phân quyền
- [ ] 🔴 Cookie (`HttpOnly`, `Secure`, `SameSite`), localStorage, sessionStorage, IndexedDB
- [ ] 🔴 DevTools: Elements, Network, Performance, Application, Sources, Memory
- [ ] 🟡 History API, Service Worker, Web Worker, Intersection/ResizeObserver

### 1.2 HTML và CSS
- [ ] 🔴 HTML ngữ nghĩa, form gốc, `label`, `button` khác `a`, `dialog`, popover
- [ ] 🔴 Box model, cascade, specificity, kế thừa, `@layer`, stacking context
- [ ] 🔴 Flexbox, Grid, position, overflow, đơn vị `rem`, `%`, `dvh`, `clamp()`
- [ ] 🔴 Responsive mobile-first, media query, container query
- [ ] 🔴 CSS variables, design token, dark mode
- [ ] 🟡 `:has()`, nesting, logical properties, `prefers-reduced-motion`
- [ ] 🟡 Đọc Baseline để biết tính năng nào dùng được trên các trình duyệt cần hỗ trợ

### 1.3 JavaScript và TypeScript: phần khác Dart
- [ ] 🔴 Event loop: microtask và macrotask, vì sao main thread bị chặn
- [ ] 🔴 Closure và stale closure, `this`, so sánh tham chiếu, cập nhật bất biến
- [ ] 🔴 `undefined` và `null`, truthy/falsy, `==` và `===`, `??` và `||`
- [ ] 🔴 Promise, xử lý lỗi async, `AbortController`, race condition
- [ ] 🔴 ES Modules, CommonJS, tree-shaking
- [ ] 🔴 TypeScript: structural typing, union phân biệt, narrowing, generics, utility types, `unknown` thay cho `any`, `satisfies`
- [ ] 🔴 Kiểm tra dữ liệu runtime tại ranh giới hệ thống (API, form, URL, env)
- [ ] 🟡 Conditional/mapped types ở mức đọc hiểu; rò rỉ bộ nhớ trong SPA

**Thực hành:** dựng layout TeamBoard bằng HTML/CSS thuần, sau đó cố ý tạo và sửa lỗi CORS, cache cũ, race condition khi tìm kiếm.

**Điều kiện qua bài:** dùng DevTools chỉ ra nguyên nhân của một lỗi mạng, một lỗi layout và một lỗi async mà không cần AI đoán hộ.

## GĐ 2. React cốt lõi

- [ ] 🔴 Mô hình render → commit, reconciliation, danh tính component theo vị trí và `key`
- [ ] 🔴 Component thuần khiết, props, composition, controlled và uncontrolled
- [ ] 🔴 State: snapshot, batching, functional update, đưa state lên cha, đặt state đúng chỗ
- [ ] 🔴 Không lưu state có thể tính ra được; `useReducer` cho luồng phức tạp
- [ ] 🔴 `useEffect`: khi nào **không cần**, dependency, cleanup, Strict Mode chạy hai lần khi phát triển
- [ ] 🔴 `useRef`, custom hook, Context và chi phí của nó, Rules of React
- [ ] 🔴 Suspense, Error Boundary, `lazy`
- [ ] 🔴 React Compiler: nó tối ưu gì, code nào khiến nó bỏ qua, khi nào vẫn cần `memo`/`useMemo`
- [ ] 🔴 Actions: `useActionState`, `useOptimistic`, `useFormStatus`, `use`
- [ ] 🟡 `useTransition`, `useDeferredValue`, `useEffectEvent`, `<Activity>`
- [ ] 🟡 `<ViewTransition>` và Fragment Refs (ổn định từ React 19.3)
- [ ] 🟡 Portal, compound component, headless component

**Lỗi AI hay mắc, cần bắt được khi review:** fetch trong `useEffect` không huỷ; chép props vào state; tắt cảnh báo dependency; key bằng index; `useMemo` khắp nơi; component quá lớn; trộn API của phiên bản React cũ.

**Thực hành:** board kéo thả chạy với dữ liệu cục bộ, dùng React Profiler để giải thích từng lần render.

**Điều kiện qua bài:** nhận một component do AI viết có lỗi ẩn, tìm và giải thích được nguyên nhân gốc.

## GĐ 3. Hệ sinh thái SPA

- [ ] 🔴 Phân loại state: server, URL, form, UI cục bộ, toàn cục. Mỗi loại dùng công cụ riêng
- [ ] 🔴 TanStack Query: query key, stale time, invalidation, retry, phân trang, infinite scroll, optimistic update và rollback
- [ ] 🔴 Routing (React Router hoặc TanStack Router): nested layout, loader, route cần đăng nhập, filter trên URL
- [ ] 🔴 Form: React Hook Form + Zod, lỗi từ server, chống gửi trùng, form nhiều bước
- [ ] 🔴 Zustand; đọc hiểu Redux Toolkit vì nhiều dự án đang dùng
- [ ] 🔴 Tailwind CSS, shadcn/ui, thư viện headless
- [ ] 🔴 Đủ trạng thái giao diện: loading, rỗng, lỗi, một phần, mất mạng, không có quyền
- [ ] 🔴 Lớp API: client có type, chuẩn hoá lỗi, làm mới phiên, sinh code từ OpenAPI
- [ ] 🟡 Kéo thả, bảng dữ liệu lớn, virtualization, biểu đồ, rich text
- [ ] 🟡 Realtime: polling, SSE, WebSocket, kết nối lại, đồng bộ với cache
- [ ] 🟡 Storybook và design system; chuyển từ Figma sang code
- [ ] 🟢 PWA, offline-first, local-first

**Thực hành:** TeamBoard thành SPA hoàn chỉnh với API giả lập bằng MSW.

**Điều kiện qua bài:** reload, back/forward, chia sẻ link, mạng chậm và API lỗi đều hoạt động hợp lý.

## GĐ 4. Testing, accessibility, chất lượng

- [ ] 🔴 Chiến lược test: cái gì test ở đâu, cái gì không cần test
- [ ] 🔴 Vitest cho logic; React Testing Library kiểm tra hành vi người dùng, không kiểm tra chi tiết cài đặt
- [ ] 🔴 MSW để giả lập mạng; Playwright cho luồng quan trọng
- [ ] 🔴 Xử lý flaky test: locator theo role, dữ liệu độc lập, không dùng sleep, trace viewer
- [ ] 🔴 Test do AI viết: phải thấy test **fail khi code sai**, tránh test chỉ lặp lại cài đặt
- [ ] 🔴 WCAG 2.2 mức AA: bàn phím, focus, tương phản, tên và nhãn, thông báo lỗi
- [ ] 🔴 Kiểm tra bằng axe **và** thử tay với VoiceOver, vì công cụ tự động chỉ bắt được một phần
- [ ] 🔴 ESLint hoặc Biome, luật React Hooks, kiểm tra trước commit
- [ ] 🟡 ARIA pattern cho dialog, combobox, menu; visual regression test
- [ ] 🟡 Contract test, component test trên trình duyệt thật, mutation testing

**Thực hành:** test các luồng đăng nhập, tạo task, kéo task, mất quyền; dùng toàn bộ ứng dụng chỉ bằng bàn phím.

**Điều kiện qua bài:** cố ý làm hỏng năm hành vi quan trọng và bộ test phát hiện được cả năm.

## GĐ 5. Next.js và kiến trúc render

- [ ] 🔴 CSR, SSR, SSG, ISR, streaming, partial prerendering: chọn theo nhu cầu từng trang
- [ ] 🔴 Hydration và nguyên nhân hydration mismatch
- [ ] 🔴 App Router: layout, loading, error, not-found, route handler, metadata
- [ ] 🔴 Server Component và Client Component: ranh giới, dữ liệu được serialize, giữ phần client nhỏ
- [ ] 🔴 Lấy dữ liệu trên server, tránh waterfall, streaming với Suspense
- [ ] 🔴 Server Function/Action là **endpoint công khai**: luôn xác thực, phân quyền và validate bên trong
- [ ] 🔴 Cache Components: `use cache`, `cacheLife`, `cacheTag`, `updateTag`; không để lẫn dữ liệu riêng giữa người dùng
- [ ] 🔴 `proxy.ts` (tên mới của middleware): dùng cho chuyển hướng, không dùng làm lớp phân quyền duy nhất
- [ ] 🔴 Khi nào **không** cần Next.js: dashboard nội bộ thường chỉ cần Vite SPA
- [ ] 🟡 Node runtime và Edge runtime; tối ưu ảnh, font, script
- [ ] 🟡 Đọc hiểu mô hình cache cũ và Pages Router để bảo trì dự án có sẵn
- [ ] 🟢 TanStack Start, React Router framework mode, Astro

**Thực hành:** chuyển TeamBoard sang Next.js, trang giới thiệu tĩnh và khu vực ứng dụng động.

**Điều kiện qua bài:** với mỗi route, nói được render ở đâu, cache ở đâu, khi nào dữ liệu mới xuất hiện.

## GĐ 6. Backend, database, xác thực

- [ ] 🔴 Thiết kế REST API: tài nguyên, phân trang cursor, mã lỗi thống nhất, versioning, idempotency key
- [ ] 🔴 PostgreSQL: quan hệ, ràng buộc, index, transaction, N+1, đọc `EXPLAIN`
- [ ] 🔴 ORM (Drizzle hoặc Prisma), migration an toàn, connection pooling với serverless
- [ ] 🔴 Xác thực: session cookie và JWT, OAuth 2.0/OIDC + PKCE, xoay vòng phiên, đăng xuất, đặt lại mật khẩu
- [ ] 🔴 Dùng thư viện hoặc dịch vụ auth đã kiểm chứng, không tự viết mật mã
- [ ] 🔴 Phân quyền RBAC và theo tài nguyên, tách tenant, kiểm tra ở lớp truy cập dữ liệu
- [ ] 🟡 Passkey/WebAuthn, MFA, SSO doanh nghiệp
- [ ] 🟡 Upload qua presigned URL, email, background job, hàng đợi, cron, webhook có xác minh chữ ký
- [ ] 🟡 Redis: cache, rate limit; tRPC, GraphQL ở mức hiểu và biết khi nào dùng
- [ ] 🟡 Thanh toán: webhook là nguồn sự thật, không tin redirect của trình duyệt
- [ ] 🟢 NestJS/Hono, full-text search, vector search, microservice

**Thực hành:** TeamBoard dùng PostgreSQL, đăng nhập thật, nhiều workspace, upload file, một webhook.

**Điều kiện qua bài:** người dùng A không thể đọc hay sửa dữ liệu workspace B dù gọi API trực tiếp, và có test chứng minh.

## GĐ 7. Bảo mật

### 7.1 OWASP Top 10:2025, áp dụng vào TeamBoard
- [ ] 🔴 A01 Broken Access Control: IDOR, thiếu kiểm tra quyền, SSRF
- [ ] 🔴 A02 Security Misconfiguration: header, CORS, chế độ debug, bucket công khai
- [ ] 🔴 A03 Software Supply Chain Failures: package và hệ thống build bị chiếm quyền
- [ ] 🔴 A04 Cryptographic Failures: TLS, hash mật khẩu, quản lý khoá
- [ ] 🔴 A05 Injection: XSS, SQL injection
- [ ] 🔴 A06 Insecure Design: threat modeling, giới hạn lạm dụng nghiệp vụ
- [ ] 🔴 A07 Authentication Failures: brute force, session fixation
- [ ] 🔴 A08 Software or Data Integrity Failures: webhook, artifact không xác minh
- [ ] 🔴 A09 Security Logging and Alerting Failures
- [ ] 🔴 A10 Mishandling of Exceptional Conditions: lỗi làm lộ dữ liệu hoặc "fail open"

### 7.2 Đặc thù frontend và React
- [ ] 🔴 XSS trong React: `dangerouslySetInnerHTML`, URL `javascript:`, Markdown/HTML từ người dùng, sanitize
- [ ] 🔴 CSRF, clickjacking, open redirect
- [ ] 🔴 CSP có nonce/hash, HSTS, `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`
- [ ] 🔴 Secret lọt vào bundle, source map, log hoặc props của Client Component
- [ ] 🔴 Theo dõi và vá nhanh React/Next.js. Lỗ hổng React2Shell (CVE-2025-55182) cho phép chạy mã từ xa không cần đăng nhập qua Server Components
- [ ] 🟡 Trusted Types, SRI, rate limiting, chống bot, WAF

### 7.3 Chuỗi cung ứng
- [ ] 🔴 Lockfile cố định, chặn install script, trì hoãn cài phiên bản vừa phát hành, hạn chế dependency
- [ ] 🔴 Dependabot/Renovate, quét secret, quét lỗ hổng trong CI
- [ ] 🔴 GitHub Actions: quyền tối thiểu, ghim action theo commit SHA, OIDC thay cho khoá dài hạn
- [ ] 🟡 SBOM, provenance; hiểu rằng provenance hợp lệ không đảm bảo package an toàn

**Thực hành:** viết threat model, tự tấn công bản staging của TeamBoard, sửa và thêm test chống tái diễn. Luyện thêm ở PortSwigger Web Security Academy.

**Điều kiện qua bài:** có báo cáo audit gồm rủi ro, cách tái hiện, mức độ, cách sửa và bằng chứng đã sửa.

## GĐ 8. Hiệu năng

- [ ] 🔴 Core Web Vitals, tính ở phân vị 75 của người dùng thật: LCP ≤ 2,5 giây, INP ≤ 200 ms, CLS ≤ 0,1
- [ ] 🔴 Phân biệt dữ liệu lab (Lighthouse) và dữ liệu thực tế (RUM)
- [ ] 🔴 Đo trước rồi mới tối ưu: Performance panel, React Profiler, phân tích bundle
- [ ] 🔴 Code splitting, tree-shaking, giảm JavaScript, script bên thứ ba
- [ ] 🔴 Ảnh (AVIF/WebP, kích thước, ưu tiên ảnh LCP), font, preload
- [ ] 🔴 Loại bỏ waterfall, cache đúng tầng, prefetch
- [ ] 🟡 Chia nhỏ long task, Web Worker, virtualization, tìm rò rỉ bộ nhớ
- [ ] 🟡 Performance budget trong CI; TTFB, vị trí server và database

**Điều kiện qua bài:** có báo cáo trước/sau cho ba điểm nghẽn, đo trên thiết bị tầm trung và mạng chậm.

## GĐ 9. DevOps, CI/CD, triển khai

### 9.1 Hạ tầng
- [ ] 🔴 Linux, SSH, process, port, log, biến môi trường
- [ ] 🔴 DNS (A, AAAA, CNAME, TXT), domain, chứng chỉ TLS, CDN
- [ ] 🔴 Docker: multi-stage build, image nhỏ, user không phải root, health check, Compose
- [ ] 🔴 Các mô hình triển khai: static + CDN, serverless, edge, container, VPS; đánh đổi chi phí và mức phụ thuộc
- [ ] 🔴 Triển khai Next.js cả trên nền tảng quản lý sẵn **và** tự host sau reverse proxy
- [ ] 🟡 AWS cơ bản: IAM, S3, CloudFront, ECS/Lambda, RDS, Secrets Manager
- [ ] 🟡 Infrastructure as Code (Terraform/OpenTofu), kiểm soát chi phí cloud
- [ ] 🟢 Kubernetes ở mức đọc hiểu

### 9.2 CI/CD
- [ ] 🔴 Pipeline: cài đặt → lint → type-check → test → build → quét bảo mật → deploy → smoke test
- [ ] 🔴 Môi trường development, preview, staging, production; quản lý secret theo môi trường
- [ ] 🔴 Build một lần rồi đưa cùng artifact qua các môi trường. Lưu ý biến public được nhúng lúc build
- [ ] 🔴 Rollback, và migration tương thích ngược theo mô hình expand → migrate → contract
- [ ] 🔴 Cache và chạy song song để CI nhanh; bắt buộc check xanh trước khi merge
- [ ] 🟡 Feature flag, canary, blue-green
- [ ] 🟡 Lệch phiên bản: người dùng còn mở tab cũ sau khi deploy
- [ ] 🟡 Semantic versioning, changelog, tự động release

**Thực hành:** triển khai TeamBoard theo hai cách: nền tảng quản lý sẵn và Docker trên VPS có HTTPS.

**Điều kiện qua bài:** deploy một bản lỗi có chủ đích, phát hiện và rollback theo tài liệu đã viết, không mất dữ liệu.

## GĐ 10. Giám sát và vận hành

- [ ] 🔴 Theo dõi lỗi (Sentry hoặc tương đương), source map tải lên riêng tư, gắn phiên bản release
- [ ] 🔴 Log có cấu trúc, request ID, không ghi dữ liệu cá nhân hoặc token
- [ ] 🔴 Uptime check, cảnh báo có người xử lý và ít nhiễu
- [ ] 🔴 Sao lưu database và **thử khôi phục thật**
- [ ] 🟡 Metrics, traces, OpenTelemetry, theo dõi Web Vitals của người dùng thật
- [ ] 🟡 SLI/SLO, error budget, runbook, postmortem không đổ lỗi

**Điều kiện qua bài:** nhờ AI cài một lỗi ngẫu nhiên vào staging; tìm được nguyên nhân chỉ từ dữ liệu giám sát.

## GĐ 11. Kiến trúc và system design

- [ ] 🔴 Tổ chức theo tính năng, ranh giới module, hướng phụ thuộc, tránh trừu tượng hoá sớm
- [ ] 🔴 Architecture Decision Record: bối cảnh, lựa chọn, đánh đổi, hệ quả
- [ ] 🔴 Frontend system design: yêu cầu → kiến trúc → mô hình dữ liệu → API → tối ưu, lỗi, bảo mật, accessibility
- [ ] 🔴 Luyện đề: news feed, autocomplete, chat, trình soạn thảo cộng tác, dashboard, upload file lớn, design system
- [ ] 🟡 Monorepo (pnpm workspace, Turborepo), chia sẻ package
- [ ] 🟡 BFF, API gateway, event-driven, tính nhất quán, chiến lược cache nhiều tầng
- [ ] 🟡 Nâng cấp phiên bản lớn, xử lý legacy, refactor từng phần
- [ ] 🟢 Micro-frontend: hiểu chi phí trước khi chọn; CRDT; WebAssembly

**Điều kiện qua bài:** trình bày kiến trúc TeamBoard và bảo vệ được ba quyết định trước phản biện.

## GĐ 12. Tích hợp AI vào sản phẩm

Khác với GĐ 0: ở đây là **xây tính năng AI cho người dùng**.

- [ ] 🔴 Gọi LLM qua server, giữ khoá an toàn, giới hạn tần suất và ngân sách theo người dùng
- [ ] 🔴 Giao diện streaming: hiển thị dần, dừng, thử lại, mất kết nối, accessibility
- [ ] 🔴 Output có cấu trúc và validate; coi output của model là dữ liệu không tin cậy
- [ ] 🔴 Prompt injection, lộ dữ liệu, quyền của tool; hành động quan trọng cần người dùng xác nhận
- [ ] 🟡 Tool calling, agent, MCP, RAG với embedding và phân quyền tài liệu
- [ ] 🟡 Đánh giá chất lượng (evals), theo dõi chi phí, độ trễ, phương án dự phòng
- [ ] 🟢 Model chạy trong trình duyệt, giao diện do AI sinh

**Thực hành:** trợ lý tóm tắt board và đề xuất task, chỉ thấy dữ liệu người dùng được phép xem.

**Điều kiện qua bài:** có bộ eval nhỏ, trần chi phí và test cho trường hợp prompt injection.

## GĐ 13. Sẵn sàng ra mắt sản phẩm

- [ ] 🔴 SEO kỹ thuật: metadata, canonical, sitemap, robots, dữ liệu có cấu trúc, Open Graph
- [ ] 🔴 Ngày giờ, múi giờ, tiền tệ, `Intl`
- [ ] 🟡 Đa ngôn ngữ: route theo locale, số nhiều, `hreflang`
- [ ] 🟡 Analytics: kế hoạch sự kiện, funnel, A/B test
- [ ] 🟡 Quyền riêng tư: thu thập tối thiểu, đồng ý và rút lại đồng ý, xoá dữ liệu. Biết Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 (hiệu lực 01/01/2026) và GDPR nếu có người dùng EU; hỏi chuyên gia pháp lý khi áp dụng thật
- [ ] 🟡 Tư duy UX: phân cấp thị giác, nội dung giao diện, thử với người dùng thật
- [ ] 🟡 Hỗ trợ nhiều trình duyệt, đặc biệt Safari trên iOS

**Điều kiện qua bài:** hoàn thành checklist ra mắt và có ít nhất ba người dùng thật thử sản phẩm.

## GĐ 14. Portfolio và phỏng vấn

- [ ] 🔴 TeamBoard công khai: demo, README, sơ đồ kiến trúc, ADR, CI, báo cáo hiệu năng và bảo mật
- [ ] 🔴 CV theo kết quả đo được; kinh nghiệm Flutter là lợi thế về sản phẩm, state và release
- [ ] 🔴 Phỏng vấn React/JS: giải thích cơ chế, debug, review code
- [ ] 🔴 Live coding **không có AI**: nhiều công ty vẫn cấm. Tự viết được debounce, autocomplete, modal, data fetching
- [ ] 🔴 Live coding **có AI**: trình bày kế hoạch, kiểm chứng và phản biện output
- [ ] 🔴 Frontend system design và câu hỏi hành vi theo STAR
- [ ] 🟡 Tiếng Anh kỹ thuật: đọc tài liệu, viết pull request, trình bày thiết kế
- [ ] 🟡 Đóng góp mã nguồn mở, viết bài kỹ thuật
- [ ] 🟡 Đọc 20 tin tuyển dụng mục tiêu, lập bảng kỹ năng và điều chỉnh ưu tiên roadmap

**Điều kiện qua bài:** vượt qua ba buổi phỏng vấn thử: code, system design và trình bày dự án.

---

## 5. Stack mặc định

Chọn sẵn để không mất thời gian phân vân. Phiên bản lấy từ npm registry ngày 26/12/2026; kiểm tra lại khi bắt đầu mỗi phần.

| Nhu cầu | Lựa chọn | Phiên bản |
|---|---|---|
| UI | React | 19.3.1 |
| Ngôn ngữ | TypeScript | 7.1.2 (xem ghi chú) |
| Runtime | Node.js LTS | 24 hoặc 26 |
| SPA | Vite | 8.4.6 |
| Full-stack | Next.js | 16.5.3 |
| Routing SPA | React Router | 8.5.5 |
| Server state | TanStack Query | 5.108.10 |
| Client state | Zustand | 5.1.1 |
| Form, validation | React Hook Form, Zod | 7.94.0, 4.6.7 |
| Giao diện | Tailwind CSS, shadcn/ui | 4.3.5, CLI 4.24.1 |
| Test | Vitest, Playwright, MSW | 5.1.2, 1.66.1, 3.0.13 |
| Database | PostgreSQL + Drizzle | Drizzle 0.45.4 |
| Xác thực | Better Auth | 1.7.32 |
| Package manager | pnpm | 12.31.0 |
| CI | GitHub Actions | |

**Ghi chú**

- `typescript-eslint` 8.77.0 khai báo chỉ hỗ trợ TypeScript dưới 6.1. Khi dựng dự án sẽ chọn giữa TypeScript 6.0 + ESLint và TypeScript 7 + Biome.
- Next.js 16.4 khuyến nghị Cache Components cho mọi ứng dụng, và tính năng này dự kiến thành mặc định ở Next.js 17. Vì vậy hãy học mô hình này trước.
- Next.js phát hành bản vá bảo mật thường xuyên trong nửa cuối 2026. Cập nhật bản vá là việc định kỳ.
- Nhiều bài viết về "React 20" đang lan truyền, nhưng trang phiên bản chính thức mới có 19.3. Chỉ tin react.dev và GitHub của React.

## 6. Nguồn

**Tài liệu chính để học**
- [react.dev](https://react.dev/learn), [Next.js Docs](https://nextjs.org/docs), [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [MDN](https://developer.mozilla.org), [web.dev](https://web.dev), [Baseline](https://web.dev/baseline)
- [TanStack Query](https://tanstack.com/query/latest), [Testing Library](https://testing-library.com), [Playwright](https://playwright.dev)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security), [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org), [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

**Nguồn dùng để xây roadmap**
- [React 19.3](https://react.dev/blog/2026/09/09/react-19-3), [React versions](https://react.dev/versions)
- [Next.js 16.4](https://nextjs.org/blog/next-16-4), [Bản vá bảo mật Next.js 12/2026](https://nextjs.org/blog/december-2026-security-release)
- [OWASP Top 10:2025](https://owasp.org/Top10/2025/), [Phân tích React2Shell của Microsoft](https://www.microsoft.com/en-us/security/blog/2025/12/15/defending-against-the-cve-2025-55182-react2shell-vulnerability-in-react-server-components/)
- [State of React 2025, The Register](https://www.theregister.com/2026/02/17/react_survey_shows_tanstack_gains/)
- [Phòng thủ chuỗi cung ứng npm 2026](https://dev.to/trknhr/lessons-from-the-spring-2026-oss-incidents-hardening-npm-pnpm-and-github-actions-against-1jnp)
- [Kỳ vọng tuyển dụng React 2026](https://blog.csrgo.com/posts/what-the-job-market-really-expects-from-react-js-front-end-developers-in-2026/), [Phỏng vấn có AI, GreatFrontEnd](https://www.greatfrontend.com/blog/ai-assisted-coding-interviews-for-frontend-developers)
- [Luật 91/2025/QH15](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Luat-Bao-ve-du-lieu-ca-nhan-2025-so-91-2025-QH15-625628.aspx)

**Giới hạn:** không đọc trực tiếp được tin tuyển dụng trên ITviec và TopCV (bị chặn truy cập tự động). Mức ưu tiên 🔴🟡🟢 là đánh giá tổng hợp từ các nguồn trên và kinh nghiệm ngành, không phải thống kê tin tuyển dụng Việt Nam. Mục đọc 20 tin ở GĐ 14 nên làm sớm để hiệu chỉnh.

## 7. Nhật ký tiến độ

| Ngày | Mục | Điều rút ra | Còn vướng |
|---|---|---|---|
| | | | |
