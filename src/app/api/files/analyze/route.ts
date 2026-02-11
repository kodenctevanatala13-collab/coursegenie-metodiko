import { NextRequest, NextResponse } from 'next/server';
import { OpenAI } from 'openai';
import { PrismaClient } from '@prisma/client';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const { fileId, fileContent, fileName, fileType, userPlan } = await req.json();

    if (!fileContent || !fileName) {
      return NextResponse.json(
        { error: 'File content and name are required' },
        { status: 400 }
      );
    }

    // OpenAI API Key check
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    // Определяем глубину анализа
    const isDeepAnalysis = userPlan === 'CURATOR' || userPlan === 'METHODOLOGIST';

    // Подготовка контента для анализа
    const preparedContent = prepareContentForAnalysis(fileContent, isDeepAnalysis);

    // Строим промпт
    const prompt = buildAnalysisPrompt(preparedContent, fileName, fileType, userPlan);

    // Call OpenAI with response_format for JSON
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: isDeepAnalysis ? 3000 : 1500,
      response_format: { type: 'json_object' }
    });

    const analysisText = completion.choices[0]?.message?.content || '{}';
    
    // Парсим JSON-ответ
    let parsedAnalysis;
    try {
      parsedAnalysis = JSON.parse(analysisText);
    } catch (e) {
      console.error('JSON Parse Error:', e);
      parsedAnalysis = { summary: analysisText, recommendations: [] };
    }

    // Сохраняем анализ в базу данных
    if (fileId) {
      await prisma.uploadedFile.update({
        where: { id: fileId },
        data: {
          summary: parsedAnalysis.summary || '',
          deepAnalysis: parsedAnalysis.deepAnalysis || '',
          keyTopics: JSON.stringify(parsedAnalysis.keyTopics || []),
          targetAudience: parsedAnalysis.targetAudience || '',
          difficultyLevel: parsedAnalysis.difficultyLevel || '',
          recommendations: JSON.stringify(parsedAnalysis.recommendations || []),
          usageIdeas: JSON.stringify(parsedAnalysis.usageIdeas || []),
          risks: JSON.stringify(parsedAnalysis.risks || []),
        },
      });
    }

    if (userPlan === 'BASIC') {
      return NextResponse.json({
        summary: parsedAnalysis.summary || '',
        keyTopics: parsedAnalysis.keyTopics || [],
        suitableFor: parsedAnalysis.suitableFor || '',
        recommendations: parsedAnalysis.recommendations || []
      });
    } else {
      return NextResponse.json({
        summary: parsedAnalysis.summary || '',
        deepAnalysis: parsedAnalysis.deepAnalysis || '',
        keyInsights: parsedAnalysis.keyInsights || [],
        targetAudience: parsedAnalysis.targetAudience || '',
        difficultyLevel: parsedAnalysis.difficultyLevel || '',
        recommendations: parsedAnalysis.recommendations || [],
        usageIdeas: parsedAnalysis.usageIdeas || [],
        risks: parsedAnalysis.risks || []
      });
    }

  } catch (error: any) {
    console.error('Analysis API Error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to analyze file',
        details: error.message 
      },
      { status: 500 }
    );
  }
}

/**
 * Подготовка контента для анализа
 * Базовый план: берём начало, середину, конец (~500 слов)
 * Глубокий анализ: берём до 8000 слов
 */
function prepareContentForAnalysis(content: string, isDeepAnalysis: boolean): string {
  const words = content.split(/\s+/);
  const totalWords = words.length;

  if (isDeepAnalysis) {
    // Глубокий анализ: до 8000 слов
    const maxWords = 8000;
    if (totalWords <= maxWords) {
      return content;
    }
    // Берём начало (70%) и конец (30%)
    const beginning = words.slice(0, Math.floor(maxWords * 0.7)).join(' ');
    const end = words.slice(-Math.floor(maxWords * 0.3)).join(' ');
    return `${beginning}\n\n[... пропущена средняя часть для экономии токенов ...]\n\n${end}`;
  } else {
    // Умный summary: начало + середина + конец (~500 слов)
    if (totalWords <= 500) {
      return content;
    }
    const beginning = words.slice(0, 200).join(' ');
    const middle = words.slice(Math.floor(totalWords / 2) - 100, Math.floor(totalWords / 2) + 100).join(' ');
    const end = words.slice(-100).join(' ');
    return `${beginning}\n\n[...средняя часть...]\n\n${middle}\n\n[...конец документа...]\n\n${end}`;
  }
}

