# 🎓 CourseGenie.AI — Умный конструктор курсов

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red)](LICENSE)

**CourseGenie.AI** — SaaS-платформа для создания профессиональных образовательных продуктов с помощью ИИ и проверенных методологий обучения.

Превращает экспертизу авторов в готовые курсы, марафоны, сообщества и другие форматы обучения за 2 недели вместо 2 месяцев.

---

## 🚀 Основные возможности

- **Умная распаковка автора**: ИИ задаёт адаптивные вопросы для полной распаковки экспертизы
- **6 шагов создания**: Распаковка → Аудитория → Рынок → Концепция → Контент → Запуск
- **Поддержка всех форматов**: Курсы, вебинары, марафоны, сообщества, клубы, наставничество, ДПО
- **База методологий**: ADDIE, Bloom's Taxonomy, Kolb's Cycle, 4C/ID, Gagné's 9 Events и другие
- **ИИ-генерация**: Структура курса, ТЗ для дизайнера/маркетолога, чек-листы
- **3 тарифа**: Базовый ($100), Куратор ($150), Методолог ($250)

---

## 🛠️ Технологический стек

### Frontend
- **Next.js 14** (App Router)
- **TypeScript** (строгая типизация)
- **Tailwind CSS** (кастомная дизайн-система: бордо + золото)
- **shadcn/ui** (компоненты)
- **Framer Motion** (анимации)

### Backend
- **Next.js API Routes** (serverless функции)
- **Prisma ORM** (работа с БД)
- **PostgreSQL** (через Supabase)
- **NextAuth.js** (аутентификация)

### AI/ML
- **OpenAI GPT-4** (генерация контента, адаптивные вопросы)
- **RAG (Retrieval-Augmented Generation)** для работы с базой знаний методолога

### Платежи
- **Kaspi Pay** (для Казахстана: ₸, ₽, $)
- **Stripe** (международные платежи)
- **PayPal** (опционально)

### Deployment
- **Vercel** (хостинг Next.js)
- **Supabase** (PostgreSQL + Storage)
- **Cloudflare** (CDN для статики)

---

## 📋 Установка и запуск

### Предварительные требования
- Node.js 18+ 
- npm или yarn
- PostgreSQL база данных (рекомендуется Supabase)
- OpenAI API key

### 1. Клонирование репозитория
```bash
git clone https://github.com/your-org/coursegenie-ai.git
cd coursegenie-ai
```

### 2. Установка зависимостей
```bash
npm install
# или
yarn install
```

### 3. Настройка переменных окружения
Скопируйте `.env.example` в `.env.local` и заполните:

```env
# Database
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"

# OpenAI
OPENAI_API_KEY="sk-..."

# Kaspi Pay
KASPI_PAY_MERCHANT_ID=""
KASPI_PAY_SECRET_KEY=""

# Email (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"

# Testing
TEST_MODE="true"
```

### 4. Настройка базы данных
```bash
# Применить Prisma схему к базе данных
npx prisma db push

# Открыть Prisma Studio (GUI для просмотра БД)
npx prisma studio
```

### 5. Запуск в режиме разработки
```bash
npm run dev
# или
yarn dev
```

Приложение будет доступно по адресу: **http://localhost:3000**

---

## 📁 Структура проекта

```
coursegenie-ai/
├── prisma/
│   └── schema.prisma          # Схема базы данных (Prisma ORM)
├── public/                     # Статические файлы (логотипы, иконки)
├── src/
│   ├── app/
│   │   ├── api/               # Next.js API Routes
│   │   │   ├── auth/          # NextAuth.js endpoints
│   │   │   ├── courses/       # CRUD для курсов
│   │   │   ├── questionnaire/ # ИИ-вопросы
│   │   │   └── payments/      # Платежи (Kaspi, Stripe)
│   │   ├── auth/              # Страницы авторизации
│   │   ├── dashboard/         # Главный экран (6 шагов)
│   │   ├── globals.css        # Tailwind + кастомные стили
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing Page
│   ├── components/
│   │   ├── ui/                # Переиспользуемые компоненты (shadcn/ui)
│   │   ├── forms/             # Формы (React Hook Form + Zod)
│   │   └── layouts/           # Layouts (Header, Sidebar, Footer)
│   ├── lib/
│   │   ├── prisma.ts          # Prisma Client
│   │   ├── openai.ts          # OpenAI API wrapper
│   │   ├── utils.ts           # Утилиты (cn, formatters)
│   │   └── validators/        # Zod schemas
│   └── types/                 # TypeScript типы
├── .env.example               # Шаблон переменных окружения
├── .env.local                 # Локальные переменные (НЕ коммитить!)
├── next.config.js             # Next.js конфигурация
├── package.json               # Зависимости
├── tailwind.config.js         # Tailwind конфигурация (цвета бордо + золото)
├── tsconfig.json              # TypeScript конфигурация
└── README.md                  # Этот файл
```

---

## 🎨 Дизайн-система

### Цветовая палитра
| Цвет | Hex | Использование |
|------|-----|---------------|
| **Burgundy** (бордо) | `#8B1538` | Кнопки, акценты, прогресс |
| **Gold** (золото) | `#D4AF37` | Вторичные акценты, бейджи |
| **Cream** (крем) | `#F9F7F4` | Фон страниц |
| **Charcoal** (уголь) | `#2D2D2D` | Основной текст |

