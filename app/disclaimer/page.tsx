import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-8">Медицинский дисклеймер</h1>

        <div className="space-y-6 text-gray-600 dark:text-gray-400">
          <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-6 mb-8">
            <p className="text-red-900 dark:text-red-100 font-bold text-lg">
              ⚠️ Health Bar не ставит диагнозы и не заменяет консультацию врача. Все рекомендации носят
              информационный характер и должны обсуждаться с квалифицированным медицинским специалистом.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Не медицинское учреждение</h2>
            <p>
              Health Bar - это информационный сервис, а не медицинское учреждение. Мы не оказываем медицинских
              услуг и не являемся заменой врачу.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Информационные рекомендации</h2>
            <p>
              Все рекомендации, которые вы получаете через Health Bar, предназначены исключительно в информационных
              целях. Они не являются медицинским диагнозом или назначением.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              3. Обсуждение с врачом
            </h2>
            <p>
              Перед тем как начать любое лечение или изменить образ жизни на основе результатов Health Bar,
              обсудите это с вашим лечащим врачом.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              4. Срочные случаи
            </h2>
            <p>
              Если вы испытываете экстренные симптомы, позвоните в скорую помощь (103) или обратитесь в
              ближайшее медицинское учреждение. Не полагайтесь на Health Bar в срочных ситуациях.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5. Точность данных</h2>
            <p>
              Хотя мы стараемся быть точными, мы не гарантируем полноту или правильность всей информации. Всегда
              проверяйте информацию с независимыми источниками.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6. Личная ответственность</h2>
            <p>
              Вы несёте полную ответственность за решения, которые вы принимаете на основе информации из Health
              Bar. Компания не несёт ответственности за негативные последствия.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7. Беременность и лактация</h2>
            <p>
              Если вы беременны или кормите грудью, проконсультируйтесь с врачом перед использованием Health Bar
              и изменением образа жизни.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8. Дети</h2>
            <p>
              Health Bar предназначен для людей в возрасте 18+ лет. Для детей требуется консультация родителя и
              врача.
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
