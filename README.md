# Health Bar MVP

Полнофункциональная платформа здоровья для Казахстана. Персональное отслеживание биомаркеров, врачебная проверка и персональные рекомендации.

## 🎯 Функции

### Публичный сайт
- **Home** - привлекательная главная страница с героем, преимуществами, ценами и FAQ
- **How It Works** - пошаговое описание процесса
- **Biomarkers** - каталог 150+ биомаркеров с фильтрацией
- **Pricing** - три тарифа + таблица сравнения + add-ons
- **FAQ** - часто задаваемые вопросы
- **Legal Pages** - Privacy, Terms, Disclaimer

### Аутентификация
- Mock JWT-based authentication
- 2-step регистрация (ФИО → Email/пароль)
- Защита dashboard от неавторизованного доступа

### Личный кабинет (Dashboard)
- **Overview** - Health Score, последний тест, ключевые показатели
- **Biomarkers** - таблица/карточки результатов с фильтрацией и поиском
- **Action Plan** - персональный план с категориями (питание, сон, тренировки, добавки, медицина)
- **Reports** - экспорт данных и скачивание PDF
- **Add-ons** - дополнительные услуги (генетический тест, спортивная панель, longevity и т.д.)
- **Profile** - редактирование информации и управление данными

## 🛠️ Технологический стек

- **Frontend**: Next.js 14+, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion, Lucide Icons
- **Components**: shadcn/ui components, custom UI kit
- **Forms**: React Hook Form + Zod validation
- **Data Viz**: Recharts
- **State**: React hooks, localStorage (mock persistence)

## 📁 Структура проекта

```
health-bar/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── signup/
│   ├── dashboard/
│   │   ├── biomarkers/
│   │   ├── action-plan/
│   │   ├── reports/
│   │   ├── add-ons/
│   │   ├── profile/
│   │   ├── layout.tsx
│   │   └── page.tsx (overview)
│   ├── pricing/
│   ├── biomarkers/
│   ├── how-it-works/
│   ├── faq/
│   ├── privacy/ terms/ disclaimer/
│   ├── layout.tsx
│   ├── page.tsx (home)
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── HealthScore.tsx
│   ├── StatusBadge.tsx
│   ├── BiomarkerCard.tsx
│   ├── PricingCard.tsx
│   ├── FAQAccordion.tsx
│   └── ...
├── lib/
│   └── utils.ts
├── data/
│   ├── mock.ts (users, biomarkers, pricing, labs, add-ons)
│   └── mock-results.ts (test results, action plans, reviews)
├── types/
│   └── index.ts
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── postcss.config.js
└── .env.local.example
```

## 🚀 Быстрый старт

### Установка

```bash
# Клонируем репозиторий
git clone https://github.com/yourusername/health-bar.git
cd health-bar

# Устанавливаем зависимости
npm install

# Копируем переменные окружения
cp .env.local.example .env.local
```

### Разработка

```bash
# Запускаем dev-сервер
npm run dev
```

Приложение будет доступно на [http://localhost:3000](http://localhost:3000)

### Тестирование

**Демо учётные данные для входа:**
- Email: `user@healthbar.kz`
- Пароль: `demo123`

## 📊 Mock данные

Приложение поставляется с полным набором mock-данных:

- **10 пользователей** с разными профилями
- **150+ биомаркеров** из 16 категорий
- **17 базовых анализов** с результатами
- **3 тарифа** (Essential, Advanced, Executive)
- **5 add-ons** (Genetic, Sports, Longevity, Hormones, CardioRisk)
- **3 лаборатории** (Астана, Алматы, Шымкент)
- **20+ действий в плане** с приоритетами
- **Врачебные комментарии** для отклонений

## 🎨 Дизайн

### Цветовая система
- **Primary**: #0ea5e9 (Cyan)
- **Optimal**: #10b981 (Green)
- **Attention**: #f59e0b (Amber)
- **Risk**: #ef4444 (Red)
- **Unknown**: #9ca3af (Gray)

### Главный UI элемент
**Health Bar Score** - визуальная шкала здоровья (0-100) с цветным градиентом, вдохновлённая игровым health bar

## 📱 Responsive Design

- ✅ Mobile-first approach
- ✅ Все компоненты работают на мобильных устройствах
- ✅ Flexbox и CSS Grid для layout
- ✅ Touch-friendly buttons и inputs

## 🔐 Безопасность и приватность

- ✅ Medical Disclaimer на каждой странице
- ✅ Согласие на обработку персональных данных
- ✅ Согласие на обработку медицинских данных
- ✅ Privacy Policy и Terms of Use
- ✅ Возможность скачать и удалить данные
- ✅ Все данные в localStorage (для MVP)

## 🔌 Интеграции (заготовки для реальной реализации)

### Платежные системы
Комментарии для подключения:
- Kaspi Pay
- Halyk Bank
- Freedom Pay

### Лаборатории
Структура для API интеграции с партнёрскими лабораториями

### Врачебная система
Mock Doctor Review Panel готов для подключения системы управления врачами

## 📈 Масштабирование

Для production:

1. Подключить реальную базу данных (Supabase PostgreSQL)
2. Реализовать backend API (Next.js API routes)
3. Интегрировать платежи (Kaspi Pay, Halyk)
4. Подключить лаборатории через API
5. Добавить систему управления врачами
6. Настроить email уведомления
7. Добавить двухфакторную аутентификацию
8. Настроить CDN для изображений и отчётов

## 📝 Лицензия

MIT

## 👨‍💻 Команда

Health Bar MVP v0.1.0 — создано для демонстрации инвесторам и пользователям

---

**Важно:** Health Bar не ставит диагнозы и не заменяет консультацию врача. Все рекомендации носят информационный характер и должны обсуждаться с квалифицированным медицинским специалистом.
