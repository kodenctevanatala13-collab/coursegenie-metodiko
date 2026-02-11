# 🚀 Руководство по запуску CourseGenie.AI

Пошаговая инструкция для запуска приложения локально и деплоя на продакшн.

---

## 📋 ЧТО УЖЕ ГОТОВО

✅ **Структура проекта** — Next.js 14 + TypeScript  
✅ **База данных** — Prisma schema с 9 таблицами  
✅ **Дизайн-система** — Tailwind CSS (бордо + золото)  
✅ **Landing Page** — Главная страница с Hero, Features, Pricing  
✅ **Dashboard** — Главный экран с 6 шагами создания курса  
✅ **Авторизация** — Страницы регистрации и входа  
✅ **OpenAI интеграция** — Функции для генерации вопросов и структуры курса

---

## 🛠️ ЧАСТЬ 1: ЛОКАЛЬНЫЙ ЗАПУСК

### Шаг 1: Установить необходимое ПО

Убедитесь, что установлены:
- **Node.js 18+** — [скачать здесь](https://nodejs.org/)
- **Git** — [скачать здесь](https://git-scm.com/)
- **Любой редактор кода** (рекомендую VS Code)

Проверить установку:
```bash
node --version  # Должно быть v18+ или v20+
npm --version   # Должно быть 9+ или 10+
```

---

### Шаг 2: Скачать проект

Если у вас есть ZIP-файл:
```bash
# Распакуйте архив в папку, например:
cd ~/Documents/
unzip coursegenie-ai.zip
cd coursegenie-ai
```

Или если это Git репозиторий:
```bash
git clone https://github.com/your-org/coursegenie-ai.git
cd coursegenie-ai
```

---

### Шаг 3: Установить зависимости

```bash
npm install
```

Это займёт 2-3 минуты. Npm загрузит все библиотеки (Next.js, Prisma, OpenAI и т.д.).

---

### Шаг 4: Настроить базу данных (Supabase)

#### Вариант A: Использовать Supabase (рекомендуется)

1. Зайдите на [supabase.com](https://supabase.com)
2. Создайте аккаунт (бесплатно)
3. Нажмите **"New Project"**
4. Заполните:
   - **Name**: `coursegenie-db`
   - **Database Password**: Придумайте пароль (сохраните его!)
   - **Region**: Выберите ближайший регион (например, Frankfurt для Европы)
5. Нажмите **"Create new project"** (займёт 1-2 минуты)
6. После создания, перейдите в **Settings → Database**
7. Скопируйте **Connection String** (URI)

Пример строки подключения:
```
postgresql://postgres:[YOUR-PASSWORD]@db.abcdefghijklmnop.supabase.co:5432/postgres
```

#### Вариант B: Локальная PostgreSQL (если хотите всё локально)

Установите PostgreSQL локально и создайте базу:
```bash
createdb coursegenie
```

Строка подключения будет:
```
postgresql://localhost:5432/coursegenie
```

---

### Шаг 5: Создать файл `.env.local`

Создайте файл `.env.local` в корне проекта:

```bash
# Скопируйте шаблон
cp .env.example .env.local
```

Откройте `.env.local` в редакторе и заполните:

```env
# ===== DATABASE =====
DATABASE_URL="postgresql://postgres:[ВАШ-ПАРОЛЬ]@db.abcdefghijklmnop.supabase.co:5432/postgres"

# ===== AUTHENTICATION =====
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="сгенерируйте-секрет-командой-ниже"

# ===== OPENAI API =====
OPENAI_API_KEY="sk-ваш-ключ-от-openai"

# ===== TESTING MODE =====
TEST_MODE="true"
```

**Сгенерировать `NEXTAUTH_SECRET`:**
```bash
openssl rand -base64 32
```

**Получить `OPENAI_API_KEY`:**
1. Зайдите на [platform.openai.com](https://platform.openai.com/)
2. Зарегистрируйтесь (нужна карта)
3. Перейдите в **API Keys** → **Create new secret key**
4. Скопируйте ключ (начинается с `sk-...`)

---

### Шаг 6: Применить схему базы данных

```bash
npx prisma db push
```

Эта команда создаст все таблицы в вашей базе данных (users, courses, modules и т.д.).

**Проверить, что всё работает:**
```bash
npx prisma studio
```

Откроется веб-интерфейс для просмотра базы данных (по адресу http://localhost:5555).

---

### Шаг 7: Запустить приложение

```bash
npm run dev
```

Приложение запустится на **http://localhost:3000**

Откройте браузер и перейдите по адресу:
- **Landing Page**: http://localhost:3000
- **Регистрация**: http://localhost:3000/auth/signup
- **Вход**: http://localhost:3000/auth/signin

---

## ✅ ПРОВЕРКА: Что должно работать локально

1. **Landing Page** — открывается главная страница с бордо-золотым дизайном
2. **Регистрация** — можно создать аккаунт
3. **Вход** — можно войти
4. **Dashboard** — после входа открывается дашборд с 6 карточками шагов

---

## 🚀 ЧАСТЬ 2: ДЕПЛОЙ НА VERCEL (ПРОДАКШН)

### Шаг 1: Подготовить Git репозиторий

Если ещё не создан:
```bash
git init
git add .
git commit -m "Initial commit: CourseGenie.AI"
```

Загрузите на GitHub:
1. Создайте репозиторий на [github.com](https://github.com/new)
2. Назовите его `coursegenie-ai` (сделайте **private**)
3. Выполните команды:
```bash
git remote add origin https://github.com/ваш-username/coursegenie-ai.git
git branch -M main
git push -u origin main
```

---

### Шаг 2: Создать проект на Vercel

1. Зайдите на [vercel.com](https://vercel.com)
2. Войдите через GitHub
3. Нажмите **"Add New..." → Project**
4. Выберите репозиторий `coursegenie-ai`
5. Нажмите **"Import"**

**НЕ НАЖИМАЙТЕ "Deploy" СРАЗУ!** Сначала настроим переменные окружения.

---

### Шаг 3: Настроить переменные окружения на Vercel

На странице импорта проекта:
1. Раскройте **"Environment Variables"**
2. Добавьте следующие переменные:

```
DATABASE_URL = postgresql://postgres:[пароль]@db.abcdefghijklmnop.supabase.co:5432/postgres
NEXTAUTH_URL = https://ваш-домен.vercel.app
NEXTAUTH_SECRET = (тот же секрет, что и локально)
OPENAI_API_KEY = sk-...
TEST_MODE = false
```

**Важно:** `NEXTAUTH_URL` должен быть вашим доменом на Vercel (его вы получите после деплоя).

---

### Шаг 4: Задеплоить приложение

Нажмите **"Deploy"**!

Vercel автоматически:
- Установит зависимости
- Соберёт проект
- Задеплоит на домен `ваш-проект.vercel.app`

Процесс займёт 2-3 минуты.

---

### Шаг 5: Обновить `NEXTAUTH_URL`

После успешного деплоя:
1. Скопируйте ваш домен (например, `coursegenie-ai.vercel.app`)
2. Вернитесь в **Settings → Environment Variables**
3. Отредактируйте `NEXTAUTH_URL`:
   ```
   NEXTAUTH_URL = https://coursegenie-ai.vercel.app
   ```
4. Нажмите **"Save"**
5. Вернитесь в **Deployments** → нажмите **"Redeploy"**

---

### Шаг 6: Применить схему БД для продакшн-базы

Если вы используете ту же Supabase базу — ничего делать не нужно (схема уже применена).

Если создали новую продакшн-базу:
```bash
# Установите DATABASE_URL для продакшн-базы
export DATABASE_URL="postgresql://..."
npx prisma db push
```

---

## 🎉 ГОТОВО!

Теперь ваше приложение доступно по адресу:
**https://ваш-домен.vercel.app**

---

## 🔧 ЧТО ДЕЛАТЬ ДАЛЬШЕ

### 1. Настроить кастомный домен (опционально)

Если хотите свой домен (например, `coursegenie.kz`):

1. Купите домен на [nic.kz](https://www.nic.kz) или [namecheap.com](https://www.namecheap.com)
2. В Vercel → **Settings → Domains** → **Add Domain**
3. Введите ваш домен → следуйте инструкциям по настройке DNS

---

### 2. Подключить платежи (Kaspi Pay)

Для Казахстана:
1. Зарегистрируйте бизнес-аккаунт Kaspi Pay
2. Получите `MERCHANT_ID` и `SECRET_KEY`
3. Добавьте их в Environment Variables на Vercel
4. Реализуйте интеграцию (код уже готов в `/src/lib/payments/kaspi.ts`)

---

### 3. Тестирование с реальными пользователями

Включите режим тестирования:
```env
TEST_MODE="true"
```

В этом режиме:
- Оплата не требуется
- Можно создавать курсы бесплатно
- Все функции доступны

Пригласите 2-3 методологов для тестирования!

---

### 4. Встроить ваши материалы (50+ файлов)

Следующий шаг — встроить вашу базу знаний в ИИ через RAG (Retrieval-Augmented Generation).

Я могу помочь:
- Загрузить все файлы
- Разбить на чанки
- Создать векторную базу данных (Pinecone или Chroma)
- Подключить к OpenAI для умных ответов

---

## 📊 МОНИТОРИНГ И РАСХОДЫ

### Vercel
- **Free tier**: 100 GB bandwidth/мес (достаточно для старта)
- **Pro plan** ($20/мес): если нужно больше

### Supabase
- **Free tier**: 500 MB database, 1 GB bandwidth (для начала хватит)
- **Pro plan** ($25/мес): для продакшн

### OpenAI API
- **Расходы**: ~$5-10 на одного пользователя/мес
- **Для 10 пользователей**: ~$50-100/мес

**ИТОГО для 10 клиентов**: ~$96-146/мес  
**ДОХОД**: $1,000/мес (10 × $100)  
**ЧИСТАЯ ПРИБЫЛЬ**: ~$850-900/мес 🎉

---

## 🆘 ЧАСТЫЕ ПРОБЛЕМЫ

### Ошибка: "Cannot connect to database"
- Проверьте `DATABASE_URL` в `.env.local`
- Убедитесь, что Supabase база создана

### Ошибка: "OpenAI API key invalid"
- Проверьте `OPENAI_API_KEY`
- Убедитесь, что ключ начинается с `sk-`

### Страницы не открываются после деплоя
- Проверьте `NEXTAUTH_URL` — должен быть ваш Vercel домен
- Redeploy после изменения переменных

---

## 📞 НУЖНА ПОМОЩЬ?

Если что-то не работает — напиши мне! Помогу разобраться 😊

---

**Создано с ❤️ Elite W3B Dev**
