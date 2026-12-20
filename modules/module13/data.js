// ============================================
// МОДУЛЬ 13: ДИАГНОСТИКА
// Файл: modules/module13/data.js
// Языки: ru / en / ja
// ============================================

const M13_CHK = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

const M13_VISUALS = [
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Symptom</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:62px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Cause</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:78px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Fix</div></div></div>`,

  `<div class="ab-switch"><div class="ab-btn a">S</div><div class="ab-arrow">⇄</div><div class="ab-btn b">M</div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:58px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Freq</div></div><div class="dyn-block"><div class="dyn-bar" style="height:58px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Dyn</div></div><div class="dyn-block"><div class="dyn-bar" style="height:58px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Space</div></div><div class="dyn-block"><div class="dyn-bar" style="height:58px;background:#FF9500;border-radius:8px;"></div><div class="dyn-bar-label">Time</div></div></div>`,

  `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">Vocal</div><div class="spectrum-label mix">Guitar</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,

  `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div></div><div class="graph-name">Too much GR<br>pumping</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div></div><div class="graph-name">Controlled<br>still alive</div></div></div>`,

  `<div class="correlometer"><div class="correlometer-needle" style="transform:translateX(-50%) rotate(-35deg)"></div><div class="correlometer-center"></div><div class="correlometer-label">Phase</div><div class="correlometer-scale left">-1</div><div class="correlometer-scale right">+1</div><div class="correlometer-scale top">0</div></div>`,

  `<div class="phase-wrap"><div class="phase-row"><div class="phase-label">Late</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><line x1="50" y1="0" x2="50" y2="30" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><line x1="100" y1="0" x2="100" y2="30" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><line x1="150" y1="0" x2="150" y2="30" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><path d="M0 15 Q 12.5 1 25 15 T 50 15 T 75 15 T 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#FF3B30" stroke-width="2" transform="translate(12,0)"/></svg></div></div><div class="phase-row"><div class="phase-label">Pocket</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><line x1="50" y1="0" x2="50" y2="30" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><line x1="100" y1="0" x2="100" y2="30" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><line x1="150" y1="0" x2="150" y2="30" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><path d="M0 15 Q 12.5 1 25 15 T 50 15 T 75 15 T 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#FFD700" stroke-width="2"/></svg></div></div></div>`,

  `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#007AFF;"></div><div class="g-bar" style="height:11px;background:#007AFF;"></div><div class="g-bar" style="height:11px;background:#007AFF;"></div></div><div class="graph-name">Pitch<br>fixable</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div></div><div class="graph-name">Feel<br>not fixable</div></div></div>`,

  `<div class="room-wrap"><div class="room-box"></div><div class="corner-glow tl"></div><div class="corner-glow tr"></div><div class="corner-glow bl"></div><div class="corner-glow br"></div></div>`,

  `<div class="ref-play"><div class="ref-ring"></div></div>`,

  `<div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Problem written down</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Hypothesis tested</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Before / after saved</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Listen</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Classify</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Fix</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Solo<br>only</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">EQ<br>first</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No<br>notes</div></div></div>`
];

