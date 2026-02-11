import Link from "next/link";
import { ArrowLeft, Shield, AlertCircle, FileText, Users, Lock } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="border-b border-cream-dark bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center space-x-2 text-charcoal hover:text-burgundy transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Вернуться на главную</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="card-premium p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-charcoal mb-4">Договор оферты</h1>
            <p className="text-charcoal-light">
              Последнее обновление: Февраль 2026
            </p>
          </div>

          {/* Important Notice */}
          <div className="bg-gold/10 border-l-4 border-gold p-6 rounded-lg mb-8">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-gold-dark flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-charcoal mb-2">Важное уведомление</h3>
                <p className="text-charcoal-light text-sm">
                  CourseGenie.AI — это платформа-инструмент, использующая искусственный интеллект для помощи в создании образовательных продуктов. Весь контент, сгенерированный ИИ, требует проверки и редактирования пользователем.
                </p>
              </div>
            </div>
          </div>

          {/* Section 1: General */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <FileText className="w-6 h-6 text-burgundy" />
              <h2 className="text-2xl font-bold text-charcoal">1. Общие положения</h2>
            </div>
            <div className="space-y-4 text-charcoal-light">
              <p>
                <strong>1.1.</strong> Настоящий Договор публичной оферты (далее — «Договор») является официальным предложением ИП МЕТОДИКО (далее — «Исполнитель») любому физическому или юридическому лицу (далее — «Заказчик») заключить договор на оказание услуг по предоставлению доступа к веб-приложению CourseGenie.AI.
              </p>
              <p>
                <strong>1.2.</strong> Акцептом (принятием) условий настоящего Договора является факт регистрации Заказчика на платформе и/или оплата тарифного плана.
              </p>
              <p>
                <strong>1.3.</strong> Договор вступает в силу с момента его акцепта и действует до момента отказа одной из сторон от его исполнения.
              </p>
            </div>
          </section>

          {/* Section 2: Services */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-6 h-6 text-burgundy" />
              <h2 className="text-2xl font-bold text-charcoal">2. Предмет договора</h2>
            </div>
            <div className="space-y-4 text-charcoal-light">
              <p>
                <strong>2.1.</strong> Исполнитель предоставляет Заказчику доступ к веб-приложению CourseGenie.AI — программному обеспечению для создания образовательных продуктов с использованием технологий искусственного интеллекта.
              </p>
              <p>
                <strong>2.2.</strong> Услуги включают:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Доступ к функционалу платформы согласно выбранному тарифному плану</li>
                <li>Использование ИИ-ассистента для распаковки экспертизы</li>
                <li>Генерацию структуры курсов и образовательного контента</li>
                <li>Доступ к базе методологий и шаблонов</li>
                <li>Техническую поддержку (для тарифов «Куратор» и «Методолог»)</li>
                <li>Консультацию методолога (для тарифа «Методолог»)</li>
              </ul>
              <p>
                <strong>2.3.</strong> Исполнитель НЕ предоставляет:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Гарантии коммерческого успеха созданного образовательного продукта</li>
                <li>Услуги по маркетингу, продажам или продвижению курсов</li>
                <li>Техническую реализацию платформ для размещения курсов</li>
                <li>Юридические консультации по ведению образовательной деятельности</li>
              </ul>
            </div>
          </section>

          {/* Section 3: AI Content Disclaimer */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <AlertCircle className="w-6 h-6 text-burgundy" />
              <h2 className="text-2xl font-bold text-charcoal">3. Ограничение ответственности за контент ИИ</h2>
            </div>
            <div className="space-y-4 text-charcoal-light">
              <p>
                <strong>3.1.</strong> Контент, генерируемый искусственным интеллектом, носит рекомендательный характер и требует обязательной проверки, редактирования и адаптации Заказчиком.
              </p>
              <p>
                <strong>3.2.</strong> Исполнитель НЕ НЕСЁТ ОТВЕТСТВЕННОСТЬ за:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Точность, полноту и актуальность информации, сгенерированной ИИ</li>
                <li>Фактические ошибки в контенте, созданном ИИ</li>
                <li>Соответствие сгенерированного контента специфическим требованиям отрасли или профессии</li>
                <li>Нарушение авторских прав или интеллектуальной собственности третьих лиц при использовании сгенерированного контента</li>
                <li>Убытки, возникшие в результате использования контента без проверки и редактирования</li>
              </ul>
              <p>
                <strong>3.3.</strong> Заказчик самостоятельно несёт полную ответственность за:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Проверку и редактирование контента перед публикацией</li>
                <li>Соответствие финального контента законодательству РФ и международным нормам</li>
                <li>Качество образовательных материалов, предоставляемых конечным пользователям</li>
                <li>Соблюдение авторских прав при использовании сгенерированных материалов</li>
              </ul>
              <p>
                <strong>3.4.</strong> ИИ может допускать «галлюцинации» (генерацию недостоверной информации, представленной как факт). Заказчик обязуется проверять все утверждения, статистику и ссылки перед использованием.
              </p>
            </div>
          </section>

          {/* Section 4: Rights and Obligations */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Users className="w-6 h-6 text-burgundy" />
              <h2 className="text-2xl font-bold text-charcoal">4. Права и обязанности сторон</h2>
            </div>
            <div className="space-y-4 text-charcoal-light">
              <p>
                <strong>4.1. Права Заказчика:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Создавать неограниченное количество проектов в рамках тарифа</li>
                <li>Экспортировать и использовать созданные материалы в коммерческих целях</li>
                <li>Получать техническую поддержку согласно выбранному тарифу</li>
                <li>Расторгнуть договор в любой момент</li>
              </ul>
              <p>
                <strong>4.2. Обязанности Заказчика:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Своевременно оплачивать услуги согласно тарифу</li>
                <li>Не нарушать авторские права третьих лиц</li>
                <li>Не использовать платформу для создания контента, противоречащего законодательству</li>
                <li>Проверять и редактировать весь контент, сгенерированный ИИ</li>
                <li>Обеспечивать конфиденциальность своих данных доступа</li>
              </ul>
              <p>
                <strong>4.3. Права Исполнителя:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Изменять функционал платформы и улучшать её</li>
                <li>Приостановить доступ при нарушении условий Договора</li>
                <li>Изменять стоимость тарифов с уведомлением за 30 дней</li>
              </ul>
              <p>
                <strong>4.4. Обязанности Исполнителя:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Обеспечивать доступность платформы не менее 95% времени</li>
                <li>Предоставлять техническую поддержку согласно тарифу</li>
                <li>Обеспечивать конфиденциальность данных Заказчика</li>
                <li>Уведомлять о плановых технических работах за 24 часа</li>
              </ul>
            </div>
          </section>

          {/* Section 5: Payment */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <FileText className="w-6 h-6 text-burgundy" />
              <h2 className="text-2xl font-bold text-charcoal">5. Стоимость и порядок оплаты</h2>
            </div>
            <div className="space-y-4 text-charcoal-light">
              <p>
                <strong>5.1.</strong> Стоимость услуг определяется выбранным тарифным планом:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Базовый — $100/месяц</li>
                <li>Куратор — $150/месяц</li>
                <li>Методолог — $250/месяц</li>
              </ul>
              <p>
                <strong>5.2.</strong> Оплата производится ежемесячно авансом.
              </p>
              <p>
                <strong>5.3.</strong> При неоплате в срок доступ к платформе приостанавливается автоматически.
              </p>
              <p>
                <strong>5.4.</strong> Возврат средств возможен в течение 7 дней с момента первой оплаты при условии, что Заказчик не создал ни одного проекта.
              </p>
              <p>
                <strong>5.5.</strong> Частичный возврат за неиспользованный период не предусмотрен.
              </p>
            </div>
          </section>

          {/* Section 6: Privacy */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Lock className="w-6 h-6 text-burgundy" />
              <h2 className="text-2xl font-bold text-charcoal">6. Конфиденциальность</h2>
            </div>
            <div className="space-y-4 text-charcoal-light">
              <p>
                <strong>6.1.</strong> Исполнитель обязуется не разглашать информацию о проектах Заказчика третьим лицам.
              </p>
              <p>
                <strong>6.2.</strong> Данные Заказчика могут быть использованы для улучшения работы ИИ в обезличенном виде.
              </p>
              <p>
                <strong>6.3.</strong> Контент, загруженный Заказчиком, может обрабатываться сторонними API (OpenAI, Anthropic) в соответствии с их политиками конфиденциальности.
              </p>
              <p>
                <strong>6.4.</strong> Заказчик сохраняет полные права на созданный контент и материалы.
              </p>
            </div>
          </section>

          {/* Section 7: Termination */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <AlertCircle className="w-6 h-6 text-burgundy" />
              <h2 className="text-2xl font-bold text-charcoal">7. Расторжение договора</h2>
            </div>
            <div className="space-y-4 text-charcoal-light">
              <p>
                <strong>7.1.</strong> Заказчик может расторгнуть договор в любой момент, отменив подписку в личном кабинете.
              </p>
              <p>
                <strong>7.2.</strong> Исполнитель может расторгнуть договор при нарушении Заказчиком условий настоящего Договора.
              </p>
              <p>
                <strong>7.3.</strong> При расторжении договора доступ к платформе прекращается в последний день оплаченного периода.
              </p>
              <p>
                <strong>7.4.</strong> Экспортированные материалы остаются у Заказчика после расторжения договора.
              </p>
            </div>
          </section>

          {/* Section 8: Force Majeure */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-6 h-6 text-burgundy" />
              <h2 className="text-2xl font-bold text-charcoal">8. Форс-мажор</h2>
            </div>
            <div className="space-y-4 text-charcoal-light">
              <p>
                <strong>8.1.</strong> Стороны освобождаются от ответственности за неисполнение обязательств при наступлении обстоятельств непреодолимой силы.
              </p>
              <p>
                <strong>8.2.</strong> К форс-мажорным обстоятельствам относятся: DDoS-атаки, отказ сторонних API (OpenAI, Anthropic), законодательные запреты, стихийные бедствия.
              </p>
            </div>
          </section>

          {/* Section 9: Contact */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Users className="w-6 h-6 text-burgundy" />
              <h2 className="text-2xl font-bold text-charcoal">9. Реквизиты и контакты</h2>
            </div>
            <div className="space-y-4 text-charcoal-light">
              <p>
                <strong>Исполнитель:</strong> ИП МЕТОДИКО
              </p>
              <p>
                <strong>Email:</strong> support@coursegenie.ai
              </p>
              <p>
                <strong>Сайт:</strong> https://coursegenie.ai
              </p>
              <p className="text-sm pt-4 border-t border-cream-dark">
                Принимая условия настоящего Договора, Заказчик подтверждает, что полностью ознакомлен с его условиями, понимает их и принимает на себя все связанные с этим обязательства.
              </p>
            </div>
          </section>

          {/* Back Button */}
          <div className="mt-12 pt-8 border-t border-cream-dark">
            <Link 
              href="/" 
              className="btn-burgundy inline-flex items-center space-x-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Вернуться на главную</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
