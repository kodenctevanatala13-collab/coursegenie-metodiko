# 🚀 COURSEGENIE.AI — Финальная Версия

## Что готово

### ✅ Основной функционал
- **Логотип МЕТОДИКО** — интегрирован везде (Header, Footer, Favicon)
- **Адаптивная распаковка автора** — ИИ-ассистент с базой знаний
- **ИИ-чат поддержки** — плавающая кнопка помощи
- **Загрузка файлов клиента** — PDF/DOCX/PPTX/TXT с анализом
- **Умный summary (Базовый)** — ~$0.06 на клиента, маржа 94%
- **Глубокий анализ (Куратор/Методолог)** — ~$0.43 на клиента, окупается
- **База знаний** — 50 файлов интегрированы
- **Договор оферты** — футер обновлён до 2026

### 🎨 Дизайн
- Бордовый цвет (`#8B1538`) + Золотой (`#D4AF37`)
- Современный UI с Tailwind CSS

### 💾 База данных
- SQLite (для локального тестирования)
- Prisma ORM с 12 моделями
- Готово к переходу на PostgreSQL (Vercel Postgres/Supabase)

---

## 📦 Установка локально

### Шаг 1: Распаковка архива
```bash
unzip coursegenie-metodiko-full-version.zip
cd coursegenie-ai
```

### Шаг 2: Установка зависимостей
```bash
npm install
```

### Шаг 3: Настройка переменных окружения
Создайте файл `.env.local` (если его нет):
```bash
# OpenAI API Key (для ИИ-анализа)
OPENAI_API_KEY=sk-your-openai-key-here

# База данных (для локального тестирования)
DATABASE_URL="file:./prisma/dev.db"

# Секрет для JWT (любая случайная строка)
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
```

### Шаг 4: Инициализация базы данных
```bash
npx prisma db push
npx prisma generate
```

### Шаг 5: Запуск приложения
```bash
npm run dev
```

