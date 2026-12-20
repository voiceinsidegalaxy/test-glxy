// ============================================
// МОДУЛЬ 02: ПОДГОТОВКА ПРОЕКТА
// Файл: modules/module02/data.js
// ============================================

const MODULE02_DATA = {
  ru: {
    moduleName: "Модуль 02",
    moduleTitle: "Подготовка проекта",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Шаблон проекта",
        body: "Каждый новый проект начинается с шаблона<br>Правильный шаблон экономит часы рутины и задаёт стандарт качества<br>Он должен содержать настроенные шины, маршрутизацию и базовые плагины<br><br>Без шаблона ты каждый раз тратишь время на создание групп вокала<br>И рискуешь забыть про важные этапы обработки<br>Шаблон — это твоя страховка от ошибок",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;opacity:0.7;border-radius:8px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;opacity:0.4;border-radius:8px;"></div><div class="dyn-bar-label">Ad-lib</div></div></div>`,
        question: "Зачем нужен шаблон проекта?",
        options: ["Чтобы проект выглядел красиво", "Для экономии времени и стандартизации", "Это требование лейбла"],
        correct: 1,
        solution: "Создай шаблон с готовыми шинами Lead, Double, Ad-lib<br>Добавь туда любимый тюнер и де-эссер по умолчанию<br>Сохраняй его как Template в своей DAW"
      },
      {
        title: "Маршрутизация шин",
        body: "Все дорожки вокала должны идти в общую шину (Vocal Bus)<br>Это позволяет обрабатывать весь вокал единым компрессором или EQ<br>Также шина нужна для сайдчейна и параллельной обработки<br><br>Если вести обработку только на отдельных треках<br>Вокал будет звучать разрозненно и не соберётся в миксе<br>Шина — это клей для всех слоёв",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">VOCAL BUS</div></div></div>`,
        question: "Куда должны отправляться все вокальные треки?",
        options: ["На мастер-шину напрямую", "В общую вокальную шину", "В отдельную реверберацию"],
        correct: 1,
        solution: "Создай группу Vocal Bus и отправь туда все вокальные треки<br>На шину повесь лёгкий компрессор (2:1, медленная атака)<br>Это даст вокалу единство и плотность"
      },
      {
        title: "Цветовое кодирование",
        body: "В большом проекте легко запутаться в дорожках<br>Цветовая система помогает мгновенно ориентироваться<br>Принятый стандарт: Lead — красный, Double — синий, Ad-lib — зелёный<br><br>FX-дорожки (реверб, дилей) обычно фиолетовые<br>Инструменты — свои цвета, не пересекающиеся с вокалом<br>Это особенно важно при работе с чужими проектами",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:4px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#007AFF;border-radius:4px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#34C759;border-radius:4px;"></div><div class="dyn-bar-label">Ad-lib</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#AF52DE;border-radius:4px;"></div><div class="dyn-bar-label">FX</div></div></div>`,
        question: "Какой цвет обычно используют для Lead-вокала?",
        options: ["Синий", "Красный", "Зелёный"],
        correct: 1,
        solution: "Используй единую цветовую систему во всех проектах<br>Lead — красный, Double — синий, Ad-lib — зелёный, FX — фиолетовый<br>Это ускоряет навигацию в 2-3 раза"
      },
      {
        title: "Именование дорожек",
        body: "Названия типа 'Audio 1', 'Track 5' — путь к хаосу<br>Каждая дорожка должна иметь понятное имя<br>Lead_Vox, Double_L, Double_R, Harmony_High, Ad-lib_Chorus<br><br>При работе с несколькими инженерами это критично<br>Неправильное имя = потерянный час на поиск нужного трека<br>Правило: если имя не понятно через 3 месяца — оно плохое",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Lead_Vox</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_R</div></div></div>`,
        question: "Как правильно назвать дорожку с основным вокалом?",
        options: ["Audio 1", "Lead_Vox", "Track 5"],
        correct: 1,
        solution: "Используй префикс типа: Lead_, Double_, Harm_, Adlib_, FX_<br>Добавляй суффиксы _L, _R для стерео-пар<br>Избегай пробелов и спецсимволов в именах"
      },
      {
        title: "Sample Rate и Bit Depth",
        body: "Стандарт индустрии: 44.1 kHz / 24 bit<br>44.1 kHz покрывает весь слышимый диапазон (до 22 кГц)<br>24 bit даёт 144 dB динамического диапазона — с запасом<br><br>96 kHz и 32-bit float нужны только при сложной обработке<br>Для финального релиза всё равно конвертируют в 44.1/16<br>Работай в том формате, в котором записан исходник",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">44.1</div><div class="plat-bar" style="height:60px;background:#FFD700;"></div><div class="plat-name">kHz</div></div><div class="plat-item"><div class="plat-val">24</div><div class="plat-bar" style="height:80px;background:#FFD700;"></div><div class="plat-name">bit</div></div></div>`,
        question: "Какой стандарт индустрии для вокальной записи?",
        options: ["96 kHz / 32 bit", "44.1 kHz / 24 bit", "22 kHz / 16 bit"],
        correct: 1,
        solution: "Работай в 44.1 kHz / 24 bit по умолчанию<br>Повышай sample rate только при pitch-shifting и time-stretching<br>Финальный экспорт — 44.1 kHz / 16 bit для стриминга"
      },
      {
        title: "Gain Staging при импорте",
        body: "Перед началом сведения проверь уровни всех дорожек<br>Пики вокала должны быть около -12...-6 dBFS<br>Если запись слишком тихая — подними gain, а не fader<br><br>Слишком горячий сигнал на входе плагинов = искажения<br>Слишком тихий = шум и потеря разрешения<br>Правильный gain staging — фундамент чистого микса",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:65%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dBFS</span><span class="mid">-12 dBFS</span><span>-60 dBFS</span></div></div>`,
        question: "На каком уровне должны быть пики вокала перед сведением?",
        options: ["Около 0 dBFS", "Около -12...-6 dBFS", "Около -40 dBFS"],
        correct: 1,
        solution: "Используй trim/gain плагин на каждом треке<br>Целься в -12 dBFS RMS, пики до -6 dBFS<br>Это даст headroom для обработки и мастеринга"
      },
      {
        title: "Организация сессии",
        body: "Правильная структура проекта экономит часы<br>Группируй дорожки по типам: Lead, Harmony, FX<br>Используй папки (Folder Tracks) для сворачивания<br><br>Отключай неиспользуемые треки (Disable/Freeze)<br>Это снижает нагрузку на CPU и ускоряет работу<br>Чистая сессия = ясный ум = лучшие решения",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">LEAD<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">HARM<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>▼</div></div></div>`,
        question: "Зачем группировать дорожки в папки?",
        options: ["Для красоты", "Для навигации и снижения нагрузки на CPU", "Это требование DAW"],
        correct: 1,
        solution: "Создай папки: Lead, Harmony, Ad-lib, FX<br>Сворачивай неактивные группы<br>Freeze треки с тяжёлыми плагинами"
      },
      {
        title: "Backup и версионирование",
        body: "Проекты ломаются, файлы повреждаются, DAW зависает<br>Сохраняй копию проекта перед каждым крупным изменением<br>Используй Save As с номером версии: Project_v01, v02, v03<br><br>Облачный бэкап (Dropbox, iCloud) спасает от потери диска<br>Никогда не работай с единственным файлом проекта<br>Правило: если файл не имеет копии — его не существует",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v01</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v02</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v03</div></div></div>`,
        question: "Как правильно сохранять версии проекта?",
        options: ["Перезаписывать один файл", "Save As с номером версии", "Только в облако"],
        correct: 1,
        solution: "Сохраняй новую версию перед каждым крупным изменением<br>Используй формат ProjectName_v01, v02, v03<br>Дублируй в облако минимум раз в день"
      },
      {
        title: "Чек-лист перед сведением",
        body: `Перед началом сведения пройдись по чек-листу<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Все треки импортированы и названы<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Gain staging проверен<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Шины настроены<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Референс загружен<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Бэкап создан<br><br>Пропуск любого пункта = проблемы позже<br>Чек-лист занимает 5 минут, экономит часы<br>Распечатай его и держи рядом с монитором`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Tracks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Gain</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Bus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Ref</div></div></div>`,
        question: "Что нужно сделать перед началом сведения?",
        options: ["Сразу крутить EQ", "Пройтись по чек-листу", "Позвать инженера"],
        correct: 1,
        solution: "Распечатай чек-лист и используй каждый раз<br>Tracks → Gain → Bus → Ref → Backup<br>5 минут подготовки экономят часы исправлений"
      },
      {
        title: "Настройка мониторинга",
        body: "Перед сведением проверь мониторы и наушники<br>Убедись, что левый и правый каналы сбалансированы<br>Проверь фазу: моно-сигнал должен звучать по центру<br><br>Громкость мониторинга — 75-80 dB SPL<br>Слишком тихо — не слышишь деталей<br>Слишком громко — устаёшь и принимаешь плохие решения",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">75 dB</div></div></div>`,
        question: "Какая оптимальная громкость мониторинга?",
        options: ["Максимальная", "75-80 dB SPL", "Едва слышно"],
        correct: 1,
        solution: "Купи SPL-метр (или приложение)<br>Держи уровень 75-80 dB при сведении<br>Проверяй баланс L/R розовым шумом"
      },
      {
        title: "Референс в проекте",
        body: "Загрузи 2-3 референс-трека прямо в сессию<br>Выровняй их громкость по LUFS с твоим миксом<br>Сравнивай каждые 15-20 минут<br><br>Без референса мозг адаптируется к ошибкам<br>Ты перестаёшь замечать дисбаланс<br>Референс — это компас в океане решений",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "Зачем загружать референс прямо в проект?",
        options: ["Для вдохновения", "Для быстрого сравнения без переключения окон", "Это не нужно"],
        correct: 1,
        solution: "Загрузи референс на отдельный трек<br>Выровняй громкость по LUFS<br>Переключайся между ним и миксом каждые 15 минут"
      },
      {
        title: "Плейлист и структура",
        body: "Разбей вокал на логические секции: Verse, Chorus, Bridge<br>Используй маркеры (Markers) в DAW для навигации<br>Это ускоряет работу и помогает видеть структуру<br><br>При большом количестве дублей используй плейлисты<br>Comping становится проще, когда видишь все дубли<br>Структура = контроль над проектом",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Verse</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Chorus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Bridge</div></div></div>`,
        question: "Зачем использовать маркеры в DAW?",
        options: ["Для красоты", "Для быстрой навигации по структуре", "Это не нужно"],
        correct: 1,
        solution: "Поставь маркеры на начало каждой секции<br>Назови их: V1, C1, V2, C2, Bridge, Outro<br>Используй горячие клавиши для перехода между маркерами"
      },
      {
        title: "Финальная проверка перед стартом",
        body: "Перед началом сведения сделай финальный прогон<br>Прослушай весь вокал от начала до конца<br>Отметь проблемные места: клиппинг, шум, артефакты<br><br>Запиши заметки: что требует внимания<br>Это твоя дорожная карта на ближайшие часы<br>Без плана ты будешь метаться между задачами",
        visual: `<div class="timer-badge">PRE-CHECK</div>`,
        question: "Что сделать перед началом сведения?",
        options: ["Сразу начать с EQ", "Прослушать весь вокал и сделать заметки", "Позвонить артисту"],
        correct: 1,
        solution: "Выдели 15-20 минут на полный прогон<br>Запиши проблемные места с тайм-кодами<br>Составь план: сначала чистка, потом баланс, потом эффекты"
      }
    ]
  },
  en: {
    moduleName: "Module 02",
    moduleTitle: "Project Setup",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "Project Template",
        body: "Every new project starts with a template<br>A proper template saves hours of routine and sets a quality standard<br>It should contain configured buses, routing, and basic plugins<br><br>Without a template, you spend time creating vocal groups every time<br>And risk forgetting important processing stages<br>A template is your insurance against mistakes",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;opacity:0.7;border-radius:8px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;opacity:0.4;border-radius:8px;"></div><div class="dyn-bar-label">Ad-lib</div></div></div>`,
        question: "Why do you need a project template?",
        options: ["To make the project look nice", "To save time and standardize", "It's a label requirement"],
        correct: 1,
        solution: "Create a template with ready Lead, Double, Ad-lib buses<br>Add your favorite tuner and de-esser by default<br>Save it as a Template in your DAW"
      },
      {
        title: "Bus Routing",
        body: "All vocal tracks should go to a common bus (Vocal Bus)<br>This allows processing all vocals with a single compressor or EQ<br>The bus is also needed for sidechain and parallel processing<br><br>If you only process individual tracks<br>The vocal will sound disjointed and won't come together in the mix<br>The bus is the glue for all layers",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">VOCAL BUS</div></div></div>`,
        question: "Where should all vocal tracks be sent?",
        options: ["Directly to the master bus", "To a common vocal bus", "To a separate reverb"],
        correct: 1,
        solution: "Create a Vocal Bus group and send all vocal tracks there<br>Put a light compressor on the bus (2:1, slow attack)<br>This gives the vocal unity and density"
      },
      {
        title: "Color Coding",
        body: "In a large project, it's easy to get lost in tracks<br>A color system helps you navigate instantly<br>Accepted standard: Lead — red, Double — blue, Ad-lib — green<br><br>FX tracks (reverb, delay) are usually purple<br>Instruments have their own colors, not overlapping with vocals<br>This is especially important when working with other people's projects",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:4px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#007AFF;border-radius:4px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#34C759;border-radius:4px;"></div><div class="dyn-bar-label">Ad-lib</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#AF52DE;border-radius:4px;"></div><div class="dyn-bar-label">FX</div></div></div>`,
        question: "What color is usually used for Lead vocal?",
        options: ["Blue", "Red", "Green"],
        correct: 1,
        solution: "Use a single color system across all projects<br>Lead — red, Double — blue, Ad-lib — green, FX — purple<br>This speeds up navigation 2-3 times"
      },
      {
        title: "Track Naming",
        body: "Names like 'Audio 1', 'Track 5' are a path to chaos<br>Every track should have a clear name<br>Lead_Vox, Double_L, Double_R, Harmony_High, Ad-lib_Chorus<br><br>When working with multiple engineers, this is critical<br>Wrong name = lost hour searching for the right track<br>Rule: if the name isn't clear in 3 months — it's bad",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Lead_Vox</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_R</div></div></div>`,
        question: "How should you name the main vocal track?",
        options: ["Audio 1", "Lead_Vox", "Track 5"],
        correct: 1,
        solution: "Use prefixes like: Lead_, Double_, Harm_, Adlib_, FX_<br>Add suffixes _L, _R for stereo pairs<br>Avoid spaces and special characters in names"
      },
      {
        title: "Sample Rate and Bit Depth",
        body: "Industry standard: 44.1 kHz / 24 bit<br>44.1 kHz covers the entire audible range (up to 22 kHz)<br>24 bit gives 144 dB of dynamic range — with headroom<br><br>96 kHz and 32-bit float are only needed for complex processing<br>For final release, everything is converted to 44.1/16 anyway<br>Work in the format the source was recorded in",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">44.1</div><div class="plat-bar" style="height:60px;background:#FFD700;"></div><div class="plat-name">kHz</div></div><div class="plat-item"><div class="plat-val">24</div><div class="plat-bar" style="height:80px;background:#FFD700;"></div><div class="plat-name">bit</div></div></div>`,
        question: "What is the industry standard for vocal recording?",
        options: ["96 kHz / 32 bit", "44.1 kHz / 24 bit", "22 kHz / 16 bit"],
        correct: 1,
        solution: "Work in 44.1 kHz / 24 bit by default<br>Increase sample rate only for pitch-shifting and time-stretching<br>Final export — 44.1 kHz / 16 bit for streaming"
      },
      {
        title: "Gain Staging on Import",
        body: "Before mixing, check the levels of all tracks<br>Vocal peaks should be around -12...-6 dBFS<br>If the recording is too quiet — raise the gain, not the fader<br><br>Too hot a signal at plugin inputs = distortion<br>Too quiet = noise and loss of resolution<br>Proper gain staging is the foundation of a clean mix",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:65%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dBFS</span><span class="mid">-12 dBFS</span><span>-60 dBFS</span></div></div>`,
        question: "At what level should vocal peaks be before mixing?",
        options: ["Around 0 dBFS", "Around -12...-6 dBFS", "Around -40 dBFS"],
        correct: 1,
        solution: "Use a trim/gain plugin on each track<br>Aim for -12 dBFS RMS, peaks up to -6 dBFS<br>This gives headroom for processing and mastering"
      },
      {
        title: "Session Organization",
        body: "Proper project structure saves hours<br>Group tracks by type: Lead, Harmony, FX<br>Use Folder Tracks for collapsing<br><br>Disable unused tracks (Disable/Freeze)<br>This reduces CPU load and speeds up work<br>Clean session = clear mind = better decisions",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">LEAD<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">HARM<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>▼</div></div></div>`,
        question: "Why group tracks into folders?",
        options: ["For looks", "For navigation and reducing CPU load", "It's a DAW requirement"],
        correct: 1,
        solution: "Create folders: Lead, Harmony, Ad-lib, FX<br>Collapse inactive groups<br>Freeze tracks with heavy plugins"
      },
      {
        title: "Backup and Versioning",
        body: "Projects break, files corrupt, DAWs crash<br>Save a copy of the project before every major change<br>Use Save As with version numbers: Project_v01, v02, v03<br><br>Cloud backup (Dropbox, iCloud) saves you from disk loss<br>Never work with a single project file<br>Rule: if a file has no copy — it doesn't exist",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v01</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v02</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v03</div></div></div>`,
        question: "How should you save project versions?",
        options: ["Overwrite one file", "Save As with version number", "Only to the cloud"],
        correct: 1,
        solution: "Save a new version before every major change<br>Use the format ProjectName_v01, v02, v03<br>Duplicate to the cloud at least once a day"
      },
      {
        title: "Pre-Mix Checklist",
        body: `Before mixing, go through the checklist<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>All tracks imported and named<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Gain staging checked<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Buses configured<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Reference loaded<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Backup created<br><br>Skipping any item = problems later<br>A checklist takes 5 minutes, saves hours<br>Print it and keep it next to your monitor`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Tracks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Gain</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Bus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Ref</div></div></div>`,
        question: "What should you do before starting to mix?",
        options: ["Start tweaking EQ right away", "Go through the checklist", "Call the engineer"],
        correct: 1,
        solution: "Print the checklist and use it every time<br>Tracks → Gain → Bus → Ref → Backup<br>5 minutes of prep saves hours of fixes"
      },
      {
        title: "Monitoring Setup",
        body: "Before mixing, check your monitors and headphones<br>Make sure left and right channels are balanced<br>Check phase: a mono signal should sound centered<br><br>Monitoring volume — 75-80 dB SPL<br>Too quiet — you miss details<br>Too loud — you fatigue and make bad decisions",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">75 dB</div></div></div>`,
        question: "What's the optimal monitoring volume?",
        options: ["Maximum", "75-80 dB SPL", "Barely audible"],
        correct: 1,
        solution: "Get an SPL meter (or app)<br>Keep levels at 75-80 dB while mixing<br>Check L/R balance with pink noise"
      },
      {
        title: "Reference in Project",
        body: "Load 2-3 reference tracks directly into the session<br>Match their loudness to your mix by LUFS<br>Compare every 15-20 minutes<br><br>Without a reference, the brain adapts to mistakes<br>You stop noticing imbalance<br>The reference is a compass in an ocean of decisions",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "Why load a reference directly into the project?",
        options: ["For inspiration", "For quick comparison without switching windows", "It's not needed"],
        correct: 1,
        solution: "Load the reference on a separate track<br>Match loudness by LUFS<br>Switch between it and your mix every 15 minutes"
      },
      {
        title: "Playlist and Structure",
        body: "Break the vocal into logical sections: Verse, Chorus, Bridge<br>Use Markers in the DAW for navigation<br>This speeds up work and helps you see structure<br><br>With many takes, use playlists<br>Comping becomes easier when you see all takes<br>Structure = control over the project",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Verse</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Chorus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Bridge</div></div></div>`,
        question: "Why use markers in the DAW?",
        options: ["For looks", "For quick navigation through structure", "It's not needed"],
        correct: 1,
        solution: "Place markers at the start of each section<br>Name them: V1, C1, V2, C2, Bridge, Outro<br>Use hotkeys to jump between markers"
      },
      {
        title: "Final Check Before Start",
        body: "Before mixing, do a final pass<br>Listen to the entire vocal from start to finish<br>Mark problem spots: clipping, noise, artifacts<br><br>Write notes: what needs attention<br>This is your roadmap for the next few hours<br>Without a plan you'll bounce between tasks",
        visual: `<div class="timer-badge">PRE-CHECK</div>`,
        question: "What to do before starting to mix?",
        options: ["Start with EQ right away", "Listen to the entire vocal and take notes", "Call the artist"],
        correct: 1,
        solution: "Set aside 15-20 minutes for a full pass<br>Write down problem spots with timecodes<br>Make a plan: cleanup first, then balance, then effects"
      }
    ]
  },
  ja: {
    moduleName: "モジュール 02",
    moduleTitle: "プロジェクト準備",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "プロジェクトテンプレート",
        body: "すべての新しいプロジェクトはテンプレートから始まります<br>適切なテンプレートはルーチンの時間を節約し、品質基準を設定します<br>設定済みのバス、ルーティング、基本プラグインを含むべきです<br><br>テンプレートなしでは毎回ボーカルグループの作成に時間を費やします<br>そして重要な処理段階を忘れるリスクがあります<br>テンプレートはミスに対する保険です",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;opacity:0.7;border-radius:8px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;opacity:0.4;border-radius:8px;"></div><div class="dyn-bar-label">Ad-lib</div></div></div>`,
        question: "なぜプロジェクトテンプレートが必要ですか？",
        options: ["プロジェクトを綺麗に見せるため", "時間を節約し標準化するため", "レーベルの要件"],
        correct: 1,
        solution: "Lead、Double、Ad-lib バスを用意したテンプレートを作成<br>お気に入りのチューナーとデエッサーをデフォルトで追加<br>DAW に Template として保存"
      },
      {
        title: "バスルーティング",
        body: "すべてのボーカルトラックは共通バス（Vocal Bus）に送るべきです<br>これによりすべてのボーカルを単一のコンプレッサーや EQ で処理できます<br>バスはサイドチェーンやパラレル処理にも必要です<br><br>個別トラックのみを処理すると<br>ボーカルはまとまりなく聞こえ、ミックスで一体になりません<br>バスはすべての層の接着剤です",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">VOCAL BUS</div></div></div>`,
        question: "すべてのボーカルトラックはどこに送るべきですか？",
        options: ["マスターバスに直接", "共通ボーカルバスに", "別のリバーブに"],
        correct: 1,
        solution: "Vocal Bus グループを作成し、すべてのボーカルトラックを送る<br>バスに軽いコンプレッサー（2:1、遅いアタック）をかける<br>これでボーカルに統一感と密度が生まれる"
      },
      {
        title: "カラーコーディング",
        body: "大きなプロジェクトではトラックを見失いがちです<br>カラーシステムは瞬時のナビゲーションを助けます<br>標準：Lead — 赤、Double — 青、Ad-lib — 緑<br><br>FX トラック（リバーブ、ディレイ）は通常紫<br>楽器は独自の色で、ボーカルと重ならないように<br>他人のプロジェクトを扱うときに特に重要です",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:4px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#007AFF;border-radius:4px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#34C759;border-radius:4px;"></div><div class="dyn-bar-label">Ad-lib</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#AF52DE;border-radius:4px;"></div><div class="dyn-bar-label">FX</div></div></div>`,
        question: "Lead ボーカルには通常どの色を使いますか？",
        options: ["青", "赤", "緑"],
        correct: 1,
        solution: "すべてのプロジェクトで単一のカラーシステムを使用<br>Lead — 赤、Double — 青、Ad-lib — 緑、FX — 紫<br>これでナビゲーションが 2-3 倍速くなります"
      },
      {
        title: "トラックの命名",
        body: "'Audio 1'、'Track 5' のような名前は混沌への道です<br>すべてのトラックに明確な名前を付けるべきです<br>Lead_Vox、Double_L、Double_R、Harmony_High、Ad-lib_Chorus<br><br>複数のエンジニアと作業するときは重要です<br>間違った名前 = 正しいトラックを探すのに 1 時間失う<br>ルール：3 か月後に明確でない名前は悪い",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Lead_Vox</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_R</div></div></div>`,
        question: "メインボーカルトラックはどう命名すべきですか？",
        options: ["Audio 1", "Lead_Vox", "Track 5"],
        correct: 1,
        solution: "Lead_、Double_、Harm_、Adlib_、FX_ のような接頭辞を使用<br>ステレオペアには _L、_R の接尾辞を追加<br>名前にスペースや特殊文字を避ける"
      },
      {
        title: "サンプルレートとビット深度",
        body: "業界標準：44.1 kHz / 24 bit<br>44.1 kHz は可聴範囲全体（22 kHz まで）をカバーします<br>24 bit は 144 dB のダイナミックレンジを与えます — 余裕あり<br><br>96 kHz と 32-bit float は複雑な処理にのみ必要<br>最終リリースではすべて 44.1/16 に変換されます<br>ソースが録音されたフォーマットで作業してください",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">44.1</div><div class="plat-bar" style="height:60px;background:#FFD700;"></div><div class="plat-name">kHz</div></div><div class="plat-item"><div class="plat-val">24</div><div class="plat-bar" style="height:80px;background:#FFD700;"></div><div class="plat-name">bit</div></div></div>`,
        question: "ボーカル録音の業界標準は何ですか？",
        options: ["96 kHz / 32 bit", "44.1 kHz / 24 bit", "22 kHz / 16 bit"],
        correct: 1,
        solution: "デフォルトで 44.1 kHz / 24 bit で作業<br>ピッチシフトとタイムストレッチのときのみサンプルレートを上げる<br>最終エクスポート — ストリーミング用に 44.1 kHz / 16 bit"
      },
      {
        title: "インポート時のゲインステージング",
        body: "ミキシング前にすべてのトラックのレベルを確認<br>ボーカルのピークは -12...-6 dBFS 付近であるべき<br>録音が小さすぎる場合 — フェーダーではなくゲインを上げる<br><br>プラグイン入力で熱すぎる信号 = 歪み<br>小さすぎる = ノイズと解像度の損失<br>適切なゲインステージングはクリーンなミックスの基盤です",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:65%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dBFS</span><span class="mid">-12 dBFS</span><span>-60 dBFS</span></div></div>`,
        question: "ミキシング前にボーカルのピークはどのレベルにすべきですか？",
        options: ["0 dBFS 付近", "-12...-6 dBFS 付近", "-40 dBFS 付近"],
        correct: 1,
        solution: "各トラックにトリム/ゲインプラグインを使用<br>-12 dBFS RMS、ピークは -6 dBFS までを目指す<br>これで処理とマスタリングのヘッドルームが得られます"
      },
      {
        title: "セッションの整理",
        body: "適切なプロジェクト構造は時間を節約します<br>タイプ別にトラックをグループ化：Lead、Harmony、FX<br>折りたたみには Folder Tracks を使用<br><br>未使用トラックを無効化（Disable/Freeze）<br>これで CPU 負荷が減り作業が速くなります<br>クリーンなセッション = クリアな心 = より良い判断",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">LEAD<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">HARM<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>▼</div></div></div>`,
        question: "なぜトラックをフォルダにグループ化するのですか？",
        options: ["見た目のため", "ナビゲーションと CPU 負荷軽減のため", "DAW の要件"],
        correct: 1,
        solution: "フォルダを作成：Lead、Harmony、Ad-lib、FX<br>非アクティブグループを折りたたむ<br>重いプラグインのトラックをフリーズ"
      },
      {
        title: "バックアップとバージョニング",
        body: "プロジェクトは壊れ、ファイルは破損し、DAW はクラッシュします<br>大きな変更の前にプロジェクトのコピーを保存<br>バージョン番号付きで Save As：Project_v01、v02、v03<br><br>クラウドバックアップ（Dropbox、iCloud）はディスク損失から守ります<br>単一のプロジェクトファイルで作業しない<br>ルール：コピーのないファイルは存在しない",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v01</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v02</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v03</div></div></div>`,
        question: "プロジェクトのバージョンはどう保存すべきですか？",
        options: ["1 つのファイルに上書き", "バージョン番号付きで Save As", "クラウドのみ"],
        correct: 1,
        solution: "大きな変更の前に新しいバージョンを保存<br>ProjectName_v01、v02、v03 の形式を使用<br>少なくとも 1 日 1 回クラウドに複製"
      },
      {
        title: "ミックス前チェックリスト",
        body: `ミキシング前にチェックリストを確認<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>すべてのトラックがインポートされ命名済み<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>ゲインステージング確認済み<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>バス設定済み<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>リファレンス読み込み済み<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>バックアップ作成済み<br><br>いずれかを飛ばす = 後で問題<br>チェックリストは 5 分、何時間も節約します<br>印刷してモニターの隣に置いてください`,
        visual: `<div class="timer-badge">CHECKLIST</div>`,
        question: "ミキシングを始める前に何をすべきですか？",
        options: ["すぐに EQ をいじる", "チェックリストを確認する", "エンジニアを呼ぶ"],
        correct: 1,
        solution: "チェックリストを印刷して毎回使用<br>Tracks → Gain → Bus → Ref → Backup<br>5 分の準備で何時間もの修正を節約"
      },
      {
        title: "モニタリング設定",
        body: "ミキシング前にモニターとヘッドフォンを確認<br>左右のチャンネルがバランスしていることを確認<br>位相を確認：モノラル信号は中央に聞こえるべき<br><br>モニタリング音量 — 75-80 dB SPL<br>小さすぎる — 詳細を逃す<br>大きすぎる — 疲労して悪い判断をする",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">75 dB</div></div></div>`,
        question: "最適なモニタリング音量は？",
        options: ["最大", "75-80 dB SPL", "かすかに聞こえる程度"],
        correct: 1,
        solution: "SPL メーター（またはアプリ）を入手<br>ミキシング中は 75-80 dB を維持<br>ピンクノイズで L/R バランスを確認"
      },
      {
        title: "プロジェクト内のリファレンス",
        body: "2-3 のリファレンストラックをセッションに直接読み込む<br>LUFS でミックスと音量を合わせる<br>15-20 分ごとに比較<br><br>リファレンスなしでは脳がミスに適応します<br>不均衡に気づかなくなります<br>リファレンスは判断の海の羅針盤です",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "なぜリファレンスをプロジェクトに直接読み込むのですか？",
        options: ["インスピレーションのため", "ウィンドウを切り替えずに素早く比較するため", "必要ない"],
        correct: 1,
        solution: "リファレンスを別トラックに読み込む<br>LUFS で音量を合わせる<br>15 分ごとにリファレンスとミックスを切り替える"
      },
      {
        title: "プレイリストと構造",
        body: "ボーカルを論理的なセクションに分割：Verse、Chorus、Bridge<br>ナビゲーションに DAW のマーカーを使用<br>これで作業が速くなり構造が見えます<br><br>多くのテイクがある場合はプレイリストを使用<br>すべてのテイクが見えるとコンピングが簡単になります<br>構造 = プロジェクトのコントロール",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Verse</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Chorus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Bridge</div></div></div>`,
        question: "なぜ DAW でマーカーを使うのですか？",
        options: ["見た目のため", "構造を通じた素早いナビゲーションのため", "必要ない"],
        correct: 1,
        solution: "各セクションの開始位置にマーカーを置く<br>V1、C1、V2、C2、Bridge、Outro と命名<br>マーカー間を移動するホットキーを使用"
      },
      {
        title: "開始前の最終チェック",
        body: "ミキシング前に最終パスを行う<br>ボーカル全体を最初から最後まで聴く<br>問題箇所をマーク：クリッピング、ノイズ、アーティファクト<br><br>メモを書く：何に注意が必要か<br>これが今後数時間のロードマップです<br>計画なしではタスク間をさまよう",
        visual: `<div class="timer-badge">PRE-CHECK</div>`,
        question: "ミキシングを始める前に何をすべきですか？",
        options: ["すぐに EQ を始める", "ボーカル全体を聴いてメモを取る", "アーティストに電話"],
        correct: 1,
        solution: "完全なパスのために 15-20 分確保<br>問題箇所をタイムコード付きで書き留める<br>計画を立てる：まずクリーンアップ、次にバランス、最後にエフェクト"
      }
    ]
  }
};

// ============================================
// ФУНКЦИИ ДЛЯ УНИВЕРСАЛЬНОГО ШАБЛОНА
// ============================================

function getModule02Meta(lang) {
  return MODULE02_DATA[lang] || MODULE02_DATA.ru;
}

function getModule02Cards(lang) {
  const data = MODULE02_DATA[lang] || MODULE02_DATA.ru;
  return data.cards.map(card => {
    const indexed = card.options.map((opt, idx) => ({ text: opt, isCorrect: idx === card.correct }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    const newCorrect = indexed.findIndex(o => o.isCorrect);
    return {
      title: card.title,
      body: card.body,
      visual: card.visual,
      question: card.question,
      options: indexed.map(o => o.text),
      correct: newCorrect,
      solution: card.solution
    };
  });
}
