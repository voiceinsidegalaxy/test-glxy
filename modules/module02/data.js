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
        question: "What is the optimal monitoring volume?",
        options: ["Maximum", "75-80 dB SPL", "Barely audible"],
        correct: 1,
        solution: "Get an SPL meter (or app)<br>Keep the level at 75-80 dB while mixing<br>Check L/R balance with pink noise"
      },
      {
        title: "Reference in the Project",
        body: "Load 2-3 reference tracks directly into the session<br>Match their loudness to your mix by LUFS<br>Compare every 15-20 minutes<br><br>Without a reference, the brain adapts to mistakes<br>You stop noticing imbalance<br>A reference is your compass in the ocean of decisions",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "Why load a reference directly into the project?",
        options: ["For inspiration", "For quick comparison without switching windows", "It's not needed"],
        correct: 1,
        solution: "Load the reference on a separate track<br>Match loudness by LUFS<br>Switch between it and your mix every 15 minutes"
      },
      {
        title: "Playlist and Structure",
        body: "Break the vocal into logical sections: Verse, Chorus, Bridge<br>Use Markers in the DAW for navigation<br>This speeds up work and helps you see the structure<br><br>With many takes, use playlists<br>Comping becomes easier when you see all takes<br>Structure = control over the project",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Verse</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Chorus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Bridge</div></div></div>`,
        question: "Why use markers in the DAW?",
        options: ["For looks", "For quick navigation through the structure", "It's not needed"],
        correct: 1,
        solution: "Place markers at the start of each section<br>Name them: V1, C1, V2, C2, Bridge, Outro<br>Use hotkeys to jump between markers"
      },
      {
        title: "Final Check Before Starting",
        body: "Before mixing, do a final run-through<br>Listen to the entire vocal from start to finish<br>Note problem areas: clipping, noise, artifacts<br><br>Write down notes: what needs attention<br>This is your roadmap for the next few hours<br>Without a plan, you'll jump between tasks",
        visual: `<div class="timer-badge">PRE-CHECK</div>`,
        question: "What to do before starting to mix?",
        options: ["Start with EQ right away", "Listen to the whole vocal and take notes", "Call the artist"],
        correct: 1,
        solution: "Set aside 15-20 minutes for a full run-through<br>Write down problem spots with timecodes<br>Make a plan: cleaning first, then balance, then effects"
      }
    ]
  },
  es: {
    moduleName: "Módulo 02",
    moduleTitle: "Preparación del proyecto",
    completeTitle: "Módulo completado",
    completeText: "¡Buen trabajo! Vuelve al mapa del curso.",
    backText: "Volver al mapa del curso",
    nextBtn: "Siguiente",
    solutionLabel: "Solución",
    cards: [
      {
        title: "Plantilla del proyecto",
        body: "Cada nuevo proyecto comienza con una plantilla<br>Una plantilla adecuada ahorra horas de rutina y establece un estándar de calidad<br>Debe contener buses configurados, enrutamiento y plugins básicos<br><br>Sin plantilla, pierdes tiempo creando grupos de voz cada vez<br>Y arriesgas olvidar etapas importantes de procesamiento<br>La plantilla es tu seguro contra errores",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;opacity:0.7;border-radius:8px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;opacity:0.4;border-radius:8px;"></div><div class="dyn-bar-label">Ad-lib</div></div></div>`,
        question: "¿Para qué necesitas una plantilla de proyecto?",
        options: ["Para que el proyecto se vea bien", "Para ahorrar tiempo y estandarizar", "Es un requisito del sello"],
        correct: 1,
        solution: "Crea una plantilla con buses Lead, Double, Ad-lib listos<br>Agrega tu afinador y de-esser favoritos por defecto<br>Guárdala como Template en tu DAW"
      },
      {
        title: "Enrutamiento de buses",
        body: "Todas las pistas de voz deben ir a un bus común (Vocal Bus)<br>Esto permite procesar toda la voz con un solo compresor o EQ<br>El bus también es necesario para sidechain y procesamiento paralelo<br><br>Si solo procesas pistas individuales<br>La voz sonará dispersa y no se unirá en la mezcla<br>El bus es el pegamento para todas las capas",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">VOCAL BUS</div></div></div>`,
        question: "¿A dónde deben enviarse todas las pistas de voz?",
        options: ["Directamente al bus maestro", "A un bus de voz común", "A un reverb separado"],
        correct: 1,
        solution: "Crea un grupo Vocal Bus y envía todas las pistas de voz allí<br>Pon un compresor ligero en el bus (2:1, ataque lento)<br>Esto da unidad y densidad a la voz"
      },
      {
        title: "Codificación por colores",
        body: "En un proyecto grande es fácil perderse en las pistas<br>Un sistema de colores te ayuda a navegar al instante<br>Estándar aceptado: Lead — rojo, Double — azul, Ad-lib — verde<br><br>Las pistas FX (reverb, delay) suelen ser moradas<br>Los instrumentos tienen sus propios colores, sin cruzarse con la voz<br>Esto es especialmente importante al trabajar con proyectos de otros",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:4px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#007AFF;border-radius:4px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#34C759;border-radius:4px;"></div><div class="dyn-bar-label">Ad-lib</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#AF52DE;border-radius:4px;"></div><div class="dyn-bar-label">FX</div></div></div>`,
        question: "¿Qué color se usa normalmente para la voz Lead?",
        options: ["Azul", "Rojo", "Verde"],
        correct: 1,
        solution: "Usa un sistema de colores único en todos los proyectos<br>Lead — rojo, Double — azul, Ad-lib — verde, FX — morado<br>Esto acelera la navegación 2-3 veces"
      },
      {
        title: "Nombrado de pistas",
        body: "Nombres como 'Audio 1', 'Track 5' son un camino al caos<br>Cada pista debe tener un nombre claro<br>Lead_Vox, Double_L, Double_R, Harmony_High, Ad-lib_Chorus<br><br>Al trabajar con varios ingenieros, esto es crítico<br>Nombre incorrecto = hora perdida buscando la pista correcta<br>Regla: si el nombre no es claro en 3 meses — es malo",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Lead_Vox</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_R</div></div></div>`,
        question: "¿Cómo nombrar correctamente la pista de voz principal?",
        options: ["Audio 1", "Lead_Vox", "Track 5"],
        correct: 1,
        solution: "Usa prefijos como: Lead_, Double_, Harm_, Adlib_, FX_<br>Agrega sufijos _L, _R para pares estéreo<br>Evita espacios y caracteres especiales en los nombres"
      },
      {
        title: "Sample Rate y Bit Depth",
        body: "Estándar de la industria: 44.1 kHz / 24 bit<br>44.1 kHz cubre todo el rango audible (hasta 22 kHz)<br>24 bit da 144 dB de rango dinámico — con margen<br><br>96 kHz y 32-bit float solo se necesitan para procesamiento complejo<br>Para el lanzamiento final, todo se convierte a 44.1/16 de todos modos<br>Trabaja en el formato en que se grabó la fuente",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">44.1</div><div class="plat-bar" style="height:60px;background:#FFD700;"></div><div class="plat-name">kHz</div></div><div class="plat-item"><div class="plat-val">24</div><div class="plat-bar" style="height:80px;background:#FFD700;"></div><div class="plat-name">bit</div></div></div>`,
        question: "¿Cuál es el estándar de la industria para grabación vocal?",
        options: ["96 kHz / 32 bit", "44.1 kHz / 24 bit", "22 kHz / 16 bit"],
        correct: 1,
        solution: "Trabaja en 44.1 kHz / 24 bit por defecto<br>Aumenta el sample rate solo para pitch-shifting y time-stretching<br>Exportación final — 44.1 kHz / 16 bit para streaming"
      },
      {
        title: "Gain Staging al importar",
        body: "Antes de mezclar, verifica los niveles de todas las pistas<br>Los picos de voz deben estar alrededor de -12...-6 dBFS<br>Si la grabación es muy baja — sube el gain, no el fader<br><br>Señal muy caliente en entradas de plugins = distorsión<br>Muy baja = ruido y pérdida de resolución<br>Un gain staging correcto es la base de una mezcla limpia",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:65%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dBFS</span><span class="mid">-12 dBFS</span><span>-60 dBFS</span></div></div>`,
        question: "¿A qué nivel deben estar los picos de voz antes de mezclar?",
        options: ["Alrededor de 0 dBFS", "Alrededor de -12...-6 dBFS", "Alrededor de -40 dBFS"],
        correct: 1,
        solution: "Usa un plugin de trim/gain en cada pista<br>Apunta a -12 dBFS RMS, picos hasta -6 dBFS<br>Esto da headroom para procesamiento y mastering"
      },
      {
        title: "Organización de la sesión",
        body: "Una estructura de proyecto adecuada ahorra horas<br>Agrupa pistas por tipo: Lead, Harmony, FX<br>Usa Folder Tracks para colapsar<br><br>Deshabilita pistas no usadas (Disable/Freeze)<br>Esto reduce la carga de CPU y acelera el trabajo<br>Sesión limpia = mente clara = mejores decisiones",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">LEAD<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">HARM<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>▼</div></div></div>`,
        question: "¿Por qué agrupar pistas en carpetas?",
        options: ["Por estética", "Para navegación y reducir carga de CPU", "Es un requisito del DAW"],
        correct: 1,
        solution: "Crea carpetas: Lead, Harmony, Ad-lib, FX<br>Colapsa grupos inactivos<br>Congela pistas con plugins pesados"
      },
      {
        title: "Backup y versionado",
        body: "Los proyectos se rompen, los archivos se corrompen, los DAW se cuelgan<br>Guarda una copia del proyecto antes de cada cambio importante<br>Usa Save As con números de versión: Project_v01, v02, v03<br><br>El backup en la nube (Dropbox, iCloud) te salva de la pérdida de disco<br>Nunca trabajes con un solo archivo de proyecto<br>Regla: si un archivo no tiene copia — no existe",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v01</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v02</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v03</div></div></div>`,
        question: "¿Cómo guardar correctamente las versiones del proyecto?",
        options: ["Sobrescribir un archivo", "Save As con número de versión", "Solo en la nube"],
        correct: 1,
        solution: "Guarda una nueva versión antes de cada cambio importante<br>Usa el formato ProjectName_v01, v02, v03<br>Duplica en la nube al menos una vez al día"
      },
      {
        title: "Lista de verificación pre-mezcla",
        body: `Antes de mezclar, pasa por la lista de verificación<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Todas las pistas importadas y nombradas<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Gain staging verificado<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Buses configurados<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Referencia cargada<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Backup creado<br><br>Saltar cualquier punto = problemas después<br>La lista toma 5 minutos, ahorra horas<br>Imprímela y tenla junto al monitor`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Tracks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Gain</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Bus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Ref</div></div></div>`,
        question: "¿Qué hacer antes de empezar a mezclar?",
        options: ["Empezar a tocar el EQ", "Pasar por la lista de verificación", "Llamar al ingeniero"],
        correct: 1,
        solution: "Imprime la lista y úsala cada vez<br>Tracks → Gain → Bus → Ref → Backup<br>5 minutos de preparación ahorran horas de correcciones"
      },
      {
        title: "Configuración de monitoreo",
        body: "Antes de mezclar, verifica monitores y auriculares<br>Asegúrate de que los canales izquierdo y derecho estén equilibrados<br>Verifica la fase: una señal mono debe sonar centrada<br><br>Volumen de monitoreo — 75-80 dB SPL<br>Demasiado bajo — no escuchas detalles<br>Demasiado alto — te fatigas y tomas malas decisiones",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">75 dB</div></div></div>`,
        question: "¿Cuál es el volumen óptimo de monitoreo?",
        options: ["Máximo", "75-80 dB SPL", "Apenas audible"],
        correct: 1,
        solution: "Consigue un medidor SPL (o app)<br>Mantén el nivel en 75-80 dB mientras mezclas<br>Verifica el balance L/R con ruido rosa"
      },
      {
        title: "Referencia en el proyecto",
        body: "Carga 2-3 pistas de referencia directamente en la sesión<br>Iguala su volumen a tu mezcla por LUFS<br>Compara cada 15-20 minutos<br><br>Sin referencia, el cerebro se adapta a los errores<br>Dejas de notar el desbalance<br>La referencia es tu brújula en el océano de decisiones",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "¿Por qué cargar una referencia directamente en el proyecto?",
        options: ["Para inspiración", "Para comparación rápida sin cambiar ventanas", "No es necesario"],
        correct: 1,
        solution: "Carga la referencia en una pista separada<br>Iguala el volumen por LUFS<br>Alterna entre ella y tu mezcla cada 15 minutos"
      },
      {
        title: "Playlist y estructura",
        body: "Divide la voz en secciones lógicas: Verse, Chorus, Bridge<br>Usa Markers en el DAW para navegación<br>Esto acelera el trabajo y ayuda a ver la estructura<br><br>Con muchas tomas, usa playlists<br>El comping se vuelve más fácil cuando ves todas las tomas<br>Estructura = control sobre el proyecto",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Verse</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Chorus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Bridge</div></div></div>`,
        question: "¿Por qué usar marcadores en el DAW?",
        options: ["Por estética", "Para navegación rápida por la estructura", "No es necesario"],
        correct: 1,
        solution: "Coloca marcadores al inicio de cada sección<br>Nómbralos: V1, C1, V2, C2, Bridge, Outro<br>Usa atajos para saltar entre marcadores"
      },
      {
        title: "Verificación final antes de empezar",
        body: "Antes de mezclar, haz un recorrido final<br>Escucha toda la voz de principio a fin<br>Marca áreas problemáticas: clipping, ruido, artefactos<br><br>Escribe notas: qué necesita atención<br>Este es tu mapa para las próximas horas<br>Sin plan, saltarás entre tareas",
        visual: `<div class="timer-badge">PRE-CHECK</div>`,
        question: "¿Qué hacer antes de empezar a mezclar?",
        options: ["Empezar con EQ de inmediato", "Escuchar toda la voz y tomar notas", "Llamar al artista"],
        correct: 1,
        solution: "Reserva 15-20 minutos para un recorrido completo<br>Escribe los puntos problemáticos con timecodes<br>Haz un plan: limpieza primero, luego balance, luego efectos"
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
        body: "すべての新しいプロジェクトはテンプレートから始まります<br>適切なテンプレートはルーチンの時間を節約し、品質基準を設定します<br>設定済みバス、ルーティング、基本プラグインを含む必要があります<br><br>テンプレートなしでは、毎回ボーカルグループの作成に時間を費やします<br>そして重要な処理ステージを忘れるリスクがあります<br>テンプレートはミスに対する保険です",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;opacity:0.7;border-radius:8px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;opacity:0.4;border-radius:8px;"></div><div class="dyn-bar-label">Ad-lib</div></div></div>`,
        question: "なぜプロジェクトテンプレートが必要ですか？",
        options: ["プロジェクトをきれいに見せるため", "時間節約と標準化のため", "レーベルの要件"],
        correct: 1,
        solution: "Lead、Double、Ad-lib バス付きのテンプレートを作成<br>お気に入りのチューナーとディエッサーをデフォルトで追加<br>DAW で Template として保存"
      },
      {
        title: "バスルーティング",
        body: "すべてのボーカルトラックは共通バス（Vocal Bus）に送る必要があります<br>これにより、単一コンプレッサーまたは EQ ですべてのボーカルを処理できます<br>バスはサイドチェーンと並列処理にも必要です<br><br>個別トラックのみを処理する場合<br>ボーカルは分断されて聞こえ、ミックスでまとまりません<br>バスはすべての層の接着剤です",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">VOCAL BUS</div></div></div>`,
        question: "すべてのボーカルトラックはどこに送るべきですか？",
        options: ["マスターバスに直接", "共通ボーカルバスに", "別リバーブに"],
        correct: 1,
        solution: "Vocal Bus グループを作成し、すべてのボーカルトラックを送る<br>バスに軽いコンプレッサーを掛ける（2:1、スローアタック）<br>これによりボーカルに統一感と密度が生まれる"
      },
      {
        title: "カラーコーディング",
        body: "大きなプロジェクトではトラックで迷子になりやすい<br>カラーシステムは即座にナビゲートするのに役立ちます<br>受け入れられた標準：Lead — 赤、Double — 青、Ad-lib — 緑<br><br>FX トラック（リバーブ、ディレイ）は通常紫<br>楽器はボーカルと重ならない独自の色<br>他人のプロジェクトで作業する際に特に重要です",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:4px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#007AFF;border-radius:4px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#34C759;border-radius:4px;"></div><div class="dyn-bar-label">Ad-lib</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#AF52DE;border-radius:4px;"></div><div class="dyn-bar-label">FX</div></div></div>`,
        question: "Lead ボーカルには通常どの色が使われますか？",
        options: ["青", "赤", "緑"],
        correct: 1,
        solution: "すべてのプロジェクトで単一のカラーシステムを使用<br>Lead — 赤、Double — 青、Ad-lib — 緑、FX — 紫<br>これによりナビゲーションが 2-3 倍速くなる"
      },
      {
        title: "トラック命名",
        body: "'Audio 1'、'Track 5' のような名前は混乱への道です<br>すべてのトラックに明確な名前を付ける必要があります<br>Lead_Vox、Double_L、Double_R、Harmony_High、Ad-lib_Chorus<br><br>複数のエンジニアと作業する際、これは重要です<br>間違った名前 = 正しいトラックを探すのに 1 時間失う<br>ルール：3 ヶ月後に名前が明確でないなら — 悪い名前です",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Lead_Vox</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_R</div></div></div>`,
        question: "メインボーカルトラックを正しく命名するには？",
        options: ["Audio 1", "Lead_Vox", "Track 5"],
        correct: 1,
        solution: "プレフィックスを使用：Lead_、Double_、Harm_、Adlib_、FX_<br>ステレオペアにサフィックス _L、_R を追加<br>名前にはスペースと特殊文字を避ける"
      },
      {
        title: "サンプルレートとビット深度",
        body: "業界標準：44.1 kHz / 24 bit<br>44.1 kHz は可聴域全体（22 kHz まで）をカバー<br>24 bit は 144 dB のダイナミックレンジ — マージン付き<br><br>96 kHz と 32-bit float は複雑な処理にのみ必要<br>最終リリースではとにかく 44.1/16 に変換<br>ソースが録音されたフォーマットで作業",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">44.1</div><div class="plat-bar" style="height:60px;background:#FFD700;"></div><div class="plat-name">kHz</div></div><div class="plat-item"><div class="plat-val">24</div><div class="plat-bar" style="height:80px;background:#FFD700;"></div><div class="plat-name">bit</div></div></div>`,
        question: "ボーカル録音の業界標準は何ですか？",
        options: ["96 kHz / 32 bit", "44.1 kHz / 24 bit", "22 kHz / 16 bit"],
        correct: 1,
        solution: "デフォルトで 44.1 kHz / 24 bit で作業<br>ピッチシフトとタイムストレッチ時のみサンプルレートを上げる<br>最終エクスポート — ストリーミング用 44.1 kHz / 16 bit"
      },
      {
        title: "インポート時のゲインステージング",
        body: "ミキシング前にすべてのトラックのレベルを確認<br>ボーカルのピークは -12...-6 dBFS 程度<br>録音が低すぎる場合 — フェーダーではなくゲインを上げる<br><br>プラグイン入力に熱すぎる信号 = 歪み<br>低すぎる = ノイズと解像度の損失<br>適切なゲインステージングはクリーンなミックスの基盤",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:65%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dBFS</span><span class="mid">-12 dBFS</span><span>-60 dBFS</span></div></div>`,
        question: "ミキシング前にボーカルピークはどのレベルであるべきですか？",
        options: ["0 dBFS 程度", "-12...-6 dBFS 程度", "-40 dBFS 程度"],
        correct: 1,
        solution: "各トラックに trim/gain プラグインを使用<br>-12 dBFS RMS を目指し、ピークは -6 dBFS まで<br>これにより処理とマスタリングのヘッドルームが得られる"
      },
      {
        title: "セッション整理",
        body: "適切なプロジェクト構造は時間を節約<br>タイプ別にトラックをグループ化：Lead、Harmony、FX<br>フォルダトラックを使用して折りたたむ<br><br>未使用トラックを無効化（Disable/Freeze）<br>これにより CPU 負荷が軽減され、作業が高速化<br>クリーンなセッション = 明確な心 = より良い判断",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">LEAD<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">HARM<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>▼</div></div></div>`,
        question: "なぜトラックをフォルダにグループ化するのですか？",
        options: ["見栄えのため", "ナビゲーションと CPU 負荷軽減のため", "DAW の要件"],
        correct: 1,
        solution: "フォルダを作成：Lead、Harmony、Ad-lib、FX<br>非アクティブグループを折りたたむ<br>重いプラグインのトラックをフリーズ"
      },
      {
        title: "バックアップとバージョニング",
        body: "プロジェクトは壊れ、ファイルは破損し、DAW はクラッシュ<br>大きな変更前にプロジェクトのコピーを保存<br>バージョン番号付きの Save As を使用：Project_v01、v02、v03<br><br>クラウドバックアップ（Dropbox、iCloud）はディスク損失から救う<br>単一のプロジェクトファイルで作業しない<br>ルール：ファイルにコピーがない — 存在しない",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v01</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v02</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v03</div></div></div>`,
        question: "プロジェクトバージョンを正しく保存するには？",
        options: ["1 つのファイルを上書き", "バージョン番号付き Save As", "クラウドのみ"],
        correct: 1,
        solution: "大きな変更前に新しいバージョンを保存<br>形式 ProjectName_v01、v02、v03 を使用<br>少なくとも 1 日に 1 回クラウドに複製"
      },
      {
        title: "ミックス前チェックリスト",
        body: `ミキシング前にチェックリストを確認<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>すべてのトラックをインポート・命名<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>ゲインステージング確認<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>バス設定<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>リファレンス読み込み<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>バックアップ作成<br><br>項目をスキップ = 後で問題<br>チェックリストは 5 分、時間を節約<br>印刷してモニターの横に置く`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Tracks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Gain</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Bus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Ref</div></div></div>`,
        question: "ミキシングを始める前に何をすべきですか？",
        options: ["すぐに EQ をいじる", "チェックリストを確認", "エンジニアを呼ぶ"],
        correct: 1,
        solution: "チェックリストを印刷して毎回使用<br>Tracks → Gain → Bus → Ref → Backup<br>5 分の準備が数時間の修正を節約"
      },
      {
        title: "モニタリング設定",
        body: "ミキシング前にモニターとヘッドフォンを確認<br>左右チャンネルがバランスされていることを確認<br>フェーズを確認：モノ信号は中央に聞こえるべき<br><br>モニタリング音量 — 75-80 dB SPL<br>低すぎる — ディテールが聞こえない<br>高すぎる — 疲労し、悪い判断をする",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">75 dB</div></div></div>`,
        question: "最適なモニタリング音量は何ですか？",
        options: ["最大", "75-80 dB SPL", "かすかに聞こえる"],
        correct: 1,
        solution: "SPL メーター（またはアプリ）を取得<br>ミキシング中は 75-80 dB を維持<br>ピンクノイズで L/R バランスを確認"
      },
      {
        title: "プロジェクト内のリファレンス",
        body: "セッションに直接 2-3 のリファレンストラックを読み込む<br>LUFS でミックスに合わせて音量を合わせる<br>15-20 分ごとに比較<br><br>リファレンスなしでは、脳はミスに適応<br>アンバランスに気づかなくなる<br>リファレンスは決定の海でのコンパス",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "なぜリファレンスをプロジェクトに直接読み込むのですか？",
        options: ["インスピレーションのため", "ウィンドウを切り替えずに素早く比較するため", "必要ない"],
        correct: 1,
        solution: "別トラックにリファレンスを読み込む<br>LUFS で音量を合わせる<br>15 分ごとにミックスと切り替える"
      },
      {
        title: "プレイリストと構造",
        body: "ボーカルを論理セクションに分割：Verse、Chorus、Bridge<br>ナビゲーションに DAW のマーカーを使用<br>これにより作業が高速化し、構造が見える<br><br>多くのテイクがある場合、プレイリストを使用<br>すべてのテイクが見えるとコンピングが容易<br>構造 = プロジェクトの制御",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Verse</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Chorus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Bridge</div></div></div>`,
        question: "なぜ DAW でマーカーを使用するのですか？",
        options: ["見栄えのため", "構造の素早いナビゲーションのため", "必要ない"],
        correct: 1,
        solution: "各セクションの開始にマーカーを配置<br>V1、C1、V2、C2、Bridge、Outro と命名<br>ホットキーでマーカー間をジャンプ"
      },
      {
        title: "開始前の最終確認",
        body: "ミキシング前に最終ランスルーを行う<br>最初から最後までボーカル全体を聞く<br>問題箇所をメモ：クリッピング、ノイズ、アーティファクト<br><br>メモを書く：注意が必要な箇所<br>これが次の数時間のロードマップ<br>計画なしでは、タスク間を飛び回る",
        visual: `<div class="timer-badge">PRE-CHECK</div>`,
        question: "ミキシングを始める前に何をすべきですか？",
        options: ["すぐに EQ を始める", "ボーカル全体を聞いてメモを取る", "アーティストに電話する"],
        correct: 1,
        solution: "完全なランスルーに 15-20 分を確保<br>タイムコード付きの問題箇所を記録<br>計画を作成：まずクリーニング、次にバランス、次にエフェクト"
      }
    ]
  },
  ko: {
    moduleName: "모듈 02",
    moduleTitle: "프로젝트 준비",
    completeTitle: "모듈 완료",
    completeText: "수고하셨습니다! 코스 맵으로 돌아가세요.",
    backText: "코스 맵으로 돌아가기",
    nextBtn: "다음",
    solutionLabel: "해설",
    cards: [
      {
        title: "프로젝트 템플릿",
        body: "모든 새 프로젝트는 템플릿으로 시작합니다<br>적절한 템플릿은 루틴 시간을 절약하고 품질 기준을 설정합니다<br>설정된 버스, 라우팅, 기본 플러그인을 포함해야 합니다<br><br>템플릿 없이는 매번 보컬 그룹을 만드는 데 시간을 낭비합니다<br>그리고 중요한 처리 단계를 잊을 위험이 있습니다<br>템플릿은 실수에 대한 보험입니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;opacity:0.7;border-radius:8px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;opacity:0.4;border-radius:8px;"></div><div class="dyn-bar-label">Ad-lib</div></div></div>`,
        question: "왜 프로젝트 템플릿이 필요한가요?",
        options: ["프로젝트를 예쁘게 보이게 하려고", "시간 절약과 표준화를 위해", "레이블 요구사항"],
        correct: 1,
        solution: "Lead, Double, Ad-lib 버스가 준비된 템플릿 생성<br>좋아하는 튜너와 디에서를 기본으로 추가<br>DAW 에서 Template 로 저장"
      },
      {
        title: "버스 라우팅",
        body: "모든 보컬 트랙은 공통 버스(Vocal Bus)로 보내야 합니다<br>이를 통해 단일 컴프레서나 EQ 로 모든 보컬을 처리할 수 있습니다<br>버스는 사이드체인과 병렬 처리에도 필요합니다<br><br>개별 트랙만 처리하면<br>보컬이 분산되어 들리고 믹스에서 하나로 모이지 않습니다<br>버스는 모든 레이어의 접착제입니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">VOCAL BUS</div></div></div>`,
        question: "모든 보컬 트랙은 어디로 보내야 하나요?",
        options: ["마스터 버스로 직접", "공통 보컬 버스로", "별도 리버브로"],
        correct: 1,
        solution: "Vocal Bus 그룹을 만들고 모든 보컬 트랙을 보냄<br>버스에 가벼운 컴프레서를 걸기(2:1, 느린 어택)<br>이것이 보컬에 통일감과 밀도를 줌"
      },
      {
        title: "색상 코딩",
        body: "큰 프로젝트에서는 트랙에서 길을 잃기 쉽습니다<br>색상 시스템은 즉시 탐색하는 데 도움이 됩니다<br>수용된 표준: Lead — 빨강, Double — 파랑, Ad-lib — 초록<br><br>FX 트랙(리버브, 딜레이)은 보통 보라색<br>악기는 보컬과 겹치지 않는 자체 색상<br>다른 사람의 프로젝트로 작업할 때 특히 중요합니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:4px;"></div><div class="dyn-bar-label">Lead</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#007AFF;border-radius:4px;"></div><div class="dyn-bar-label">Double</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#34C759;border-radius:4px;"></div><div class="dyn-bar-label">Ad-lib</div></div><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#AF52DE;border-radius:4px;"></div><div class="dyn-bar-label">FX</div></div></div>`,
        question: "Lead 보컬에는 보통 어떤 색을 사용하나요?",
        options: ["파랑", "빨강", "초록"],
        correct: 1,
        solution: "모든 프로젝트에서 단일 색상 시스템 사용<br>Lead — 빨강, Double — 파랑, Ad-lib — 초록, FX — 보라<br>이것이 탐색을 2-3 배 빠르게 함"
      },
      {
        title: "트랙 이름 지정",
        body: "'Audio 1', 'Track 5' 같은 이름은 혼란으로 가는 길입니다<br>모든 트랙에 명확한 이름이 있어야 합니다<br>Lead_Vox, Double_L, Double_R, Harmony_High, Ad-lib_Chorus<br><br>여러 엔지니어와 작업할 때 이는 중요합니다<br>잘못된 이름 = 올바른 트랙을 찾는 데 1 시간 낭비<br>규칙: 3 개월 후에도 이름이 명확하지 않으면 — 나쁜 이름",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Lead_Vox</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Double_R</div></div></div>`,
        question: "메인 보컬 트랙을 올바르게 이름 지정하려면?",
        options: ["Audio 1", "Lead_Vox", "Track 5"],
        correct: 1,
        solution: "접두사 사용: Lead_, Double_, Harm_, Adlib_, FX_<br>스테레오 쌍에 접미사 _L, _R 추가<br>이름에 공백과 특수 문자 피하기"
      },
      {
        title: "샘플 레이트와 비트 깊이",
        body: "업계 표준: 44.1 kHz / 24 bit<br>44.1 kHz 는 전체 가청 범위(22 kHz 까지)를 커버<br>24 bit 는 144 dB 다이내믹 레인지 — 마진 있음<br><br>96 kHz 와 32-bit float 는 복잡한 처리에만 필요<br>최종 릴리스는 어쨌든 44.1/16 으로 변환<br>소스가 녹음된 형식으로 작업",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">44.1</div><div class="plat-bar" style="height:60px;background:#FFD700;"></div><div class="plat-name">kHz</div></div><div class="plat-item"><div class="plat-val">24</div><div class="plat-bar" style="height:80px;background:#FFD700;"></div><div class="plat-name">bit</div></div></div>`,
        question: "보컬 녹음의 업계 표준은 무엇인가요?",
        options: ["96 kHz / 32 bit", "44.1 kHz / 24 bit", "22 kHz / 16 bit"],
        correct: 1,
        solution: "기본적으로 44.1 kHz / 24 bit 로 작업<br>피치 시프팅과 타임 스트레칭 시에만 샘플 레이트 증가<br>최종 익스포트 — 스트리밍용 44.1 kHz / 16 bit"
      },
      {
        title: "가져오기 시 게인 스테이징",
        body: "믹싱 전에 모든 트랙의 레벨을 확인<br>보컬 피크는 -12...-6 dBFS 정도여야 함<br>녹음이 너무 낮으면 — 페이더가 아닌 게인을 올림<br><br>플러그인 입력에 너무 뜨거운 신호 = 왜곡<br>너무 낮음 = 노이즈와 해상도 손실<br>적절한 게인 스테이징은 깨끗한 믹스의 기초",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:65%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dBFS</span><span class="mid">-12 dBFS</span><span>-60 dBFS</span></div></div>`,
        question: "믹싱 전에 보컬 피크는 어느 레벨이어야 하나요?",
        options: ["0 dBFS 정도", "-12...-6 dBFS 정도", "-40 dBFS 정도"],
        correct: 1,
        solution: "각 트랙에 trim/gain 플러그인 사용<br>-12 dBFS RMS 를 목표로, 피크는 -6 dBFS 까지<br>이것이 처리와 마스터링을 위한 헤드룸을 줌"
      },
      {
        title: "세션 정리",
        body: "적절한 프로젝트 구조는 시간을 절약<br>유형별 트랙 그룹화: Lead, Harmony, FX<br>폴더 트랙을 사용하여 접기<br><br>사용하지 않는 트랙 비활성화(Disable/Freeze)<br>이것이 CPU 부하를 줄이고 작업을 가속화<br>깨끗한 세션 = 명확한 마음 = 더 나은 결정",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">LEAD<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">HARM<br>▼</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>▼</div></div></div>`,
        question: "왜 트랙을 폴더로 그룹화하나요?",
        options: ["보기 좋게", "탐색과 CPU 부하 감소를 위해", "DAW 요구사항"],
        correct: 1,
        solution: "폴더 생성: Lead, Harmony, Ad-lib, FX<br>비활성 그룹 접기<br>무거운 플러그인 트랙 동결"
      },
      {
        title: "백업 및 버전 관리",
        body: "프로젝트가 깨지고, 파일이 손상되고, DAW 가 충돌<br>중요한 변경 전에 프로젝트 사본 저장<br>버전 번호가 있는 Save As 사용: Project_v01, v02, v03<br><br>클라우드 백업(Dropbox, iCloud)은 디스크 손실로부터 구함<br>단일 프로젝트 파일로 작업하지 않기<br>규칙: 파일에 사본이 없으면 — 존재하지 않음",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v01</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v02</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">v03</div></div></div>`,
        question: "프로젝트 버전을 올바르게 저장하려면?",
        options: ["하나의 파일 덮어쓰기", "버전 번호가 있는 Save As", "클라우드에만"],
        correct: 1,
        solution: "중요한 변경 전에 새 버전 저장<br>형식 ProjectName_v01, v02, v03 사용<br>하루에 최소 한 번 클라우드에 복제"
      },
      {
        title: "믹스 전 체크리스트",
        body: `믹싱 전에 체크리스트를 확인<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>모든 트랙 가져오기 및 이름 지정<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>게인 스테이징 확인<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>버스 설정<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>레퍼런스 로드<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>백업 생성<br><br>항목 건너뛰기 = 나중에 문제<br>체크리스트는 5 분, 시간 절약<br>인쇄해서 모니터 옆에 두기`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Tracks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Gain</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Bus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Ref</div></div></div>`,
        question: "믹싱을 시작하기 전에 무엇을 해야 하나요?",
        options: ["바로 EQ 만지기", "체크리스트 확인", "엔지니어 부르기"],
        correct: 1,
        solution: "체크리스트를 인쇄하고 매번 사용<br>Tracks → Gain → Bus → Ref → Backup<br>5 분 준비가 수 시간 수정을 절약"
      },
      {
        title: "모니터링 설정",
        body: "믹싱 전에 모니터와 헤드폰 확인<br>좌우 채널이 균형 잡혀 있는지 확인<br>위상 확인: 모노 신호는 중앙에 들려야 함<br><br>모니터링 볼륨 — 75-80 dB SPL<br>너무 낮음 — 디테일이 안 들림<br>너무 높음 — 피로하고 나쁜 결정을 내림",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">75 dB</div></div></div>`,
        question: "최적의 모니터링 볼륨은 무엇인가요?",
        options: ["최대", "75-80 dB SPL", "간신히 들림"],
        correct: 1,
        solution: "SPL 미터(또는 앱) 얻기<br>믹싱 중 75-80 dB 유지<br>핑크 노이즈로 L/R 밸런스 확인"
      },
      {
        title: "프로젝트의 레퍼런스",
        body: "세션에 직접 2-3 개의 레퍼런스 트랙 로드<br>LUFS 로 믹스에 볼륨 맞추기<br>15-20 분마다 비교<br><br>레퍼런스 없으면 뇌가 실수에 적응<br>불균형을 알아차리지 못함<br>레퍼런스는 결정의 바다에서 나침반",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "왜 레퍼런스를 프로젝트에 직접 로드하나요?",
        options: ["영감을 위해", "창 전환 없이 빠른 비교를 위해", "필요 없음"],
        correct: 1,
        solution: "별도 트랙에 레퍼런스 로드<br>LUFS 로 볼륨 맞추기<br>15 분마다 믹스와 전환"
      },
      {
        title: "플레이리스트와 구조",
        body: "보컬을 논리적 섹션으로 분할: Verse, Chorus, Bridge<br>탐색을 위해 DAW 의 마커 사용<br>이것이 작업을 가속화하고 구조를 보는 데 도움<br><br>많은 테이크가 있을 때 플레이리스트 사용<br>모든 테이크가 보이면 컴핑이 쉬워짐<br>구조 = 프로젝트 제어",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Verse</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Chorus</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Bridge</div></div></div>`,
        question: "왜 DAW 에서 마커를 사용하나요?",
        options: ["보기 좋게", "구조의 빠른 탐색을 위해", "필요 없음"],
        correct: 1,
        solution: "각 섹션 시작에 마커 배치<br>V1, C1, V2, C2, Bridge, Outro 로 이름 지정<br>단축키로 마커 간 점프"
      },
      {
        title: "시작 전 최종 확인",
        body: "믹싱 전에 최종 런스루 수행<br>처음부터 끝까지 전체 보컬 듣기<br>문제 영역 메모: 클리핑, 노이즈, 아티팩트<br><br>메모 작성: 주의가 필요한 사항<br>이것이 다음 몇 시간의 로드맵<br>계획 없이는 작업 사이를 뛰어다님",
        visual: `<div class="timer-badge">PRE-CHECK</div>`,
        question: "믹싱을 시작하기 전에 무엇을 해야 하나요?",
        options: ["바로 EQ 시작", "전체 보컬을 듣고 메모하기", "아티스트에게 전화"],
        correct: 1,
        solution: "전체 런스루에 15-20 분 할당<br>타임코드와 함께 문제점 기록<br>계획 수립: 먼저 클리닝, 다음 밸런스, 다음 이펙트"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ ДЛЯ УНИВЕРСАЛЬНОГО ШАБЛОНА
// ============================================

function getModule02Meta(lang) {
  return MODULE02_DATA[lang] || MODULE02_DATA.ru;
}

function getModule02Cards(lang) {
  const data = MODULE02_DATA[lang] || MODULE02_DATA.ru;
  
  return data.cards.map(card => {
    const indexedOptions = card.options.map((opt, idx) => ({
      text: opt,
      isCorrect: idx === card.correct
    }));
    
    for (let i = indexedOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
    }
    
    const newCorrectIndex = indexedOptions.findIndex(opt => opt.isCorrect);
    
    return {
      title: card.title,
      body: card.body,
      visual: card.visual,
      question: card.question,
      options: indexedOptions.map(opt => opt.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}

