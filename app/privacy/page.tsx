import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-8">Политика конфиденциальности</h1>

        <div className="space-y-6 text-gray-600 dark:text-gray-400">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Введение</h2>
            <p>
              Health Bar ("Компания") уважает вашу конфиденциальность. Эта политика объясняет, как мы собираем,
              используем и защищаем ваши данные.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Собираемые данные</h2>
            <p>Мы собираем следующие типы данных:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Личные данные: имя, дата рождения, город</li>
              <li>Медицинские данные: результаты анализов, биомаркеры</li>
              <li>Технические данные: IP-адрес, тип браузера</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Использование данных</h2>
            <p>Мы используем ваши данные для:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Предоставления услуг</li>
              <li>Улучшения нашего продукта</li>
              <li>Соответствия законам</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Защита данных</h2>
            <p>
              Мы используем банковский уровень шифрования (TLS 1.3) для защиты ваших данных. Все медицинские
              данные хранятся в зашифрованном виде.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5. Ваши права</h2>
            <p>Вы имеете право:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Запросить доступ к своим данным</li>
              <li>Исправить неточные данные</li>
              <li>Удалить свой аккаунт и данные</li>
              <li>Возражать против обработки данных</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6. Контакты</h2>
            <p>
              Если у вас есть вопросы о конфиденциальности, свяжитесь с нами:
              <a href="mailto:privacy@healthbar.kz" className="text-primary hover:underline">
                {' '}
                privacy@healthbar.kz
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
