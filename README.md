# PRIME AUTO IMPORT — Landing

Лендінг для бізнесу імпорту авто із США. Побудований на Next.js 14 (App Router) з закладеною архітектурою під майбутнє розширення до повноцінного сайту з калькулятором, трекінгом, особистим кабінетом та адмін-панеллю.

## Стек

- **Next.js 14** (App Router) — TypeScript
- **Tailwind CSS** — кастомні дизайн-токени (палітра `ink` + `signal`)
- **Lucide Icons** — мінімалістична іконографія
- **Google Fonts**: Fraunces (display), Inter Tight (sans), JetBrains Mono (mono)

## Запуск

```bash
npm install
npm run dev
```

Відкрийте http://localhost:3000

## Дизайн-концепт

**Editorial luxury + motorsport telemetry.** Темний преміум, але без типових AI-кліше (немає glow-кнопок, переповнення неоном, badges-везде). Замість того — кінематографічна типографіка (микси serif + sans), тонкі лінії, монопросторовий шрифт у акцентах для технічного вайбу, асиметричні сітки.

Палітра побудована на нюансах темного:
- `ink-900` (#0a0a0b) — база (не чистий чорний, з теплим підтоном)
- `ink-800` → `ink-100` — градації поверхонь і тексту
- `signal-500` (#dc2626) — фірмовий акцент (кінематографічний червоний)
- `amber-400` — вторинний акцент для статусів "в дорозі"

## Структура

```
app/
  layout.tsx          — Root layout, шрифти, метадані
  page.tsx            — Композиція секцій
  globals.css         — Дизайн-токени, анімації

components/
  ui/
    Logo.tsx          — SVG логотип
    Navigation.tsx    — Sticky навігація з blur
  sections/
    Hero.tsx          — Hero з telemetry-баром і статистикою
    About.tsx         — Editorial секція про команду
    Process.tsx       — Таймлайн з 4 етапів
    Cars.tsx          — Каталог авто з фільтрами
    Reviews.tsx       — Відгуки клієнтів
    FAQ.tsx           — Accordion з питаннями
    Contact.tsx       — Контакти + форма заявки
    Footer.tsx        — Велика типографічна футер-секція

lib/
  data.ts             — Централізований контент (cars, testimonials, FAQ)
  utils.ts            — `cn()` для композиції класів
```

## Розширення до повноцінного сайту

Архітектура одразу закладена під майбутні фічі:

### Калькулятор вартості
- Створити `app/calculator/page.tsx`
- Винести логіку розрахунку в `lib/calculator.ts`
- Можна додати у `Hero.tsx` як міні-віджет (закоментована заглушка є в коді)

### Особистий кабінет
- Створити `app/(dashboard)/dashboard/page.tsx` з route group
- Auth: рекомендую NextAuth.js або Clerk
- Структура: `dashboard/orders`, `dashboard/tracking`, `dashboard/documents`

### Трекінг авто
- API маршрути в `app/api/tracking/[orderId]/route.ts`
- Інтеграція з трекерами (Marine Traffic, Searates API)
- На лендінзі — додати секцію "Як працює трекінг" з демо-картою

### Адмін-панель
- `app/(admin)/admin/page.tsx` з окремим layout
- CRUD для машин (зараз у `lib/data.ts` як константи — легко замінити на API)
- Управління заявками з форми
- База: рекомендую PostgreSQL + Prisma

### Backend
- Зараз форма не підключена. Швидкий варіант: Telegram Bot API (надсилати заявки в чат)
- Подальше: повноцінний бекенд (NestJS / Next.js API routes), база даних, авторизація

### CMS для контенту
- Якщо менеджер має додавати авто/відгуки сам — підключити Sanity або Payload CMS
- Структура `lib/data.ts` навмисно мімікрує CMS-моделі для легкої міграції

## Що далі

1. Підключити форму до Telegram бота (швидко) або власного бекенду
2. Замінити заглушки фото на реальні фото клієнтських авто
3. Додати OG-зображення для соц-мереж
4. Налаштувати аналітику (GA4 / Plausible) і Pixel
5. SEO: schema.org, sitemap, robots.txt
