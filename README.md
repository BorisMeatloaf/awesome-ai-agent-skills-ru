# Awesome AI Agent Skills (RU)

![Скиллов в базе](https://img.shields.io/badge/скиллов-100-2563eb) ![Категорий](https://img.shields.io/badge/категорий-10-0f766e) ![Обновлено](https://img.shields.io/badge/обновлено-10.12.2026-4b5563)

Открытый русскоязычный каталог проверенных навыков (`SKILL.md`) для ИИ-агентов: **Claude Code**, **OpenAI Codex**, **Cursor**, **Windsurf**, **Antigravity** и **Gemini CLI**.

> Интерактивный поиск, фильтры по агентам и подробные русскоязычные разборы сценариев доступны в каталоге [Нейро.PRO — Скиллы для ИИ-агентов](https://neyro.pro/skills). Готовый датасет лежит в [`data/skills.json`](./data/skills.json).

## Как установить любой скилл

```bash
npx skills add <owner/repo> --skill <skill-name>
```

## Категории

- [Разработка](#разработка) (41)
- [Дизайн и UI](#дизайн-и-ui) (12)
- [Маркетинг и тексты](#маркетинг-и-тексты) (12)
- [Тестирование и проверка](#тестирование-и-проверка) (9)
- [Работа ИИ-агентов](#работа-ии-агентов) (8)
- [Планирование](#планирование) (7)
- [Документы и таблицы](#документы-и-таблицы) (6)
- [Браузер и парсинг](#браузер-и-парсинг) (2)
- [Обучение и исследования](#обучение-и-исследования) (2)
- [Базы данных](#базы-данных) (1)

## Топ-10 по установкам

| Скилл | Категория | Установки | Команда установки | Что делает |
|---|---|---:|---|---|
| [**find-skills**](https://neyro.pro/skills/find-skills) ([repo](https://github.com/vercel-labs/skills)) | Работа ИИ-агентов | 3.21 млн | `npx skills add https://github.com/vercel-labs/skills --skill find-skills` | Подбирает готовые навыки для ИИ-агентов из реестра skills.sh по описанию задачи на обычном языке и сразу выдаёт команду установки. |
| [**grill-me**](https://neyro.pro/skills/grill-me) ([repo](https://github.com/mattpocock/skills)) | Планирование | 1.03 млн | `npx skills add https://github.com/mattpocock/skills --skill grill-me` | Проводит жёсткое интервью по вашей идее или ТЗ: находит скрытые допущения, противоречия и риски до написания первой строчки кода. |
| [**grill-with-docs**](https://neyro.pro/skills/grill-with-docs) ([repo](https://github.com/mattpocock/skills)) | Планирование | 880.7 тыс | `npx skills add https://github.com/mattpocock/skills --skill grill-with-docs` | Сверяет ваш план разработки с реальной кодовой базой и документацией проекта, выявляя нестыковки до старта реализации. |
| [**improve-codebase-architecture**](https://neyro.pro/skills/improve-codebase-architecture) ([repo](https://github.com/mattpocock/skills)) | Разработка | 846 тыс | `npx skills add https://github.com/mattpocock/skills --skill improve-codebase-architecture` | Анализирует архитектуру репозитория, находит жёстко связанные модули и предлагает поэтапный план безопасного рефакторинга. |
| [**frontend-design**](https://neyro.pro/skills/frontend-design) ([repo](https://github.com/anthropics/skills)) | Дизайн и UI | 844.1 тыс | `npx skills add https://github.com/anthropics/skills --skill frontend-design` | Проектирует выразительные веб-интерфейсы без шаблонных AI-градиентов: подбирает типографику, сетку, палитру и пишет готовый код. |
| [**tdd**](https://neyro.pro/skills/tdd) ([repo](https://github.com/mattpocock/skills)) | Разработка | 818.4 тыс | `npx skills add https://github.com/mattpocock/skills --skill tdd` | Внедряет разработку через тестирование (Red-Green-Refactor): агент сначала пишет падающий тест, затем минимальный код и только потом рефакто |
| [**agent-browser**](https://neyro.pro/skills/agent-browser) ([repo](https://github.com/vercel-labs/agent-browser)) | Браузер и парсинг | 771.2 тыс | `npx skills add https://github.com/vercel-labs/agent-browser --skill agent-browser` | Даёт ИИ-агенту управляемый headless-браузер для открытия страниц, кликов, заполнения форм, снятия скриншотов и проверки UI. |
| [**handoff**](https://neyro.pro/skills/handoff) ([repo](https://github.com/mattpocock/skills)) | Работа ИИ-агентов | 720.6 тыс | `npx skills add https://github.com/mattpocock/skills --skill handoff` | Формирует структурированную передачу контекста между чатами и агентами: фиксирует принятые решения, изменённые файлы и точный следующий шаг. |
| [**triage**](https://neyro.pro/skills/triage) ([repo](https://github.com/mattpocock/skills)) | Разработка | 711.3 тыс | `npx skills add https://github.com/mattpocock/skills --skill triage` | Проводит первичный разбор багов и GitHub Issues: проверяет полноту описания, ищет дубли, оценивает приоритет и предлагает следующий шаг. |
| [**prototype**](https://neyro.pro/skills/prototype) ([repo](https://github.com/mattpocock/skills)) | Разработка | 702.4 тыс | `npx skills add https://github.com/mattpocock/skills --skill prototype` | Собирает минимальный рабочий прототип ключевой механики без лишней инфраструктуры, чтобы быстро проверить гипотезу на практике. |

## Разработка

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**improve-codebase-architecture**](https://neyro.pro/skills/improve-codebase-architecture) | claude-code, codex, cursor | 846 тыс | `npx skills add https://github.com/mattpocock/skills --skill improve-codebase-architecture` | Анализирует архитектуру репозитория, находит жёстко связанные модули и предлагает поэтапный план безопасного рефакторинга. |
| [**tdd**](https://neyro.pro/skills/tdd) | claude-code, codex, cursor | 818.4 тыс | `npx skills add https://github.com/mattpocock/skills --skill tdd` | Внедряет разработку через тестирование (Red-Green-Refactor): агент сначала пишет падающий тест, затем минимальный код и только потом рефакторит. |
| [**triage**](https://neyro.pro/skills/triage) | claude-code, codex, cursor | 711.3 тыс | `npx skills add https://github.com/mattpocock/skills --skill triage` | Проводит первичный разбор багов и GitHub Issues: проверяет полноту описания, ищет дубли, оценивает приоритет и предлагает следующий шаг. |
| [**prototype**](https://neyro.pro/skills/prototype) | claude-code, codex, cursor | 702.4 тыс | `npx skills add https://github.com/mattpocock/skills --skill prototype` | Собирает минимальный рабочий прототип ключевой механики без лишней инфраструктуры, чтобы быстро проверить гипотезу на практике. |
| [**vercel-react-best-practices**](https://neyro.pro/skills/vercel-react-best-practices) | claude-code, codex, cursor | 682.7 тыс | `npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-best-practices` | Проверяет React и Next.js по стандартам инженеров Vercel: находит водопады запросов, тяжёлые бандлы и лишние ререндеры. |
| [**domain-modeling**](https://neyro.pro/skills/domain-modeling) | claude-code, codex, cursor | 546.9 тыс | `npx skills add https://github.com/mattpocock/skills --skill domain-modeling` | Помогает описать ключевые сущности, связи и бизнес-правила предметной области до проектирования таблиц БД и API-контрактов. |
| [**codebase-design**](https://neyro.pro/skills/codebase-design) | claude-code, codex, cursor | 530.5 тыс | `npx skills add https://github.com/mattpocock/skills --skill codebase-design` | Проектирует модульную структуру проекта до написания кода: определяет границы ответственности, интерфейсы и потоки данных. |
| [**diagnosing-bugs**](https://neyro.pro/skills/diagnosing-bugs) | claude-code, codex, cursor | 522.1 тыс | `npx skills add https://github.com/mattpocock/skills --skill diagnosing-bugs` | Проводит системную отладку ошибок: воспроизводит сбой, собирает факты из логов и кода и последовательно проверяет гипотезы вместо правок вслепую. |
| [**implement**](https://neyro.pro/skills/implement) | claude-code, codex, cursor | 475.8 тыс | `npx skills add https://github.com/mattpocock/skills --skill implement` | Берёт утверждённую спецификацию или план и последовательно превращает его в рабочий код с проверкой каждого этапа. |
| [**code-review**](https://neyro.pro/skills/code-review) | claude-code, codex, cursor | 464.9 тыс | `npx skills add https://github.com/mattpocock/skills --skill code-review` | Проводит придирчивое ревью diff и pull request: ищет логические ошибки, уязвимости, утечки и сложные для поддержки фрагменты. |
| [**resolving-merge-conflicts**](https://neyro.pro/skills/resolving-merge-conflicts) | claude-code, codex, cursor | 408.8 тыс | `npx skills add https://github.com/mattpocock/skills --skill resolving-merge-conflicts` | Аккуратно разбирает конфликты слияния в Git: сравнивает изменения обеих веток, объясняет смысл правок и помогает объединить их без потерь. |
| [**image-to-code**](https://neyro.pro/skills/image-to-code) | claude-code, codex, cursor | 257.4 тыс | `npx skills add https://github.com/leonxlnx/taste-skill --skill image-to-code` | Переводит скриншот, референс или макет интерфейса в чистый адаптивный код компонентов с правильной сеткой и состояниями. |
| [**systematic-debugging**](https://neyro.pro/skills/systematic-debugging) | claude-code, codex, cursor | 244.7 тыс | `npx skills add https://github.com/obra/superpowers --skill systematic-debugging` | Внедряет инженерный метод отладки из Superpowers: воспроизведение, сбор доказательств, проверка гипотезы и подтверждение фикса. |
| [**executing-plans**](https://neyro.pro/skills/executing-plans) | claude-code, codex, cursor | 200.2 тыс | `npx skills add https://github.com/obra/superpowers --skill executing-plans` | Последовательно выполняет готовый план разработки батчами по несколько задач с обязательной проверкой и отчётом после каждого блока. |
| [**web-artifacts-builder**](https://neyro.pro/skills/web-artifacts-builder) | claude-code, codex, cursor | 97.2 тыс | `npx skills add https://github.com/anthropics/skills --skill web-artifacts-builder` | Собирает многокомпонентные интерактивные веб-артефакты на React, Tailwind и shadcn/ui в один автономный HTML-бандл. |
| [**ponytail**](https://neyro.pro/skills/ponytail) | claude-code, codex, cursor | 48.9 тыс | `npx skills add https://github.com/dietrichgebert/ponytail --skill ponytail` | Удерживает ИИ-агента от оверинжиниринга: пресекает лишние абстракции, фабрики, обёртки и преждевременное усложнение кода. |
| [**requesting-code-review**](https://neyro.pro/skills/requesting-code-review) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/obra/superpowers --skill requesting-code-review` | Собирает точный контекст по коммитам (BASE_SHA..HEAD_SHA) и отправляет изменения на независимую проверку субагенту-ревьюеру. |
| [**finishing-a-development-branch**](https://neyro.pro/skills/finishing-a-development-branch) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/obra/superpowers --skill finishing-a-development-branch` | Безопасно завершает разработку ветки: прогоняет все тесты, проверяет git worktree, предлагает merge/PR и убирает временные артефакты. |
| [**using-git-worktrees**](https://neyro.pro/skills/using-git-worktrees) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/obra/superpowers --skill using-git-worktrees` | Создаёт изолированное рабочее дерево Git (worktree) для новой фичи, чтобы параллельные эксперименты агента не ломали основную ветку. |
| [**receiving-code-review**](https://neyro.pro/skills/receiving-code-review) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/obra/superpowers --skill receiving-code-review` | Учит агента критически проверять замечания с код-ревью по реальному коду, а не слепо соглашаться с ошибочными советами. |
| [**caveman-review**](https://neyro.pro/skills/caveman-review) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/JuliusBrussee/caveman --skill caveman-review` | Делает молниеносное код-ревью PR в формате «одна строка на замечание»: точная строка, суть проблемы и конкретный фикс. |
| [**caveman-commit**](https://neyro.pro/skills/caveman-commit) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/JuliusBrussee/caveman --skill caveman-commit` | Генерирует точные сообщения коммитов в формате Conventional Commits без воды, эмодзи и лишних AI-приписок. |
| [**deploy-to-vercel**](https://neyro.pro/skills/deploy-to-vercel) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/vercel-labs/agent-skills --skill deploy-to-vercel` | Безопасно проверяет конфигурацию, связывает репозиторий и выкатывает preview-деплой приложения на платформу Vercel. |
| [**vercel-optimize**](https://neyro.pro/skills/vercel-optimize) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-optimize` | Анализирует проект на Vercel и снижает счета за хостинг: находит лишние вызовы Serverless-функций, неоптимальные изображения и промахи кэша. |
| [**remotion-best-practices**](https://neyro.pro/skills/remotion-best-practices) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/remotion-dev/skills --skill remotion-best-practices` | Официальный роутер-скилл Remotion: помогает создавать программные видеоролики, анимации и рендеринг на React и TypeScript. |
| [**react-view-transitions**](https://neyro.pro/skills/react-view-transitions) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/vercel-labs/agent-skills --skill react-view-transitions` | Внедряет нативные плавные переходы между страницами и состояниями в React и Next.js через View Transition API без тяжёлых библиотек. |
| [**composition-patterns**](https://neyro.pro/skills/composition-patterns) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/vercel-labs/agent-skills --skill composition-patterns` | Учит агента проектировать масштабируемые React-компоненты: избавляться от десятков boolean-пропсов через compound components и контекст. |
| [**claude-api**](https://neyro.pro/skills/claude-api) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/anthropics/skills --skill claude-api` | Официальный справочник Anthropic по Claude API и SDK: актуальные модели, streaming, tool use, adaptive thinking и prompt caching. |
| [**react-native-skills**](https://neyro.pro/skills/react-native-skills) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/vercel-labs/agent-skills --skill react-native-skills` | Набор правил Vercel для быстрых мобильных приложений на React Native и Expo: оптимизация списков, Reanimated и нативные модули. |
| [**remotion-captions**](https://neyro.pro/skills/remotion-captions) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/remotion-dev/skills --skill remotion-captions` | Транскрибирует аудио/видео, импортирует .srt и настраивает динамическую анимацию субтитров в стиле TikTok/Reels в Remotion. |
| [**expo-data-fetching**](https://neyro.pro/skills/expo-data-fetching) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/expo/skills --skill expo-data-fetching` | Проектирует надёжную работу с сетью в Expo: TanStack Query, кэширование, оффлайн-режим, состояния загрузки/ошибок и expo/fetch. |
| [**durable-objects**](https://neyro.pro/skills/durable-objects) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/cloudflare/skills --skill durable-objects` | Проектирует stateful-сервисы на Cloudflare Durable Objects: WebSockets, RPC-методы, встроенный SQLite, будильники (alarms) и шардирование. |
| [**expo-router**](https://neyro.pro/skills/expo-router) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/expo/skills --skill expo-router` | Настраивает файловую навигацию Expo Router: группы маршрутов, нативные табы (NativeTabs), модальные шторки и поиск в шапке. |
| [**eas-app-stores**](https://neyro.pro/skills/eas-app-stores) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/expo/skills --skill eas-app-stores` | Настраивает сборку и публикацию iOS/Android приложений в TestFlight, App Store и Google Play через Expo Application Services (EAS). |
| [**wrangler**](https://neyro.pro/skills/wrangler) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/cloudflare/skills --skill wrangler` | Управляет деплоем, секретами, окружениями (staging/prod), превью-ветками и ресурсами Cloudflare через Wrangler CLI без ошибок синтаксиса. |
| [**nextjs-on-cloudflare**](https://neyro.pro/skills/nextjs-on-cloudflare) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/cloudflare/skills --skill nextjs-on-cloudflare` | Запускает и переносит приложения Next.js (App Router, RSC) на Cloudflare Workers через современный стек vinext на базе Vite. |
| [**eas-update**](https://neyro.pro/skills/eas-update) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/expo/skills --skill eas-update` | Настраивает мгновенные OTA-обновления JavaScript и стилей в Expo-приложениях через EAS Update в обход долгой модерации сторов. |
| [**modern-python**](https://neyro.pro/skills/modern-python) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/trailofbits/skills --skill modern-python` | Переводит Python-проекты на современный стек инструментов: uv вместо pip/Poetry, ruff для линтинга, ty для типов и PEP 723/735. |
| [**stripe-best-practices**](https://neyro.pro/skills/stripe-best-practices) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/stripe/ai --skill stripe-best-practices` | Официальный скилл Stripe по интеграции платежей: выбор Checkout vs Payment Element, подписки, вебхуки, Stripe Tax и песочницы. |
| [**better-auth-best-practices**](https://neyro.pro/skills/better-auth-best-practices) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/better-auth/skills --skill better-auth-best-practices` | Настраивает современную TypeScript-авторизацию через Better Auth: сессии, адаптеры Drizzle/Prisma, OAuth, 2FA и переменные окружения. |
| [**workers-best-practices**](https://neyro.pro/skills/workers-best-practices) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/cloudflare/skills --skill workers-best-practices` | Официальные стандарты разработки на Cloudflare Workers: стриминг тел запросов, наблюдаемость, ctx.waitUntil и защита от утечек состояния. |

## Дизайн и UI

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**frontend-design**](https://neyro.pro/skills/frontend-design) | claude-code, codex, cursor | 844.1 тыс | `npx skills add https://github.com/anthropics/skills --skill frontend-design` | Проектирует выразительные веб-интерфейсы без шаблонных AI-градиентов: подбирает типографику, сетку, палитру и пишет готовый код. |
| [**web-design-guidelines**](https://neyro.pro/skills/web-design-guidelines) | claude-code, codex, cursor | 599.3 тыс | `npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines` | Проводит UI/UX-аудит веб-интерфейса: проверяет доступность (a11y), адаптивность, контраст, формы и микротексты по современным гайдлайнам. |
| [**design-taste-frontend**](https://neyro.pro/skills/design-taste-frontend) | claude-code, codex, cursor | 432.3 тыс | `npx skills add https://github.com/leonxlnx/taste-skill --skill design-taste-frontend` | Прокачивает визуальный вкус фронтенда: убирает визуальный шум, выравнивает сетку, контраст, отступы и делает экран аккуратным. |
| [**ui-ux-pro-max**](https://neyro.pro/skills/ui-ux-pro-max) | claude-code, codex, cursor | 340.1 тыс | `npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max` | Генерирует продуманную UI/UX-систему с нуля: подбирает палитру, типографические пары, сетку и паттерны компонентов под нишу продукта. |
| [**brandkit**](https://neyro.pro/skills/brandkit) | claude-code, codex, cursor | 262.5 тыс | `npx skills add https://github.com/leonxlnx/taste-skill --skill brandkit` | Формирует единый брендбук проекта: фиксирует фирменные цвета, шрифты, стиль иллюстраций и tone of voice для всех материалов. |
| [**impeccable**](https://neyro.pro/skills/impeccable) | claude-code, codex, cursor | 258 тыс | `npx skills add https://github.com/pbakaus/impeccable --skill impeccable` | Проводит придирчивый дизайн-аудит готового интерфейса: вычищает визуальный мусор, выравнивает микродетали и повышает читаемость. |
| [**theme-factory**](https://neyro.pro/skills/theme-factory) | claude-code, codex, cursor | 81.5 тыс | `npx skills add https://github.com/anthropics/skills --skill theme-factory` | Подбирает готовую визуальную тему (палитру и шрифтовые пары) и применяет её ко всему документу, презентации или веб-странице. |
| [**shadcn**](https://neyro.pro/skills/shadcn) | claude-code, codex, cursor | 40.6 тыс | `npx skills add https://github.com/shadcn-ui/ui --skill shadcn` | Учит ИИ-агента правильно работать с компонентами shadcn/ui: соблюдать актуальный CLI, композицию, токены темы и доступность. |
| [**canvas-design**](https://neyro.pro/skills/canvas-design) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/anthropics/skills --skill canvas-design` | Создаёт оригинальные постеры, обложки и графические композиции в форматах PNG и PDF через проработку визуальной философии. |
| [**algorithmic-art**](https://neyro.pro/skills/algorithmic-art) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/anthropics/skills --skill algorithmic-art` | Создаёт интерактивное генеративное искусство на p5.js с полями шума, системами частиц и управляемыми параметрами. |
| [**expo-native-ui**](https://neyro.pro/skills/expo-native-ui) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/expo/skills --skill expo-native-ui` | Помогает создавать по-настоящему нативный мобильный интерфейс в Expo: системные цвета, контролы iOS/Android, SF Symbols и safe area. |
| [**brand-guidelines**](https://neyro.pro/skills/brand-guidelines) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/anthropics/skills --skill brand-guidelines` | Применяет официальную палитру, типографику и визуальные стандарты бренда к документам, презентациям и веб-артефактам. |

## Маркетинг и тексты

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**seo-audit**](https://neyro.pro/skills/seo-audit) | claude-code, codex, cursor | 198.8 тыс | `npx skills add https://github.com/coreyhaines31/marketingskills --skill seo-audit` | Проводит технический и контентный SEO-аудит сайта: проверяет метатеги, структуру заголовков, перелинковку, индексацию и точки роста трафика. |
| [**copywriting**](https://neyro.pro/skills/copywriting) | claude-code, codex, cursor | 190.7 тыс | `npx skills add https://github.com/coreyhaines31/marketingskills --skill copywriting` | Пишет конверсионные тексты для лендингов, email-цепочек и рекламы: выстраивает оффер, аргументацию, отработку возражений и CTA. |
| [**programmatic-seo**](https://neyro.pro/skills/programmatic-seo) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill programmatic-seo` | Проектирует масштабируемые SEO-каталоги, страницы сравнений и интеграций без риска попасть под фильтр за «тонкий» шаблонный контент. |
| [**ab-testing**](https://neyro.pro/skills/ab-testing) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill ab-testing` | Проектирует статистически корректные A/B-тесты: формулирует гипотезу, считает размер выборки, длительность и оценивает итоги без подгонки. |
| [**schema**](https://neyro.pro/skills/schema-seo) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill schema` | Внедряет и валидирует микроразметку Schema.org (JSON-LD) для товаров, статей, отзывов и приложений по актуальным правилам Google. |
| [**site-architecture**](https://neyro.pro/skills/site-architecture) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill site-architecture` | Проектирует информационную архитектуру сайта: иерархию разделов, ЧПУ-структуру URL, навигацию, перелинковку и план редиректов. |
| [**ai-seo**](https://neyro.pro/skills/ai-seo) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill ai-seo` | Настраивает GEO/AEO-оптимизацию сайта, чтобы ваш продукт и статьи цитировались в ответах ChatGPT, Perplexity, Claude и AI Overviews. |
| [**cro**](https://neyro.pro/skills/cro) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill cro` | Анализирует посадочные страницы, тарифы и формы с точки зрения конверсии (CRO) и предлагает правки с максимальным влиянием на заявки. |
| [**copy-editing**](https://neyro.pro/skills/copy-editing) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill copy-editing` | Редактирует и сжимает готовые тексты за 7 проходов (Seven Sweeps): вычищает AI-штампы, канцелярит и лишние придаточные конструкции. |
| [**onboarding**](https://neyro.pro/skills/onboarding-cro) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill onboarding` | Сокращает путь нового пользователя до «aha-момента» в первую сессию: убирает лишние туры, проектирует пустые состояния и чеклисты. |
| [**cold-email**](https://neyro.pro/skills/cold-email) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill cold-email` | Пишет короткие B2B-письма для холодного аутрича, которые звучат как живое сообщение от коллеги и проходят спам-фильтры. |
| [**pricing**](https://neyro.pro/skills/pricing-strategy) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/coreyhaines31/marketingskills --skill pricing` | Помогает выстроить тарифную сетку SaaS и ИИ-сервисов: выбор value metric, упаковка планов, триалы, freemium и повышение чека. |

## Тестирование и проверка

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**verification-before-completion**](https://neyro.pro/skills/verification-before-completion) | claude-code, codex, cursor | 197.1 тыс | `npx skills add https://github.com/obra/superpowers --skill verification-before-completion` | Запрещает агенту отчитываться о готовности задачи без свежего вывода команд проверки: тестов, линтера, типов и сборки. |
| [**webapp-testing**](https://neyro.pro/skills/webapp-testing) | claude-code, codex, cursor | 148 тыс | `npx skills add https://github.com/anthropics/skills --skill webapp-testing` | Проводит сквозное тестирование веб-приложений через Playwright: запускает сценарии, проверяет DOM, логи консоли и делает скриншоты. |
| [**sharp-edges**](https://neyro.pro/skills/sharp-edges) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/trailofbits/skills --skill sharp-edges` | Выявляет «острые углы» в API и конфигах: опасные значения по умолчанию, хрупкие параметры и интерфейсы, провоцирующие ошибки безопасности. |
| [**differential-review**](https://neyro.pro/skills/differential-review) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/trailofbits/skills --skill differential-review` | Проводит аудит безопасности коммитов и PR: оценивает радиус поражения (blast radius), проверяет git blame и наличие тестов на изменения. |
| [**audit-context-building**](https://neyro.pro/skills/audit-context-building) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/trailofbits/skills --skill audit-context-building` | Составляет глубокое досье незнакомого кода перед аудитом: фиксирует допущения, гарантии, инварианты и связи функций. |
| [**codeql**](https://neyro.pro/skills/codeql) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/trailofbits/skills --skill codeql` | Проводит глубокий межпроцедурный taint-анализ потоков данных через GitHub CodeQL для 9 языков (TS/JS, Python, Go, Java, C++, Rust). |
| [**semgrep**](https://neyro.pro/skills/semgrep) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/trailofbits/skills --skill semgrep` | Запускает аудит безопасности кода через Semgrep: автоматически определяет языки, подключает правила Trail of Bits и собирает отчёт SARIF. |
| [**supply-chain-risk-auditor**](https://neyro.pro/skills/supply-chain-risk-auditor) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/trailofbits/skills --skill supply-chain-risk-auditor` | Аудирует зависимости (npm, PyPI, Go) в lock-файлах на известные CVE, заброшенные репозитории, риски мейнтейнеров и install-скрипты. |
| [**playwright-best-practices**](https://neyro.pro/skills/playwright-best-practices) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/currents-dev/playwright-best-practices-skill --skill playwright-best-practices` | Учит писать стабильные E2E, API и визуальные тесты на Playwright без flaky-падений: локаторы, Page Object Model, моки и CI. |

## Работа ИИ-агентов

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**find-skills**](https://neyro.pro/skills/find-skills) | claude-code, codex, cursor | 3.21 млн | `npx skills add https://github.com/vercel-labs/skills --skill find-skills` | Подбирает готовые навыки для ИИ-агентов из реестра skills.sh по описанию задачи на обычном языке и сразу выдаёт команду установки. |
| [**handoff**](https://neyro.pro/skills/handoff) | claude-code, codex, cursor | 720.6 тыс | `npx skills add https://github.com/mattpocock/skills --skill handoff` | Формирует структурированную передачу контекста между чатами и агентами: фиксирует принятые решения, изменённые файлы и точный следующий шаг. |
| [**skill-creator**](https://neyro.pro/skills/skill-creator) | claude-code, codex, cursor | 369.4 тыс | `npx skills add https://github.com/anthropics/skills --skill skill-creator` | Помогает спроектировать и упаковать собственный скилл в формате SKILL.md с правильным триггером, примерами и структурой. |
| [**subagent-driven-development**](https://neyro.pro/skills/subagent-driven-development) | claude-code, codex, cursor | 193.2 тыс | `npx skills add https://github.com/obra/superpowers --skill subagent-driven-development` | Оркестрирует разработку через субагентов: на каждую задачу плана запускается свежий исполнитель с последующим ревью результата. |
| [**mcp-builder**](https://neyro.pro/skills/mcp-builder) | claude-code, codex, cursor | 109.8 тыс | `npx skills add https://github.com/anthropics/skills --skill mcp-builder` | Помогает разработать качественный MCP-сервер (Model Context Protocol) на TypeScript или Python для подключения внешних API и БД к ИИ. |
| [**dispatching-parallel-agents**](https://neyro.pro/skills/dispatching-parallel-agents) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/obra/superpowers --skill dispatching-parallel-agents` | Запускает параллельных субагентов на 2+ независимые задачи без общего состояния, экономя время и сохраняя чистый контекст. |
| [**caveman**](https://neyro.pro/skills/caveman) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/JuliusBrussee/caveman --skill caveman` | Убирает воду и вежливые обороты из ответов ИИ-агента, сокращая расход выходных токенов примерно на 65% при сохранении всех технических фактов. |
| [**caveman-compress**](https://neyro.pro/skills/caveman-compress) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/JuliusBrussee/caveman --skill caveman-compress` | Сжимает длинные файлы инструкций (CLAUDE.md, AGENTS.md, todo-листы) для экономии входных токенов с сохранением резервной копии. |

## Планирование

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**grill-me**](https://neyro.pro/skills/grill-me) | claude-code, codex, cursor | 1.03 млн | `npx skills add https://github.com/mattpocock/skills --skill grill-me` | Проводит жёсткое интервью по вашей идее или ТЗ: находит скрытые допущения, противоречия и риски до написания первой строчки кода. |
| [**grill-with-docs**](https://neyro.pro/skills/grill-with-docs) | claude-code, codex, cursor | 880.7 тыс | `npx skills add https://github.com/mattpocock/skills --skill grill-with-docs` | Сверяет ваш план разработки с реальной кодовой базой и документацией проекта, выявляя нестыковки до старта реализации. |
| [**wayfinder**](https://neyro.pro/skills/wayfinder) | claude-code, codex, cursor | 432.6 тыс | `npx skills add https://github.com/mattpocock/skills --skill wayfinder` | Разбивает масштабную разработку на связанные этапы и ведёт единую карту проекта, чтобы не терять зависимости между длинными сессиями. |
| [**to-spec**](https://neyro.pro/skills/to-spec) | claude-code, codex, cursor | 421.6 тыс | `npx skills add https://github.com/mattpocock/skills --skill to-spec` | Превращает сырые заметки и обсуждения в чёткое техническое задание: фиксирует цели, ограничения, граничные случаи и критерии приёмки. |
| [**to-tickets**](https://neyro.pro/skills/to-tickets) | claude-code, codex, cursor | 414.3 тыс | `npx skills add https://github.com/mattpocock/skills --skill to-tickets` | Нарезает крупную спецификацию на атомарные задачи (тикеты) с понятным контекстом, зависимостями и критериями готовности (DoD). |
| [**brainstorming**](https://neyro.pro/skills/brainstorming) | claude-code, codex, cursor | 347.7 тыс | `npx skills add https://github.com/obra/superpowers --skill brainstorming` | Структурирует мозговой штурм до написания кода: уточняет ограничения, предлагает несколько альтернатив и помогает выбрать лучший путь. |
| [**writing-plans**](https://neyro.pro/skills/writing-plans) | claude-code, codex, cursor | 236.4 тыс | `npx skills add https://github.com/obra/superpowers --skill writing-plans` | Составляет детализированный план реализации с точными путями файлов, кодом проверок и короткими шагами для безошибочного выполнения. |

## Документы и таблицы

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**pptx**](https://neyro.pro/skills/pptx) | claude-code, codex, cursor | 213 тыс | `npx skills add https://github.com/anthropics/skills --skill pptx` | Создаёт, редактирует и оформляет презентации PowerPoint (.pptx) через программную генерацию слайдов, схем и аккуратной вёрстки. |
| [**pdf**](https://neyro.pro/skills/pdf) | claude-code, codex, cursor | 188.9 тыс | `npx skills add https://github.com/anthropics/skills --skill pdf` | Извлекает данные, объединяет, заполняет формы и программно генерирует PDF-документы с сохранением точной вёрстки страниц. |
| [**docx**](https://neyro.pro/skills/docx) | claude-code, codex, cursor | 181.2 тыс | `npx skills add https://github.com/anthropics/skills --skill docx` | Программно создаёт и редактирует документы Word (.docx): управляет стилями, таблицами, списками, колонтитулами и историей правок. |
| [**xlsx**](https://neyro.pro/skills/xlsx) | claude-code, codex, cursor | 161.8 тыс | `npx skills add https://github.com/anthropics/skills --skill xlsx` | Создаёт и анализирует таблицы Excel (.xlsx): прописывает живые формулы, условное форматирование, сводки и диаграммы. |
| [**doc-coauthoring**](https://neyro.pro/skills/doc-coauthoring) | claude-code, codex, cursor | 80.8 тыс | `npx skills add https://github.com/anthropics/skills --skill doc-coauthoring` | Выстраивает пошаговое соавторство над документами: помогает собрать контекст, согласовать структуру и отшлифовать текст без потери смысла. |
| [**internal-comms**](https://neyro.pro/skills/internal-comms) | claude-code, codex, cursor | Новый | `npx skills add https://github.com/anthropics/skills --skill internal-comms` | Помогает писать корпоративные статус-апдейты, 3P-отчёты, отчёты об инцидентах, рассылки для команды и внутренние FAQ. |

## Браузер и парсинг

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**agent-browser**](https://neyro.pro/skills/agent-browser) | claude-code, codex, cursor | 771.2 тыс | `npx skills add https://github.com/vercel-labs/agent-browser --skill agent-browser` | Даёт ИИ-агенту управляемый headless-браузер для открытия страниц, кликов, заполнения форм, снятия скриншотов и проверки UI. |
| [**browser-use**](https://neyro.pro/skills/browser-use) | claude-code, codex, cursor | 93.2 тыс | `npx skills add https://github.com/browser-use/browser-use --skill browser-use` | Подключает автономный ИИ-браузер к сайтам: находит данные, заполняет многошаговые формы и работает со сложными веб-интерфейсами. |

## Обучение и исследования

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**teach**](https://neyro.pro/skills/teach) | claude-code, codex, cursor | 576.5 тыс | `npx skills add https://github.com/mattpocock/skills --skill teach` | Превращает ИИ-агента в терпеливого ментора: объясняет сложную тему по шагам под ваш уровень и закрепляет материал мини-задачами. |
| [**research**](https://neyro.pro/skills/research) | claude-code, codex, cursor | 425.1 тыс | `npx skills add https://github.com/mattpocock/skills --skill research` | Проводит глубокое исследование кодовой базы, документации и истории изменений до начала работы, собирая подтверждённые факты. |

## Базы данных

| Скилл | Агенты | Установки | Команда установки | Описание |
|---|---|---:|---|---|
| [**supabase-postgres-best-practices**](https://neyro.pro/skills/supabase-postgres-best-practices) | claude-code, codex, cursor | 382 тыс | `npx skills add https://github.com/supabase/agent-skills --skill supabase-postgres-best-practices` | Проверяет схему PostgreSQL, SQL-запросы, индексы и политики RLS по официальным рекомендациям команды Supabase. |

---

Список синхронизируется автоматически раз в неделю из открытого API каталога [Нейро.PRO](https://neyro.pro/skills). Предложить новый скилл можно через [Issue](./CONTRIBUTING.md).
