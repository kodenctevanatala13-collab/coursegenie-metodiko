# 🚀 ДЕПЛОЙ ЗА 3 КОМАНДЫ (5 минут)

## Что нужно сделать:

### ШАГ 1: Открой терминал
- **Windows:** Нажми `Windows + R` → введи `cmd` → Enter
- **Mac:** `Cmd + Space` → введи `Terminal` → Enter

### ШАГ 2: Перейди в папку проекта
```bash
cd путь/к/coursegenie-ai
```

**Пример для Windows:**
```bash
cd C:\Users\ТвоёИмя\Downloads\coursegenie-ai
```

**Пример для Mac:**
```bash
cd ~/Downloads/coursegenie-ai
```

### ШАГ 3: Выполни 3 команды

#### Команда 1: Установи Vercel CLI (если ещё не установлен)
```bash
npm install -g vercel
```

#### Команда 2: Залогинься в Vercel
```bash
vercel login
```
- Откроется браузер
- Нажми **"Confirm"**
- Вернись в терминал → увидишь "Success!"

#### Команда 3: ДЕПЛОЙ!
```bash
vercel --prod
```

**Ответы на вопросы:**
- `Set up and deploy?` → **Y**
- `Which scope?` → **Enter** (выбери свой аккаунт)
- `Link to existing project?` → **N**
- `What's your project's name?` → **coursegenie-metodiko**
- `In which directory is your code located?` → **Enter** (./)

**Подожди 2-3 минуты...**

✅ **Готово!** Получишь ссылку:
```
Production: https://coursegenie-metodiko.vercel.app
```

---

## ⚠️ ВАЖНО: Добавь переменные окружения

После деплоя:

1. Открой https://vercel.com/dashboard
2. Найди проект **coursegenie-metodiko** → нажми на него
3. Зайди в **Settings** → **Environment Variables**
4. Добавь 3 переменные:

```
OPENAI_API_KEY = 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

JWT_SECRET = coursegenie_metodiko_super_secret_jwt_key_2026

DATABASE_URL = file:./prisma/dev.db
```

5. Нажми **Save**
6. Вернись на вкладку **Deployments**
7. Нажми на последний деплой → **Redeploy**

**Готово!** Через 2 минуты приложение заработает полностью.

---

## 📱 ПОЛУЧИ ССЫЛКУ

После успешного деплоя:
- Скопируй ссылку (автоматически в буфере обмена)
- Или открой https://vercel.com/dashboard → найди проект → скопируй URL

**Пример ссылки:**
```
https://coursegenie-metodiko.vercel.app
```

---

## 🆘 ПРОБЛЕМЫ?

### Проблема 1: `npm not found`
**Решение:** Установи Node.js
- Открой https://nodejs.org
- Скачай LTS версию
- Установи
- Перезапусти терминал

### Проблема 2: `command not found: vercel`
**Решение:** Перезапусти терминал после установки

### Проблема 3: Браузер не открывается при `vercel login`
**Решение:** 
- Скопируй ссылку из терминала
- Открой вручную в браузере
- Нажми "Confirm"

### Проблема 4: Build Failed
**Решение:**
- Добавь переменные окружения (см. выше)
- Сделай Redeploy

---

## ✅ КРАТКАЯ ШПАРГАЛКА

```bash
# 1. Установи Vercel
npm install -g vercel

# 2. Залогинься
vercel login

# 3. Деплой
vercel --prod
```

**На вопросы отвечай:**
- Y → Enter → N → coursegenie-metodiko → Enter

**Потом:**
- Добавь 3 переменные в Settings → Environment Variables
- Redeploy

**Готово!** 🎉

---

## 📞 НУЖНА ПОМОЩЬ?

Если что-то не получается:
1. Сделай скриншот ошибки
2. Пришли мне
3. Помогу исправить

**Время деплоя:** 5-7 минут
**Сложность:** Простая (3 команды)

🚀 **ПОЕХАЛИ!**
