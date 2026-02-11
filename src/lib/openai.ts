import OpenAI from 'openai';

// Инициализация OpenAI клиента
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Генерация адаптивных вопросов для распаковки автора
 * 
 * @param context - Контекст автора (предыдущие ответы, тип продукта и т.д.)
 * @param userResponses - Массив предыдущих ответов пользователя
 * @returns Следующий вопрос от ИИ с объяснением
 */
export async function generateNextQuestion(
  context: {
    productType?: string;
    targetAudience?: string;
    previousAnswers?: Array<{ question: string; answer: string }>;
  },
  section: string
) {
  const systemPrompt = `Ты — опытный методолог-эксперт, который помогает авторам создавать образовательные продукты.

Твоя задача: задавать АДАПТИВНЫЕ вопросы для полной распаковки автора.

МЕТОДОЛОГИИ, которые ты используешь:
- ADDIE (Analysis, Design, Development, Implementation, Evaluation)
- Таксономия Блума (6 уровней познавательной деятельности)
- Цикл Колба (Experiential Learning)
- Модель 4C/ID (Four-Component Instructional Design)
- 9 событий обучения Ганье
- Андрагогика (обучение взрослых)
- Gamification и микрообучение

ПРАВИЛА:
1. НЕ задавай вопросы ради вопросов — цель: понять ВСЁ, что может повлиять на создание продукта
2. Если автор — новичок → задавай больше уточняющих вопросов (50-60 вопросов)
3. Если опытный → задавай меньше (20-30 вопросов)
4. Задавай follow-up вопросы на основе ответов автора
5. Используй простой язык — автор НЕ эксперт в методологии
6. Объясняй ПОЧЕМУ ты задаёшь этот вопрос

ФОРМАТ ОТВЕТА:
{
  "question": "Сам вопрос на русском языке",
  "explanation": "Почему этот вопрос важен и как он поможет создать курс",
  "examples": ["Пример ответа 1", "Пример ответа 2"],
  "section": "Название блока (Распаковка, Ресурсы, Команда и т.д.)"
}

БЛОКИ РАСПАКОВКИ:
1. О себе (экспертность, опыт, достижения)
2. Пирамида Дилтса (окружение, поведение, способности, ценности, идентичность, миссия)
3. Продукт (тема, формат, объём)
4. Ресурсы (время, деньги, материалы)
5. Команда (кто поможет: дизайнер, видеомонтажер, маркетолог)
6. Форматы (курс, вебинар, марафон, сообщество, наставничество и т.д.)
7. Время (когда хочет запустить, сколько времени готов тратить)
8. Продажи (как планирует продавать, какая цель по доходу)

Сейчас ты работаешь с блоком: "${section}"
`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: `Предыдущие ответы автора:\n${JSON.stringify(context.previousAnswers, null, 2)}\n\nЗадай следующий вопрос для блока "${section}".`,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error('Пустой ответ от OpenAI');

    return JSON.parse(content);
  } catch (error) {
    console.error('Ошибка при генерации вопроса:', error);
    throw error;
  }
}

/**
 * Генерация структуры курса на основе ответов автора
 */
export async function generateCourseStructure(userResponses: Array<{ question: string; answer: string }>) {
  const systemPrompt = `Ты — методолог-эксперт, который создаёт структуру образовательных курсов.

На основе ответов автора создай ДЕТАЛЬНУЮ структуру курса:

ИСПОЛЬЗУЙ МЕТОДОЛОГИИ:
- Обратный дизайн (Backward Design): начинай с конечной цели
- Таксономию Блума: структурируй уроки от простого к сложному
- Chunking: разбивай информацию на модули по 3-5 уроков
- Практика после каждого блока теории

ФОРМАТЫ УРОКОВ:
- Видео (теория)
- Текст (дополнительные материалы)
- Задание (практика)
- Квиз (проверка знаний)
- Кейс (разбор реального примера)

ФОРМАТ ОТВЕТА (JSON):
{
  "courseTitle": "Название курса",
  "description": "Описание курса",
  "targetAudience": "Для кого этот курс",
  "duration": "8 недель",
  "format": "Онлайн-курс / Марафон / Наставничество",
  "goal": "Что получит ученик после курса",
  "modules": [
    {
      "title": "Название модуля",
      "description": "Описание",
      "order": 1,
      "lessons": [
        {
          "title": "Название урока",
          "type": "video / text / task / quiz",
          "content": "Краткое описание урока",
          "order": 1
        }
      ],
      "tasks": [
        {
          "title": "Название задания",
          "description": "Что нужно сделать"
        }
      ]
    }
  ]
}
`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: `Ответы автора:\n${JSON.stringify(userResponses, null, 2)}\n\nСоздай структуру курса.`,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error('Пустой ответ от OpenAI');

    return JSON.parse(content);
  } catch (error) {
    console.error('Ошибка при генерации структуры курса:', error);
    throw error;
  }
}

export default openai;
