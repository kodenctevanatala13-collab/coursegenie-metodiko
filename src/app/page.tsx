import Link from "next/link";
import { ArrowRight, Lightbulb, Rocket, Users, CheckCircle, BookOpen } from "lucide-react";
import { LogoLight } from "@/components/Logo";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header / Navigation */}
      <header className="border-b border-cream-dark bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <LogoLight />
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-charcoal-light hover:text-burgundy transition-colors">
                Возможности
              </a>
              <a href="#how-it-works" className="text-charcoal-light hover:text-burgundy transition-colors">
                Как работает
              </a>
              <a href="#pricing" className="text-charcoal-light hover:text-burgundy transition-colors">
                Тарифы
              </a>
            </nav>
            
            {/* CTA Buttons */}
            <div className="flex items-center space-x-4">
              <Link 
                href="/auth/signin" 
                className="text-burgundy hover:text-burgundy-dark font-medium transition-colors"
              >
                Вход
              </Link>
              <Link 
                href="/auth/signup" 
                className="btn-burgundy"
              >
                Начать →
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gold/10 text-gold-dark font-medium mb-6">
              <Rocket className="w-4 h-4" />
              <span>Умный конструктор курсов на основе ИИ</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-charcoal mb-6 leading-tight">
              Создавайте профессиональные курсы{" "}
              <span className="text-burgundy">за 2 недели</span>{" "}
              вместо 2 месяцев
            </h1>
            
            <p className="text-xl text-charcoal-light mb-8 leading-relaxed">
              Превратите вашу экспертизу в готовый образовательный продукт с помощью 
              проверенных методологий и умного ИИ-ассистента
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
              <Link 
                href="/auth/signup" 
                className="btn-burgundy text-lg px-8 py-4 w-full sm:w-auto flex items-center justify-center space-x-2"
              >
                <span>Начать создавать</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a 
                href="#how-it-works" 
                className="btn-outline text-lg px-8 py-4 w-full sm:w-auto"
              >
                Как это работает
              </a>
            </div>
            
            <div className="flex items-center justify-center space-x-6 text-sm text-charcoal-light">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold" />
                <span>Без опыта в методологии</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold" />
                <span>Пошаговый процесс</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold" />
                <span>Проверенные методики</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-charcoal mb-4">
              Всё необходимое для создания курса
            </h2>
            <p className="text-xl text-charcoal-light max-w-2xl mx-auto">
              Платформа ведёт вас от идеи до готового продукта по проверенной методологии
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="card-premium p-8">
              <div className="w-14 h-14 bg-burgundy/10 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-7 h-7 text-burgundy" />
              </div>
              <h3 className="text-2xl font-semibold text-charcoal mb-3">
                Умная распаковка экспертизы
              </h3>
              <p className="text-charcoal-light leading-relaxed">
                ИИ задаёт правильные вопросы, анализирует ответы и формирует концепцию 
                вашего курса на основе ваших знаний
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="card-premium p-8">
              <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-gold-dark" />
              </div>
              <h3 className="text-2xl font-semibold text-charcoal mb-3">
                Анализ аудитории и рынка
              </h3>
              <p className="text-charcoal-light leading-relaxed">
                Определите идеального ученика, проанализируйте конкурентов и 
                найдите свою уникальность
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="card-premium p-8">
              <div className="w-14 h-14 bg-burgundy/10 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7 text-burgundy" />
              </div>
              <h3 className="text-2xl font-semibold text-charcoal mb-3">
                Генерация структуры и контента
              </h3>
              <p className="text-charcoal-light leading-relaxed">
                Получите готовую структуру курса с модулями, уроками и заданиями 
                по проверенным методикам обучения
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-charcoal mb-4">
              Как создать курс за 6 шагов
            </h2>
            <p className="text-xl text-charcoal-light max-w-2xl mx-auto">
              Простой и понятный процесс от идеи до запуска
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              { num: "1", title: "Распаковка", desc: "Ответьте на вопросы о вашей экспертизе, ресурсах и целях" },
              { num: "2", title: "Аудитория", desc: "Определите идеального ученика и его боли" },
              { num: "3", title: "Рынок", desc: "Проанализируйте конкурентов и найдите УТП" },
              { num: "4", title: "Концепция", desc: "Сформируйте путь ученика от А до Б" },
              { num: "5", title: "Контент", desc: "Создайте структуру курса и ТЗ для команды" },
              { num: "6", title: "Запуск", desc: "Получите чек-листы и материалы для продажи" },
            ].map((step, idx) => (
              <div key={idx} className="card-premium p-6 flex items-center space-x-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-burgundy to-gold rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                  {step.num}
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-charcoal mb-1">{step.title}</h4>
                  <p className="text-charcoal-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-charcoal mb-4">
              Выберите свой тариф
            </h2>
            <p className="text-xl text-charcoal-light max-w-2xl mx-auto">
              Все тарифы включают полный доступ ко всем функциям
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Basic Plan */}
            <div className="card-premium p-8">
              <h3 className="text-2xl font-bold text-charcoal mb-2">Базовый</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-burgundy">$100</span>
                <span className="text-charcoal-light">/мес</span>
              </div>
              <ul className="space-y-3 mb-8">
                {["Безлимитные курсы", "Все 6 шагов создания", "ИИ-ассистент", "Экспорт в PDF", "База методологий"].map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal-light">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup?plan=basic" className="btn-outline w-full text-center">
                Выбрать план
              </Link>
            </div>
            
            {/* Curator Plan */}
            <div className="card-premium p-8 border-2 border-burgundy relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-burgundy text-white rounded-full text-sm font-medium">
                Популярный
              </div>
              <h3 className="text-2xl font-bold text-charcoal mb-2">Куратор</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-burgundy">$150</span>
                <span className="text-charcoal-light">/мес</span>
              </div>
              <ul className="space-y-3 mb-8">
                {["Всё из Базового", "ИИ-ассистент поддержки", "Пошаговые инструкции", "Приоритетные ответы"].map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal-light">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup?plan=curator" className="btn-burgundy w-full text-center">
                Выбрать план
              </Link>
            </div>
            
            {/* Methodologist Plan */}
            <div className="card-premium p-8">
              <h3 className="text-2xl font-bold text-charcoal mb-2">Методолог</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-burgundy">$250</span>
                <span className="text-charcoal-light">/мес</span>
              </div>
              <ul className="space-y-3 mb-8">
                {["Всё из Куратора", "Проверка курса экспертом", "1 часовая консультация", "Персональные рекомендации"].map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal-light">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup?plan=methodologist" className="btn-outline w-full text-center">
                Выбрать план
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <LogoLight />
            </div>
            
            <div className="flex items-center space-x-6">
              <Link href="/terms" className="text-sm text-gray-400 hover:text-gold transition-colors">
                Договор оферты
              </Link>
              <span className="text-sm text-gray-400">
                © 2026 CourseGenie.AI. Все права защищены.
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
