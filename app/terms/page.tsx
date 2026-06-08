import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-8">Условия использования</h1>

        <div className="space-y-6 text-gray-600 dark:text-gray-400">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Соглашение</h2>
            <p>
              Используя Health Bar, вы соглашаетесь с этими условиями. Если вы не согласны, пожалуйста, не
              используйте наш сервис.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Лицензия использования</h2>
            <p>
              Мы предоставляем вам неисключительную лицензию на использование Health Bar для личных целей.
              Вы не можете копировать, модифицировать или распространять наш сервис без разрешения.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Пользовательская ответственность</h2>
            <p>Вы несёте ответственность за:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Точность предоставленной информации</li>
              <li>Конфиденциальность учётных данных</li>
              <li>Соответствие применимым законам</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Ограничение ответственности</h2>
            <p>
              Health Bar предоставляется "как есть". Мы не даём гарантий относительно безошибочности или
              безперебойности сервиса.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5. Отмена подписки</h2>
            <p>
              Вы можете отменить подписку в любой момент. Оплата не возвращается, но ваш доступ будет
              деактивирован немедленно.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6. Медицинский дисклеймер</h2>
            <p>
              Health Bar не ставит диагнозы и не заменяет консультацию врача. Всегда обсуждайте результаты с
              квалифицированным медицинским специалистом.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7. Изменение условий</h2>
            <p>
              Мы можем изменять эти условия в любой момент. Ваше дальнейшее использование сервиса означает
              принятие новых условий.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8. Контакты</h2>
            <p>
              Вопросы о условиях? Свяжитесь с нами:
              <a href="mailto:legal@healthbar.kz" className="text-primary hover:underline">
                {' '}
                legal@healthbar.kz
              </a>
            </p>
          </section>

          <section>
            <p className="text-sm text-gray-500">Последнее обновление: 2024-06-08</p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  )
}