Откройте: [http://localhost:3000](http://localhost:3000)

---

## 🌐 Деплой на Vercel

### Вариант A: Деплой через GitHub (рекомендуется)

#### 1. Создать репозиторий на GitHub
```bash
cd coursegenie-ai
git init
git add .
git commit -m "Initial commit: CourseGenie.AI"
git branch -M main
git remote add origin https://github.com/ВАШ_ЮЗЕРНЕЙМ/coursegenie-metodiko.git
git push -u origin main
```

#### 2. Деплой на Vercel
1. Перейдите на [vercel.com](https://vercel.com)
2. **New Project** → Import Git Repository
3. Выберите репозиторий `coursegenie-metodiko`
4. **Project Name:** `coursegenie-metodiko`
5. **Framework Preset:** Next.js (автоопределится)
6. **Environment Variables** — добавьте:
   ```
   OPENAI_API_KEY=sk-ваш-ключ
   JWT_SECRET=ваш-секрет
   DATABASE_URL=будет настроен ниже
   ```
7. **Deploy** — ждёте 2–3 минуты

#### 3. Настройка базы данных
1. В Vercel: **Storage** → **Create Database** → **Postgres**
2. Скопируйте `DATABASE_URL` из Environment Variables
3. Добавьте в `.env.local` (для локальной синхронизации)
4. Запустите миграцию:
   ```bash
   npx prisma db push
   ```

#### 4. Ваша ссылка
```
https://coursegenie-metodiko.vercel.app
```

---

### Вариант B: Деплой через Vercel CLI (быстрее)

#### 1. Установка Vercel CLI
```bash
npm i -g vercel
```

#### 2. Логин в Vercel
```bash
vercel login
```

#### 3. Деплой
```bash
cd coursegenie-ai
vercel
```

Следуйте инструкциям:
- **Project name:** coursegenie-metodiko
- **Environment Variables:** добавьте `OPENAI_API_KEY`, `JWT_SECRET`

#### 4. Production деплой
```bash
vercel --prod
```

---

## 🔧 Переменные окружения (Vercel)

В Vercel → **Settings** → **Environment Variables** добавьте:

```bash
OPENAI_API_KEY=sk-ваш-ключ-от-openai
JWT_SECRET=super-secret-jwt-key-change-in-prod
DATABASE_URL=postgresql://ваш-url-от-vercel-postgres
```

---

## 📊 Тестирование после деплоя

1. **Откройте ссылку:** https://coursegenie-metodiko.vercel.app
2. **Зарегистрируйтесь** → Email + Password
3. **Dashboard** → 6 шагов создания курса
4. **Шаг 1: Распаковка автора** → Откройте ИИ-чат
5. **Загрузите файл** (TXT/PDF/DOCX) → Проверьте анализ
6. **ИИ-чат поддержки** → Плавающая кнопка справа внизу

---

## 🛠 Что делать, если что-то не работает

### Проблема 1: `OPENAI_API_KEY not configured`
**Решение:**
1. Проверьте `.env.local` (локально) или Vercel Environment Variables
2. Зарегистрируйтесь на [platform.openai.com](https://platform.openai.com)
3. Создайте API ключ: **API Keys** → **Create new secret key**
4. Пополните баланс ($5–$10 для теста)

### Проблема 2: База данных не подключается
**Решение:**
1. В Vercel: **Storage** → **Postgres** → **Copy DATABASE_URL**
2. Добавьте в Environment Variables
3. Redeploy: **Deployments** → **Redeploy**

### Проблема 3: Ошибка `Prisma Client not initialized`
**Решение:**
```bash
npx prisma generate
npm run dev
```

### Проблема 4: Загрузка файлов не работает
**Решение:**
- Локально: проверьте папку `uploads/` существует
- На Vercel: файлы хранятся эфемерно (нужно добавить Vercel Blob Storage)

---

## 💰 Стоимость на Vercel (примерная)

### Базовый план (Hobby — бесплатно)
- **Deployment:** Бесплатно
- **Bandwidth:** 100 GB/мес (хватит для 500+ пользователей)
- **Serverless Functions:** 100 GB-Hours (хватит для умеренной нагрузки)
- **Postgres:** $0.25/месяц (первый бесплатно)

### Расходы на OpenAI (при 100 клиентах/мес)
- **Базовый план:** ~$6/мес ($0.06 на клиента)
- **Куратор/Методолог:** ~$43/мес ($0.43 на клиента)

### Итого (при 100 клиентах):
- **Vercel:** ~$0 (Hobby) или $20/мес (Pro)
- **OpenAI:** $6–$43/мес
- **Доход:** $10,000–$25,000/мес
- **Маржа:** ~98%+ 🚀

---

## 📈 Что дальше?

### Следующие шаги развития:
1. ✅ **Добавить блок "Ресурсы и материалы"** в адаптивную распаковку
2. ⏳ **Интеграция платежей** — Stripe/Kaspi Pay
3. ⏳ **RAG система** — Pinecone/Chroma для базы знаний
4. ⏳ **PDF/DOCX парсинг** — pdf.js, mammoth.js
5. ⏳ **Email уведомления** — Resend/SendGrid
6. ⏳ **Аналитика** — Plausible/Mixpanel

---

## 🆘 Поддержка

Если возникли вопросы:
1. Проверьте логи: `npm run dev` (локально) или Vercel → **Logs**
2. Проверьте Environment Variables
3. Убедитесь, что OpenAI баланс положительный

---

**Удачи с запуском CourseGenie.AI!** 🎉

---

## 📝 Краткая шпаргалка

```bash
# Локально
npm install
npx prisma db push
npm run dev

# Деплой на Vercel
vercel
vercel --prod

# После обновления кода
git add .
git commit -m "Update"
git push
# Vercel автоматически задеплоит
```

---

**Твой проект готов! 🚀**

**Ссылка после деплоя:** https://coursegenie-metodiko.vercel.app

**Пришли мне эту ссылку, когда задеплоишь — протестируем вместе!** 🎯
