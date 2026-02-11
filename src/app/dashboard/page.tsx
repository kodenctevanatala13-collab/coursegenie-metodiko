"use client";

import { BookOpen, Users, TrendingUp, Lightbulb, FileText, Rocket, Plus, ChevronRight } from "lucide-react";
import Link from "next/link";

// Моковые данные для примера (потом будут из базы данных)
const MOCK_USER = {
  name: "Алексей Иванов",
  email: "alex@example.com",
  subscription: "BASIC",
};

const STEPS = [
  {
    id: 1,
    title: "Распаковка",
    subtitle: "Ответьте на вопросы о вашей экспертизе",
    icon: Lightbulb,
    color: "from-burgundy to-burgundy-dark",
    progress: 0,
    href: "/dashboard/unpack",
  },
  {
    id: 2,
    title: "Аудитория",
    subtitle: "Определите идеального ученика",
    icon: Users,
    color: "from-gold to-gold-dark",
    progress: 0,
    href: "/dashboard/audience",
  },
  {
    id: 3,
    title: "Рынок",
    subtitle: "Проанализируйте конкурентов",
    icon: TrendingUp,
    color: "from-burgundy to-burgundy-dark",
    progress: 0,
    href: "/dashboard/market",
  },
  {
    id: 4,
    title: "Концепция",
    subtitle: "Сформируйте путь ученика от А до Б",
    icon: FileText,
    color: "from-gold to-gold-dark",
    progress: 0,
    href: "/dashboard/concept",
  },
  {
    id: 5,
    title: "Контент",
    subtitle: "Создайте структуру курса",
    icon: BookOpen,
    color: "from-burgundy to-burgundy-dark",
    progress: 0,
    href: "/dashboard/content",
  },
  {
    id: 6,
    title: "Запуск",
    subtitle: "Получите чек-листы и материалы",
    icon: Rocket,
    color: "from-gold to-gold-dark",
    progress: 0,
    href: "/dashboard/launch",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-white border-b border-cream-dark">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/dashboard" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-burgundy to-gold rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-charcoal">
                CourseGenie<span className="text-gold">.AI</span>
              </span>
            </Link>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-charcoal-light">{MOCK_USER.name}</span>
              <button className="w-10 h-10 bg-burgundy/10 rounded-full flex items-center justify-center text-burgundy font-semibold">
                {MOCK_USER.name.charAt(0)}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-charcoal mb-3">
            Добро пожаловать, {MOCK_USER.name}! 👋
          </h1>
          <p className="text-xl text-charcoal-light">
            Создайте свой первый курс за 6 простых шагов
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <Link
                key={step.id}
                href={step.href}
                className="card-premium p-6 hover:scale-105 transition-transform duration-200 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-charcoal/20">{step.id}</div>
                </div>

                <h3 className="text-xl font-semibold text-charcoal mb-2 group-hover:text-burgundy transition-colors">
                  {step.title}
                </h3>
                <p className="text-charcoal-light text-sm mb-4">{step.subtitle}</p>

                {/* Progress Bar */}
                <div className="progress-bar mb-3">
                  <div className="progress-fill" style={{ width: `${step.progress}%` }} />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-charcoal-light">{step.progress}% завершено</span>
                  <ChevronRight className="w-5 h-5 text-burgundy opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* My Courses Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-charcoal">Мои курсы</h2>
            <button className="flex items-center space-x-2 text-burgundy hover:text-burgundy-dark font-medium transition-colors">
              <Plus className="w-5 h-5" />
              <span>Создать курс</span>
            </button>
          </div>

          {/* Empty State */}
          <div className="card-premium p-12 text-center">
            <div className="w-20 h-20 bg-cream rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-10 h-10 text-charcoal-light" />
            </div>
            <h3 className="text-xl font-semibold text-charcoal mb-2">У вас пока нет курсов</h3>
            <p className="text-charcoal-light mb-6">
              Начните с первого шага — распаковки вашей экспертизы
            </p>
            <Link href="/dashboard/unpack" className="btn-burgundy inline-block">
              Начать создание →
            </Link>
          </div>
        </div>

        {/* Upgrade Banner (for Basic plan users) */}
        {MOCK_USER.subscription === "BASIC" && (
          <div className="mt-12 bg-gradient-to-r from-burgundy to-burgundy-dark rounded-xl p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">Получите помощь эксперта</h3>
                <p className="text-white/90">
                  Обновите план до Методолога и получите проверку курса + часовую консультацию
                </p>
              </div>
              <Link
                href="/dashboard/billing"
                className="bg-white text-burgundy hover:bg-cream px-6 py-3 rounded-lg font-medium transition-colors flex-shrink-0"
              >
                Узнать больше →
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