const MODULE13_DATA = {
  ru: {
    moduleName: "Модуль 13",
    moduleTitle: "Диагностика",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Что такое диагностика",
        body: "Диагностика — поиск причины до выбора плагина<br>Симптом: вокал мутный. Причина: маскировка гитарой, а не EQ вокала<br>Лечить симптом без причины — значит крутить ручки вслепую<br><br>Сначала услышь, потом классифицируй, потом исправляй<br>Минимальное действие, которое решает проблему<br>Диагностика экономит часы и плагины",
        question: "Что делать перед выбором плагина?",
        options: ["Сразу поставить EQ", "Найти причину проблемы", "Добавить компрессию"],
        correct: 1,
        solution: "Симптом → причина → минимальное исправление<br>Плагин выбирается под причину<br>Без диагностики обработка вслепую"
      },
      {
        title: "Слушай в контексте",
        body: "Соло показывает дефекты, но не показывает баланс<br>Проблема может быть не в вокале, а в том, что его маскирует<br>Mute/unmute подозреваемого инструмента — быстрый тест<br><br>Если в соло хорошо, а в миксе плохо — ищи маскировку<br>Если в соло плохо, в миксе может быть нормально<br>Контекст решает, соло информирует",
        question: "Где принимать решение о проблеме?",
        options: ["Только в соло", "В контексте микса, соло для деталей", "Только на мастере"],
        correct: 1,
        solution: "Решение в контексте микса<br>Соло показывает детали, не баланс<br>Mute/unmute выявляет маскировку"
      },
      {
        title: "Карта проблемы",
        body: "Разложи проблему на четыре оси: частота, динамика, пространство, время<br>Мутно / резко — частота. Плавает / давит — динамика<br>Сухо / мутно от реверба — пространство. Мимо грува — время<br><br>Одна проблема может иметь несколько причин<br>Не лечи всё одним компрессором<br>Классификация сужает выбор инструментов",
        question: "Какие оси диагностики?",
        options: ["Громкость и панорама", "Частота, динамика, пространство, время", "Только частота"],
        correct: 1,
        solution: "Частота → динамика → пространство → время<br>Классификация сужает выбор<br>Не лечи всё одним инструментом"
      },
      {
        title: "Маскировка частот",
        body: "Вокал и гитара часто спорят в области 2-4 kHz<br>Спектроанализатор покажет наложение, но уши решают<br>Sweep EQ на подозреваемом источник — найди резонанс<br><br>Исправляй на источнике, а не на мастере<br>Вырез 2 dB на гитаре может открыть вокал лучше, чем +3 dB на вокале<br>Панорама тоже освобождает место",
        question: "Где исправлять маскировку?",
        options: ["На мастер-шине", "На источнике, который маскирует", "Только на вокале"],
        correct: 1,
        solution: "Исправляй источник маскировки<br>Вырез на гитаре открывает вокал<br>Мастер меняет весь микс"
      },
      {
        title: "Динамика и компрессия",
        body: "Неровные фразы — проблема подачи или компрессии<br>Слишком много GR давит и качает, слишком мало — плавает<br>Медленная атака пропускает пики, быстрый релиз качает<br><br>Слушай окончания фраз и вдохи между ними<br>Компрессор должен контролировать, а не заменять подачу<br>Диагностика: это запись или обработка?",
        question: "Как понять, что компрессор давит?",
        options: ["По цвету плагина", "По качанию, пропавшим транзиентам и усталости", "По названию пресета"],
        correct: 1,
        solution: "Качание и пропавшие транзиенты — перебор<br>Слушай окончания фраз и вдохи<br>Компрессор контролирует, а не заменяет подачу"
      },
      {
        title: "Фаза и моно",
        body: "Проверь микс в моно: вокал не должен исчезать<br>Корреляционный метр показывает фазовые проблемы<br>Два микрофона или дабл могут гасить друг друга<br><br>Инверсия полярности иногда решает проблему мгновенно<br>Выравнивание по времени может помочь, но не всегда<br>Если в моно плохо — ширина не спасёт",
        question: "Что проверить при подозрении на фазу?",
        options: ["Только стерео-ширину", "Моно и корреляционный метр", "Только реверб"],
        correct: 1,
        solution: "Моно выявляет исчезновение вокала<br>Корреляция показывает фазу<br>Инверсия и выравнивание — тесты"
      },
      {
        title: "Тайминг и грув",
        body: "Вокал может быть мимо нот, но в груве — или наоборот<br>Согласные опаздывают, гласные тянутся — это тайминг<br>Не квантуй всё по сетке: грув живёт между долями<br><br>Слушай относительно барабанов и баса, а не только сетки<br>Карман важнее математической точности<br>Исправляй только то, что мешает",
        question: "Что важнее при диагностике тайминга?",
        options: ["Математическая сетка", "Карман относительно барабанов и баса", "Только громкость"],
        correct: 1,
        solution: "Грув важнее сетки<br>Слушай относительно ритм-секции<br>Исправляй только мешающее"
      },
      {
        title: "Интонация и тюнинг",
        body: "Диагностируй: это плывущая нота или характерная подача<br>Не всякая неточность — ошибка, иногда это стиль<br>Тюнинг исправляет высоту, но не добавляет смысл<br><br>Отметь конкретные ноты, а не весь трек<br>Эмоция важнее идеальной высоты<br>Чистка должна быть хирургической",
        question: "Что диагностировать перед тюнингом?",
        options: ["Только громкость", "Плывущая нота это или характер подачи", "Только темп"],
        correct: 1,
        solution: "Отдели ошибку от стиля<br>Тюнинг правит высоту, не смысл<br>Исправляй конкретные ноты"
      },
      {
        title: "Шум и комната",
        body: "Различай: шипение, гул, реверб комнаты, посторонние звуки<br>Шипение — широкополосный шум, гул — тональный<br>Реверб комнаты нельзя убрать шумодавом без потерь<br><br>Сначала устрани причину: кабель, земля, комната<br>Потом выбирай инструмент: реставрация или шумоподавление<br>Не лечи комнату шумодавом",
        question: "Что нельзя полностью убрать шумодавом?",
        options: ["Сетевой гул", "Реверб комнаты", "Одиночный щелчок"],
        correct: 1,
        solution: "Реверб комнаты не лечится шумодавом<br>Гул тональный, шипение широкополосное<br>Сначала причина, потом инструмент"
      },
      {
        title: "Референс и A/B",
        body: "Референс должен идти через ту же цепь и на той же громкости<br>Level matching по LUFS обязателен, иначе громкое победит<br>Быстрое A/B выявляет разницу, долгое — утомляет<br><br>Сравнивай баланс, плотность, ширину, воздух<br>Не копируй кривую EQ слепо<br>Референс — ориентир, не приказ",
        question: "Как сравнивать с референсом?",
        options: ["Референс громче", "Через ту же цепь и на одинаковой громкости", "Только в конце"],
        correct: 1,
        solution: "Одна цепь и одинаковая громкость<br>LUFS matching обязателен<br>Референс — ориентир, не приказ"
      },
      {
        title: "Документируй решения",
        body: "Записывай: проблема, гипотеза, действие, результат<br>Сохраняй before/after или версии сессии<br>Без заметок ты будешь крутить одно и то же по кругу<br><br>Если стало лучше — остановись<br>Если не помогло — откати и попробуй другую гипотезу<br>Диагностика — это наука, а не шаманство",
        question: "Что записывать при диагностике?",
        options: ["Только название плагина", "Проблему, гипотезу, действие, результат", "Ничего"],
        correct: 1,
        solution: "Проблема → гипотеза → действие → результат<br>Before/after сохраняет прогресс<br>Без заметок — круговая обработка"
      },
      {
        title: "Чек-лист диагностики",
        body: `Перед обработкой проверь<br>${M13_CHK}Проблема услышана в контексте микса<br>${M13_CHK}Классифицирована: частота, динамика, пространство, время<br>${M13_CHK}Mute/unmute и соло проверены<br>${M13_CHK}Моно и корреляция проверены<br>${M13_CHK}Референс выровнен по громкости<br>${M13_CHK}Решение записано, before/after сохранён<br><br>Теперь можно выбирать инструмент`,
        question: "Что входит в чек-лист диагностики?",
        options: ["Только EQ", "Контекст, классификация, соло/моно, референс, заметки", "Только компрессия"],
        correct: 1,
        solution: "Контекст → классификация → тесты → референс → заметки<br>Инструмент выбирается после диагностики<br>Минимальное действие, решающее проблему"
      },
      {
        title: "Частые ошибки",
        body: "Ошибка №1: слушать только соло и чинить то, чего нет в миксе<br>Ошибка №2: EQ до диагностики — лечение симптома<br>Ошибка №3: мастер-шина вместо источника проблемы<br><br>Ошибка №4: референс без level matching<br>Ошибка №5: десять плагинов вместо одного решения<br>Ошибка №6: ни одной заметки за сессию",
        question: "Самая частая ошибка диагностики?",
        options: ["Слишком много заметок", "Соло-only и EQ до поиска причины", "Слишком тихий референс"],
        correct: 1,
        solution: "Слушай в контексте, ищи причину<br>EQ после диагностики, не до<br>Минимальное действие вместо десяти плагинов"
      }
    ]
  },

  en: {
    moduleName: "Module 13",
    moduleTitle: "Diagnostics",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "What Diagnostics Is",
        body: "Diagnostics finds the cause before you choose a plugin<br>Symptom: muddy vocal. Cause: guitar masking, not the vocal EQ<br>Treating a symptom without a cause means twisting knobs blindly<br><br>Hear first, classify second, fix third<br>The smallest action that solves the problem<br>Diagnostics saves hours and plugins",
        question: "What should you do before choosing a plugin?",
        options: ["Insert an EQ immediately", "Find the cause of the problem", "Add compression"],
        correct: 1,
        solution: "Symptom, then cause, then the smallest fix<br>The plugin is chosen for the cause<br>Without diagnostics, processing is blind"
      },
      {
        title: "Listen in Context",
        body: "Solo shows defects but not balance<br>The problem may not be the vocal, but what masks it<br>Mute/unmute the suspect instrument is a fast test<br><br>If it sounds good in solo but bad in the mix, look for masking<br>If it sounds bad in solo, it may be fine in the mix<br>Context decides, solo informs",
        question: "Where should you decide about a problem?",
        options: ["Only in solo", "In the mix context, solo for detail", "Only on the master"],
        correct: 1,
        solution: "Decide in the mix context<br>Solo shows detail, not balance<br>Mute/unmute reveals masking"
      },
      {
        title: "Problem Map",
        body: "Break the problem into four axes: frequency, dynamics, space, time<br>Muddy or harsh means frequency. Floating or pumping means dynamics<br>Dry or washed out means space. Off the groove means time<br><br>One problem can have several causes<br>Do not treat everything with one compressor<br>Classification narrows the tool choice",
        question: "What are the diagnostic axes?",
        options: ["Loudness and panning", "Frequency, dynamics, space, time", "Frequency only"],
        correct: 1,
        solution: "Frequency, dynamics, space, time<br>Classification narrows the choice<br>Do not treat everything with one tool"
      },
      {
        title: "Frequency Masking",
        body: "Vocal and guitar often fight in the 2-4 kHz area<br>A spectrum analyser shows overlap, but ears decide<br>Sweep an EQ on the suspect source to find the resonance<br><br>Fix the source, not the master<br>A 2 dB cut on guitar can open the vocal better than +3 dB on the vocal<br>Panning also frees space",
        question: "Where should masking be fixed?",
        options: ["On the master bus", "On the source that masks", "Only on the vocal"],
        correct: 1,
        solution: "Fix the masking source<br>A cut on guitar opens the vocal<br>The master changes the whole mix"
      },
      {
        title: "Dynamics and Compression",
        body: "Uneven phrases can be a delivery problem or a compression problem<br>Too much GR pumps and crushes, too little floats<br>Slow attack lets peaks through, fast release pumps<br><br>Listen to phrase endings and the breaths between them<br>A compressor should control, not replace delivery<br>Diagnose: is this the recording or the processing?",
        question: "How do you know a compressor is crushing?",
        options: ["By the plugin colour", "By pumping, lost transients and fatigue", "By the preset name"],
        correct: 1,
        solution: "Pumping and lost transients mean too much<br>Listen to phrase endings and breaths<br>Compression controls, it does not replace delivery"
      },
      {
        title: "Phase and Mono",
        body: "Check the mix in mono: the vocal should not disappear<br>A correlation meter shows phase problems<br>Two microphones or a double can cancel each other<br><br>Polarity inversion sometimes fixes it instantly<br>Time alignment can help, but not always<br>If it is bad in mono, width will not save it",
        question: "What should you check when phase is suspected?",
        options: ["Only stereo width", "Mono and the correlation meter", "Only reverb"],
        correct: 1,
        solution: "Mono reveals vocal disappearance<br>Correlation shows phase<br>Inversion and alignment are tests"
      },
      {
        title: "Timing and Groove",
        body: "A vocal can be off pitch but in the groove, or the reverse<br>Late consonants and dragged vowels are timing issues<br>Do not quantise everything to the grid: groove lives between the beats<br><br>Listen against drums and bass, not only the grid<br>The pocket matters more than mathematical accuracy<br>Fix only what gets in the way",
        question: "What matters most when diagnosing timing?",
        options: ["The mathematical grid", "The pocket against drums and bass", "Only loudness"],
        correct: 1,
        solution: "Groove matters more than the grid<br>Listen against the rhythm section<br>Fix only what gets in the way"
      },
      {
        title: "Pitch and Tuning",
        body: "Diagnose whether it is a drifting note or a characteristic delivery<br>Not every inaccuracy is a mistake, sometimes it is style<br>Tuning fixes pitch but cannot add meaning<br><br>Mark specific notes, not the whole track<br>Emotion matters more than perfect pitch<br>Cleanup should be surgical",
        question: "What should you diagnose before tuning?",
        options: ["Only loudness", "Whether it is a drifting note or characteristic delivery", "Only tempo"],
        correct: 1,
        solution: "Separate a mistake from style<br>Tuning fixes pitch, not meaning<br>Fix specific notes"
      },
      {
        title: "Noise and Room",
        body: "Distinguish hiss, hum, room reverb and stray noises<br>Hiss is broadband, hum is tonal<br>Room reverb cannot be removed by a denoiser without loss<br><br>Fix the cause first: cable, grounding, room<br>Then choose the tool: restoration or noise reduction<br>Do not treat a room with a denoiser",
        question: "What cannot be fully removed by a denoiser?",
        options: ["Mains hum", "Room reverb", "A single click"],
        correct: 1,
        solution: "Room reverb is not a denoiser job<br>Hum is tonal, hiss is broadband<br>Cause first, tool second"
      },
      {
        title: "Reference and A/B",
        body: "The reference must run through the same chain at the same loudness<br>LUFS level matching is mandatory, otherwise louder wins<br>Fast A/B reveals differences, long listening fatigues<br><br>Compare balance, density, width and air<br>Do not copy an EQ curve blindly<br>A reference is a guide, not an order",
        question: "How should you compare with a reference?",
        options: ["Make the reference louder", "Through the same chain at matched loudness", "Only at the end"],
        correct: 1,
        solution: "Same chain and matched loudness<br>LUFS matching is mandatory<br>A reference is a guide, not an order"
      },
      {
        title: "Document Decisions",
        body: "Write down: problem, hypothesis, action, result<br>Save before/after or session versions<br>Without notes you will twist the same knobs in circles<br><br>If it got better, stop<br>If it did not help, roll back and try another hypothesis<br>Diagnostics is science, not shamanism",
        question: "What should you write down during diagnostics?",
        options: ["Only the plugin name", "Problem, hypothesis, action, result", "Nothing"],
        correct: 1,
        solution: "Problem, hypothesis, action, result<br>Before/after saves progress<br>Without notes, processing goes in circles"
      },
      {
        title: "Diagnostics Checklist",
        body: `Before processing, verify<br>${M13_CHK}Problem heard in the mix context<br>${M13_CHK}Classified: frequency, dynamics, space, time<br>${M13_CHK}Mute/unmute and solo checked<br>${M13_CHK}Mono and correlation checked<br>${M13_CHK}Reference level matched<br>${M13_CHK}Decision written, before/after saved<br><br>Now you can choose the tool`,
        question: "What belongs on the diagnostics checklist?",
        options: ["Only EQ", "Context, classification, solo/mono, reference, notes", "Only compression"],
        correct: 1,
        solution: "Context, classification, tests, reference, notes<br>The tool is chosen after diagnostics<br>The smallest action that solves the problem"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: listening only in solo and fixing what is not in the mix<br>Mistake #2: EQ before diagnostics, treating the symptom<br>Mistake #3: the master bus instead of the problem source<br><br>Mistake #4: a reference without level matching<br>Mistake #5: ten plugins instead of one solution<br>Mistake #6: not a single note all session",
        question: "What is the most common diagnostics mistake?",
        options: ["Too many notes", "Solo-only listening and EQ before finding the cause", "A reference that is too quiet"],
        correct: 1,
        solution: "Listen in context, find the cause<br>EQ after diagnostics, not before<br>The smallest action instead of ten plugins"
      }
    ]
  },

  ja: {
    moduleName: "モジュール 13",
    moduleTitle: "診断",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "診断とは",
        body: "診断はプラグインを選ぶ前に原因を見つけることです<br>症状：ボーカルが濁る。原因：ギターのマスキングで、ボーカルEQではない<br>原因なしに症状を治すのは、闇雲にノブを回すことです<br><br>まず聞き、次に分類し、その後に直します<br>問題を解決する最小の行動<br>診断は何時間もの処理とプラグインを節約します",
        question: "プラグインを選ぶ前にすることは？",
        options: ["すぐEQを挿す", "問題の原因を見つける", "コンプレッションを足す"],
        correct: 1,
        solution: "症状 → 原因 → 最小の修正<br>プラグインは原因に合わせて選びます<br>診断なしの処理は盲目です"
      },
      {
        title: "文脈で聞く",
        body: "ソロは欠陥を見せますが、バランスは見せません<br>問題はボーカルではなく、それを掩蔽する側かもしれません<br>疑わしい楽器のミュート/解除は速いテストです<br><br>ソロで良くミックスで悪ければマスキングを探します<br>ソロで悪くてもミックスでは正常なことがあります<br>文脈が決定し、ソロが情報を与えます",
        question: "問題の判断はどこでする？",
        options: ["ソロだけ", "ミックスの文脈、ソロは細部用", "マスターだけ"],
        correct: 1,
        solution: "判断はミックスの文脈で<br>ソロは細部を見せ、バランスは見せません<br>ミュート/解除がマスキングを暴きます"
      },
      {
        title: "問題の地図",
        body: "問題を4軸に分けます：周波数、ダイナミクス、空間、時間<br>濁る/刺さるは周波数。浮く/ポンピングはダイナミクス<br>乾く/残響で濁るは空間。グルーヴから外れるは時間<br><br>1つの問題に複数の原因があります<br>すべてを1つのコンプで治さないでください<br>分類が道具の選択を狭めます",
        question: "診断の軸は？",
        options: ["音量とパン", "周波数、ダイナミクス、空間、時間", "周波数だけ"],
        correct: 1,
        solution: "周波数 → ダイナミクス → 空間 → 時間<br>分類が選択を狭めます<br>すべてを1つの道具で治さない"
      },
      {
        title: "周波数マスキング",
        body: "ボーカルとギターは2-4 kHz帯でよく競合します<br>スペクトラムアナライザーは重なりを見せますが、耳が決定します<br>疑わしい音源でEQスイープして共鳴を見つけます<br><br>マスターではなく音源を直します<br>ギターの2 dBカットが、ボーカルの+3 dBより開くことがあります<br>パンも空間を空けます",
        question: "マスキングはどこで直す？",
        options: ["マスターバスで", "掩蔽している音源で", "ボーカルだけで"],
        correct: 1,
        solution: "掩蔽している音源を直します<br>ギターのカットがボーカルを開きます<br>マスターはミックス全体を変えます"
      },
      {
        title: "ダイナミクスとコンプ",
        body: "不均一なフレーズは表現の問題かコンプの問題です<br>GRが多すぎるとポンピングして潰れ、少なすぎると浮きます<br>遅いアタックはピークを通し、速いリリースはポンピングします<br><br>フレーズの語尾とその間の息を聞いてください<br>コンプは制御するもので、表現を置き換えるものではありません<br>診断：これは録音か処理か？",
        question: "コンプが潰しているサインは？",
        options: ["プラグインの色", "ポンピング、失われたトランジェント、疲労感", "プリセット名"],
        correct: 1,
        solution: "ポンピングと失われたトランジェントは過多<br>語尾と息を聞きます<br>コンプは制御し、表現を置き換えません"
      },
      {
        title: "位相とモノ",
        body: "ミックスをモノで確認：ボーカルが消えてはいけません<br>相関メーターが位相問題を見せます<br>2本のマイクやダブルが互いを打ち消すことがあります<br><br>極性反転で即座に直ることがあります<br>時間整列も助かりますが、常にではありません<br>モノで悪ければ広がりは救いません",
        question: "位相が疑わしいときに確認するのは？",
        options: ["ステレオ幅だけ", "モノと相関メーター", "リバーブだけ"],
        correct: 1,
        solution: "モノがボーカルの消失を暴きます<br>相関が位相を見せます<br>反転と整列はテストです"
      },
      {
        title: "タイミングとグルーヴ",
        body: "音程が外れてもグルーヴに乗ることも、逆もあります<br>子音の遅れと母音の引き伸ばしはタイミングの問題<br>すべてをグリッドにクオンタイズしない：グルーヴは拍の間にあります<br><br>グリッドだけでなくドラムとベースに対して聞きます<br>数学的正確さよりポケットが重要です<br>邪魔なものだけ直します",
        question: "タイミング診断で重要なのは？",
        options: ["数学的グリッド", "ドラムとベースに対するポケット", "音量だけ"],
        correct: 1,
        solution: "グルーヴはグリッドより重要<br>リズム隊に対して聞きます<br>邪魔なものだけ直します"
      },
      {
        title: "音程とチューニング",
        body: "漂う音なのか、特徴的な表現なのか診断します<br>すべての不正確さがミスではなく、スタイルのこともあります<br>チューニングは高さを直せても意味は足せません<br><br>トラック全体ではなく特定の音を印します<br>完璧な高さより感情が重要です<br>清掃は外科的であるべきです",
        question: "チューニング前に診断するのは？",
        options: ["音量だけ", "漂う音か特徴的表現か", "テンポだけ"],
        correct: 1,
        solution: "ミスとスタイルを分けます<br>チューニングは高さを直し、意味は直せません<br>特定の音を直します"
      },
      {
        title: "ノイズと部屋",
        body: "ヒス、ハム、部屋の残響、混入音を区別します<br>ヒスは広帯域、ハムはトーン性です<br>部屋の残響はデノイザーで損失なしには除けません<br><br>まず原因を直します：ケーブル、アース、部屋<br>その後に道具を選びます：修復かノイズ除去か<br>部屋をデノイザーで治さないでください",
        question: "デノイザーで完全に除けないものは？",
        options: ["電源ハム", "部屋の残響", "単独のクリック"],
        correct: 1,
        solution: "部屋の残響はデノイザーの仕事ではありません<br>ハムはトーン性、ヒスは広帯域<br>原因が先、道具は後"
      },
      {
        title: "リファレンスとA/B",
        body: "リファレンスは同じチェーンと同じ音量で通します<br>LUFSレベルマッチングは必須、さもないと大きい方が勝ちます<br>速いA/Bは違いを暴き、長い試聴は疲れます<br><br>バランス、密度、幅、空気感を比べます<br>EQカーブを盲目的にコピーしない<br>リファレンスは目安であり命令ではありません",
        question: "リファレンスとの比較方法は？",
        options: ["リファレンスを大きく", "同じチェーンと同じ音量で", "最後だけ"],
        correct: 1,
        solution: "同じチェーンと同じ音量<br>LUFSマッチングは必須<br>リファレンスは目安であり命令ではありません"
      },
      {
        title: "判断を記録する",
        body: "書きます：問題、仮説、行動、結果<br>before/afterかセッションバージョンを保存します<br>メモがないと同じノブを堂々巡りします<br><br>良くなったら止まる<br>助けにならなければ戻して別の仮説を試す<br>診断は科学であり、シャーマニズムではありません",
        question: "診断中に記録するのは？",
        options: ["プラグイン名だけ", "問題、仮説、行動、結果", "何も書かない"],
        correct: 1,
        solution: "問題 → 仮説 → 行動 → 結果<br>before/afterが進捗を守ります<br>メモがないと処理が堂々巡り"
      },
      {
        title: "診断のチェックリスト",
        body: `処理の前に確認<br>${M13_CHK}問題をミックスの文脈で聞いた<br>${M13_CHK}分類：周波数、ダイナミクス、空間、時間<br>${M13_CHK}ミュート/解除とソロを確認<br>${M13_CHK}モノと相関を確認<br>${M13_CHK}リファレンスの音量を合わせた<br>${M13_CHK}判断を記録、before/after保存<br><br>これで道具を選べます`,
        question: "診断チェックリストに含まれるのは？",
        options: ["EQだけ", "文脈、分類、ソロ/モノ、リファレンス、メモ", "コンプだけ"],
        correct: 1,
        solution: "文脈 → 分類 → テスト → リファレンス → メモ<br>道具は診断の後に選びます<br>問題を解決する最小の行動"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：ソロだけで聞き、ミックスにない問題を直す<br>間違い#2：診断前にEQ、症状の治療<br>間違い#3：問題源ではなくマスターバス<br><br>間違い#4：レベルマッチングなしのリファレンス<br>間違い#5：1つの解決策の代わりに10プラグイン<br>間違い#6：セッション中メモが一つもない",
        question: "診断で最も多い間違いは？",
        options: ["メモが多すぎる", "ソロだけの試聴と原因前のEQ", "リファレンスが静かすぎる"],
        correct: 1,
        solution: "文脈で聞き、原因を探します<br>EQは診断の後、前ではありません<br>10プラグインより最小の行動"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ
// ============================================

function getModule13Meta(lang) {
  return MODULE13_DATA[lang] || MODULE13_DATA.ru;
}

function getModule13Cards(lang) {
  const data = MODULE13_DATA[lang] || MODULE13_DATA.ru;

  return data.cards.map((card, idx) => {
    const indexedOptions = card.options.map((opt, i) => ({
      text: opt,
      isCorrect: i === card.correct
    }));

    for (let i = indexedOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
    }

    const newCorrectIndex = indexedOptions.findIndex(o => o.isCorrect);

    return {
      title: card.title,
      body: card.body,
      visual: M13_VISUALS[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}