### Типографика
- **Шрифт**: Inter (Google Fonts)
- **Размеры**: 16px (тело), 18px (body-large), 24px (h3), 32px (h2), 40px (h1)
- **Минималистичный стиль**: без ярких цветов, комфортный для глаз

---

## 🗂️ База данных (Prisma Schema)

### Основные модели:
- **User**: Пользователи (email, password, createdAt)
- **Subscription**: Тарифы (plan, status, amount, paymentProvider)
- **Course**: Курсы (title, format, targetAudience, status)
- **Module / Lesson / Task**: Структура курса
- **QuestionnaireResponse**: Ответы на вопросы распаковки
- **Consultation**: Консультации с методологом
- **SupportTicket**: Чат техподдержки

Полная схема: [`prisma/schema.prisma`](prisma/schema.prisma)

---

## 🤖 ИИ-функционал

### 1. Адаптивные вопросы (Распаковка автора)
```typescript
// Пример промпта для OpenAI
const systemPrompt = `
Ты — опытный методолог, который помогает авторам создавать курсы.
Используй методологии: ADDIE, Таксономию Блума, Цикл Колба, 4C/ID.
Задавай вопросы на основе контекста автора.
Если автор — новичок, задавай больше вопросов (50-60).
Если опытный — меньше (20-30).
Не задавай вопросы ради вопросов — цель: понять ВСЁ для создания продукта.
`;
```

### 2. Генерация структуры курса
ИИ генерирует:
- Модули (с названиями и описаниями)
- Уроки (с типами: видео, текст, задание, квиз)
- Задания (с описаниями)
- ТЗ для дизайнера, видеомонтажера, маркетолога

### 3. RAG (База знаний методолога)
50+ файлов методолога встраиваются в векторную БД:
- Материалы ADDIE
- Шаблоны программ
- Анализ ЦА
- Форматы обучения
- Нейромаркетинг

ИИ использует эту базу для ответов на вопросы авторов.

---

## 💳 Тарифы и платежи

| Тариф | Цена | Возможности |
|-------|------|-------------|
| **Базовый** | $100/мес | Безлимитные курсы, все 6 шагов, ИИ-ассистент, экспорт PDF |
| **Куратор** | $150/мес | Базовый + техподдержка в чате |
| **Методолог** | $250/мес | Куратор + проверка курса экспертом + 1 часовая консультация |

**Платежи:**
- Kaspi Pay (Казахстан): ₸, ₽, $
- Stripe (международные): USD, EUR
- Автопродление подписки

---

## 🧪 Тестирование

### Режим тестирования
Установите `TEST_MODE="true"` в `.env.local` для:
- Отключения платежей
- Доступа без подписки
- Просмотра всех функций бесплатно

### Запуск тестов
```bash
# Unit тесты (Coming soon)
npm run test

# E2E тесты (Coming soon)
npm run test:e2e
```

---

## 🚀 Деплой на Production

### 1. Vercel (рекомендуется для Next.js)
```bash
# Установить Vercel CLI
npm i -g vercel

# Деплой
vercel --prod
```

### 2. Настройка переменных окружения
В Vercel Dashboard добавьте все переменные из `.env.example`:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `OPENAI_API_KEY`
- `KASPI_PAY_MERCHANT_ID`, и т.д.

### 3. Настройка домена
В Vercel → Settings → Domains добавьте:
- `coursegenie.kz` (или ваш домен)

---

## 📊 Расходы после запуска (10 клиентов)

| Статья расходов | Стоимость/мес |
|-----------------|---------------|
| **Vercel** (Pro план) | $20 |
| **Supabase** (Pro план) | $25 |
| **Домен** (.kz или .com) | ~$1 |
| **OpenAI API** (~$5-10 на клиента) | $50-100 |
| **ИТОГО** | **$96-146** |

**Доход** от 10 клиентов: $1,000  
**Чистая прибыль**: **$850-900/мес** 🎉

---

## 🤝 Поддержка

Для вопросов и поддержки:
- **Email**: support@coursegenie.ai
- **Чат в приложении** (для тарифов Куратор и Методолог)

---

## 📄 Лицензия

© 2024 CourseGenie.AI. Все права защищены.  
Proprietary License — исходный код не распространяется публично.

---

## 🎯 Roadmap

### Q1 2024 (Текущая версия — MVP)
- ✅ Landing Page
- ✅ Система авторизации
- ✅ Dashboard (6 шагов)
- ✅ Модуль распаковки автора
- ✅ Генерация структуры курса
- ✅ Интеграция Kaspi Pay
- ⏳ Тестирование с 2-3 методологами

### Q2 2024
- Интеграция с GetCourse, Teachable
- Мобильная адаптация (PWA)
- Аналитика и метрики (COR, NPS)
- Корпоративные функции (multi-user)

### Q3 2024
- API для интеграций
- Marketplace шаблонов курсов
- Белый лейбл (white-label) для агентств

---

**Создано с ❤️ Elite W3B Dev**  
Превращая экспертизу в образовательные продукты с помощью ИИ
