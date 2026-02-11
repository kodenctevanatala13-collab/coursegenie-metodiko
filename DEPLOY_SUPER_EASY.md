# 🎯 СУПЕР-ПРОСТОЙ ДЕПЛОЙ ЗА 2 МИНУТЫ

## ✅ Я ПОДГОТОВИЛ ВСЁ ЗА ТЕБЯ!

Проект готов к деплою. Осталось только загрузить на Vercel.

---

## 📋 ТРИ ПРОСТЫХ ДЕЙСТВИЯ:

### ШАГ 1: Скачай проект (30 секунд)

**[⬇️ СКАЧАТЬ ПРОЕКТ](computer:///mnt/user-data/outputs/coursegenie-metodiko-FINAL.zip)** (148 KB)

1. Нажми на ссылку выше
2. Сохрани файл на компьютер
3. Распакуй архив (правой кнопкой → "Извлечь всё")
4. Открой папку `coursegenie-ai`

---

### ШАГ 2: Деплой на Vercel (1 минута)

#### Вариант A: Через Vercel CLI (САМЫЙ БЫСТРЫЙ!)

1. **Открой терминал/командную строку:**
   - **Windows:** Нажми `Win + R` → напиши `cmd` → Enter
   - **Mac:** `Cmd + Space` → напиши `Terminal` → Enter

2. **Установи Vercel CLI** (если ещё нет):
   ```bash
   npm install -g vercel
   ```

3. **Перейди в папку проекта:**
   ```bash
   cd путь/к/coursegenie-ai
   ```
   
   Например:
   ```bash
   cd Downloads/coursegenie-ai
   ```

4. **Залогинься в Vercel:**
   ```bash
   vercel login
   ```
   
   Откроется браузер → подтверди вход

5. **ДЕПЛОЙ!**
   ```bash
   vercel --prod
   ```

6. **Готово!** Vercel даст тебе ссылку:
   ```
   ✅ Production: https://coursegenie-ai-xxxx.vercel.app
   ```

---

#### Вариант B: Через GitHub (если A не получился)

1. **Создай репозиторий на GitHub:**
   - Открой: https://github.com/new
   - Название: `coursegenie-metodiko`
   - Приватный (поставь галочку)
   - Нажми **"Create repository"**

2. **Загрузи проект на GitHub:**
   
   В терминале (в папке `coursegenie-ai`):
   ```bash
   git remote add origin https://github.com/ТВОЙ_ЮЗЕРНЕЙМ/coursegenie-metodiko.git
   git branch -M main
   git push -u origin main
   ```

3. **Деплой на Vercel:**
   - Открой: https://vercel.com/new
   - Выбери репозиторий `coursegenie-metodiko`
   - Нажми **"Import"**
   - Environment Variables уже внутри проекта!
   - Нажми **"Deploy"**
   - Жди 2 минуты
   - Получи ссылку!

---

### ШАГ 3: Протестируй! (30 секунд)

1. Открой ссылку от Vercel
2. Зарегистрируйся (Email + Пароль)
3. Зайди в Dashboard
4. Готово!

---

## 🆘 ЕСЛИ ЧТО-ТО НЕ ПОЛУЧАЕТСЯ

### Ошибка: "command not found: npm"

**Решение:**
1. Установи Node.js: https://nodejs.org
2. Скачай "LTS" версию
3. Установи
4. Перезапусти терминал
5. Попробуй снова

---

### Ошибка: "OPENAI_API_KEY not configured"

**Решение:**
1. В Vercel → твой проект → **Settings** → **Environment Variables**
2. Добавь:
   ```
   OPENAI_API_KEY
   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
   ```
3. **Deployments** → **Redeploy**

---

### Ошибка: База данных не подключается

**Решение:**
Пока используем SQLite (локальная БД внутри проекта).
После первого теста настроим PostgreSQL на Vercel (займёт 2 минуты).

---

## ❓ ВОПРОСЫ?

**Напиши мне:**
- Скриншот ошибки
- Что именно не получается
- Я помогу разобраться!

---

## 🎯 БЫСТРАЯ ШПАРГАЛКА

```bash
# 1. Установить Vercel CLI
npm install -g vercel

# 2. Перейти в папку проекта
cd coursegenie-ai

# 3. Залогиниться
vercel login

# 4. Деплой!
vercel --prod
```

**Готово! Получишь ссылку и можешь тестировать!** 🚀

---

## 📞 ЧТО ДАЛЬШЕ?

После того, как задеплоишь:

1. ✅ Пришли мне ссылку
2. ✅ Я проверю, всё ли работает
3. ✅ Дам рекомендации по тестированию
4. ✅ После теста — поможем перенести на твой аккаунт Vercel

---

**Поехали! Ты справишься!** 💪

**P.S.** Если застрянешь на любом шаге — просто напиши, и я помогу! 🙌