function buildAnalysisPrompt(content: string, fileName: string, fileType: string, userPlan: string): string {
  // БАЗОВЫЙ ПЛАН: Умный summary
  if (userPlan === 'BASIC') {
    return `Ты — методолог образования. Проанализируй этот фрагмент файла "${fileName}" и дай краткое, но информативное резюме.

**Фрагмент файла:**
${content}

**Твоя задача:**
1. Опиши основное содержание (3-5 предложений)
2. Выдели ключевые темы и концепции
3. Укажи, для какого типа образовательного продукта этот материал может быть полезен
4. Дай 2-3 конкретные рекомендации, как использовать этот материал в курсе

**Формат ответа (JSON):**
{
  "summary": "Краткое описание содержания",
  "keyTopics": ["Тема 1", "Тема 2", "Тема 3"],
  "suitableFor": "Тип продукта (курс/тренинг/мастермайнд и т.д.)",
  "recommendations": [
    "Рекомендация 1",
    "Рекомендация 2",
    "Рекомендация 3"
  ]
}`;
  }
  
  // КУРАТОР/МЕТОДОЛОГ: Глубокий анализ
  else {
    return `Ты — опытный методолог образования с экспертизой в создании онлайн-курсов, тренингов и образовательных программ. Сделай глубокий профессиональный анализ этого материала.

**Файл:** ${fileName}
**Содержание:**
${content}

---

**Твоя задача — провести детальный методический анализ:**

1. **СОДЕРЖАНИЕ И СТРУКТУРА**
   - Основная тема и подтемы
   - Логика изложения
   - Полнота раскрытия темы
   - Качество структуры

2. **ОБРАЗОВАТЕЛЬНАЯ ЦЕННОСТЬ**
   - Целевая аудитория этого материала
   - Уровень сложности (начальный/средний/продвинутый)
   - Практическая применимость
   - Методологии и подходы (если есть)

3. **ИСПОЛЬЗОВАНИЕ В КУРСЕ**
   - В какой модуль/блок курса лучше встроить
   - Можно ли использовать как есть или нужна переработка
   - Какой формат лучше (урок, доп. материал, практическое задание, чек-лист)
   - Что добавить для усиления образовательного эффекта

4. **КОНКРЕТНЫЕ РЕКОМЕНДАЦИИ**
   - 3-5 пошаговых рекомендаций по внедрению в курс
   - Какие части использовать в приоритете
   - Что нужно адаптировать или дополнить
   - С какими другими материалами скомбинировать

5. **РИСКИ И ОГРАНИЧЕНИЯ**
   - Что может быть непонятно студентам
   - Какие пробелы нужно заполнить
   - Нужны ли дополнительные пояснения

**Формат ответа (JSON):**
{
  "summary": "Краткое резюме (2-3 предложения)",
  "deepAnalysis": "Детальный анализ по всем 5 пунктам выше (структурированный текст)",
  "keyInsights": ["Инсайт 1", "Инсайт 2", "Инсайт 3"],
  "targetAudience": "Описание ЦА",
  "difficultyLevel": "начальный/средний/продвинутый",
  "recommendations": [
    "Рекомендация 1 с конкретными шагами",
    "Рекомендация 2",
    "Рекомендация 3",
    "Рекомендация 4",
    "Рекомендация 5"
  ],
  "usageIdeas": [
    { "module": "Название модуля", "format": "Урок/Задание/Чек-лист", "description": "Как использовать" },
    { "module": "Другой модуль", "format": "Формат", "description": "Описание" }
  ],
  "risks": ["Риск 1", "Риск 2"]
}`;
  }
}
