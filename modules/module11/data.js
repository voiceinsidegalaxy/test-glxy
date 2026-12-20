// ============================================
// МОДУЛЬ 11: КОМПИНГ
// Файл: modules/module11/data.js
// Языки: ru / en / ja
// ============================================

const M11_CHK = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

const M11_VISUALS = [
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:34px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:34px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-block"><div class="dyn-bar" style="height:34px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T3</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:76px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Comp</div></div></div>`,

  `<div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Takes in one playlist</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Full listen-through done</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Best lines marked</div></div></div>`,

  `<div class="platform-row"><div class="plat-item"><div class="plat-val">low</div><div class="plat-bar" style="height:44px;background:#007AFF;"></div><div class="plat-name">Verse</div></div><div class="plat-item"><div class="plat-val">mid</div><div class="plat-bar" style="height:60px;background:#AF52DE;"></div><div class="plat-name">Pre</div></div><div class="plat-item"><div class="plat-val">high</div><div class="plat-bar" style="height:88px;background:#FFD700;"></div><div class="plat-name">Chorus</div></div><div class="plat-item"><div class="plat-val">mid</div><div class="plat-bar" style="height:56px;background:#FF9500;"></div><div class="plat-name">Bridge</div></div></div>`,

  `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div></div><div class="graph-name">Emotion<br>first</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#007AFF;"></div><div class="g-bar" style="height:11px;background:#007AFF;"></div><div class="g-bar" style="height:11px;background:#007AFF;"></div></div><div class="graph-name">Pitch<br>fixable</div></div></div>`,

  `<div class="phase-wrap"><div class="phase-row"><div class="phase-label">Words</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 Q 12.5 1 25 15 T 50 15 T 75 15 T 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#8E8E93" stroke-width="2"/><line x1="25" y1="0" x2="25" y2="30" stroke="#FF3B30" stroke-width="2"/><line x1="50" y1="0" x2="50" y2="30" stroke="#FF3B30" stroke-width="2"/><line x1="75" y1="0" x2="75" y2="30" stroke="#FF3B30" stroke-width="2"/><line x1="100" y1="0" x2="100" y2="30" stroke="#FF3B30" stroke-width="2"/><line x1="125" y1="0" x2="125" y2="30" stroke="#FF3B30" stroke-width="2"/><line x1="150" y1="0" x2="150" y2="30" stroke="#FF3B30" stroke-width="2"/><line x1="175" y1="0" x2="175" y2="30" stroke="#FF3B30" stroke-width="2"/></svg></div></div><div class="phase-row"><div class="phase-label">Phrases</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 Q 12.5 1 25 15 T 50 15 T 75 15 T 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#FFD700" stroke-width="2"/><line x1="75" y1="0" x2="75" y2="30" stroke="#34C759" stroke-width="2"/><line x1="150" y1="0" x2="150" y2="30" stroke="#34C759" stroke-width="2"/></svg></div></div></div>`,

  `<div class="silence-wrap"><div class="silence-line"></div><div class="silence-cut"></div><div class="silence-flat"></div></div>`,

  `<svg viewBox="0 0 230 100" style="width:100%;max-width:230px;height:auto" role="img" aria-label="Crossfade between two takes"><rect x="10" y="26" width="105" height="40" rx="6" fill="rgba(255,215,0,.16)" stroke="#FFD700" stroke-width="1.5"/><rect x="115" y="26" width="105" height="40" rx="6" fill="rgba(0,122,255,.16)" stroke="#007AFF" stroke-width="1.5"/><path d="M95 26 L135 66" stroke="#FFD700" stroke-width="2" fill="none"/><path d="M95 66 L135 26" stroke="#007AFF" stroke-width="2" fill="none"/><line x1="95" y1="18" x2="95" y2="74" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><line x1="135" y1="18" x2="135" y2="74" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><text x="55" y="20" fill="#FFD700" font-size="10" font-family="Inter,sans-serif" text-anchor="middle">Take A</text><text x="175" y="20" fill="#007AFF" font-size="10" font-family="Inter,sans-serif" text-anchor="middle">Take B</text><text x="115" y="90" fill="#8E8E93" font-size="11" font-family="Inter,sans-serif" text-anchor="middle">5-30 ms</text></svg>`,

  `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">Take A</div><div class="spectrum-label mix">Punch</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,

  `<div class="mono-pill">KEEP BREATHS</div>`,

  `<div class="ab-switch"><div class="ab-btn a">A</div><div class="ab-arrow">⇄</div><div class="ab-btn b">B</div></div>`,

  `<div class="timer-badge">2-5 ms</div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Map</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Cuts</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Check</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Word-by-<br>word cuts</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Mid-vowel<br>joins</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">All breaths<br>deleted</div></div></div>`
];

const MODULE11_DATA = {
  ru: {
    moduleName: "Модуль 11",
    moduleTitle: "Компинг",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Что такое компинг",
        body: "Компинг — сборка одного лид-вокала из лучших моментов дублей<br>Не выбор одного дубля целиком, а монтаж по фразам<br>Цель — единая подача, будто спета за один раз<br><br>Слушатель не должен слышать швы<br>Хороший комп звучит как живое исполнение<br>Плохой — как нарезка из разных людей",
        question: "Что такое компинг?",
        options: ["Выбор одного лучшего дубля целиком", "Сборка лида из лучших фраз разных дублей", "Наложение всех дублей одновременно"],
        correct: 1,
        solution: "Компинг — монтаж по фразам<br>Цель — единая подача без слышимых швов<br>Не нарезка, а цельное исполнение"
      },
      {
        title: "Плейлист и подготовка",
        body: "Собери дубли в плейлист на одной дорожке: lanes или take folder<br>Одинаковые микрофон, дистанция и тональность — база<br>Прослушай все дубли целиком один раз, прежде чем резать<br><br>Отметь удачные строки маркерами или цветом<br>Заметки с сессии экономят часы поиска<br>Хаос в дублях превращает компинг в археологию",
        question: "Что сделать до начала компинга?",
        options: ["Сразу резать первый дубль", "Собрать плейлист, прослушать всё и отметить лучшее", "Удалить лишние дубли наугад"],
        correct: 1,
        solution: "Плейлист на одной дорожке<br>Прослушай всё целиком и отметь удачное<br>Заметки с сессии — карта компинга"
      },
      {
        title: "Карта песни",
        body: "Сначала реши, какой характер нужен в каждой секции<br>Куплет — близко и сдержанно, припев — открыто и мощно<br>Выбирай строки под эту карту, а не по красоте отдельно<br><br>Без карты комп получается лоскутным<br>Драматургия важнее локального совершенства<br>Секции должны расти, а не спорить друг с другом",
        question: "Зачем карта песни перед компингом?",
        options: ["Чтобы быстрее нарезать", "Чтобы выбирать строки под характер секции", "Это не нужно"],
        correct: 1,
        solution: "Сначала характер каждой секции<br>Потом строки, которые ему служат<br>Без карты комп звучит лоскутно"
      },
      {
        title: "Критерии выбора",
        body: "Первый критерий — эмоция и подача<br>Второй — интонация, третий — тайминг<br>Четвёртый — совпадение тембра с соседними фразами<br><br>Ноту поправит тюнинг, подачу не поправит ничто<br>Не выбирай точный дубль вместо живого<br>Технически чистый, но пустой комп проигрывает",
        question: "Что первый критерий выбора дубля?",
        options: ["Идеальная интонация", "Эмоция и подача", "Самая громкая запись"],
        correct: 1,
        solution: "Эмоция → интонация → тайминг → тембр<br>Ноты правятся тюнингом, подача — нет<br>Живой дубль важнее точного"
      },
      {
        title: "Фраза целиком",
        body: "Собирай по фразам и строкам, а не по отдельным словам<br>Слово за словом даёт франкенштейна без дыхания и логики<br>Чем меньше склеек, тем живее результат<br><br>Слушай фразу от начала до конца, а не фрагмент<br>Внутри фразы есть рост и спад — их нельзя рвать<br>Одна склейка на строку — хороший ориентир",
        question: "С каким шагом собирать комп?",
        options: ["По отдельным словам", "По фразам и строкам", "По слогам"],
        correct: 1,
        solution: "Фраза — минимальная единица компинга<br>Нарезка по словам убивает дыхание и логику<br>Меньше склеек = живее результат"
      },
      {
        title: "Точки склейки",
        body: "Режь на дыхании, паузе или перед согласной<br>Никогда не режь посередине гласной или тянущейся ноты<br>Согласные дают естественную границу, гласные — нет<br><br>Ставь точку в нуле пересечения волны<br>Пауза прощает почти любую склейку<br>Середина гласной выдаёт шов скачком тембра",
        question: "Где ставить точку склейки?",
        options: ["Посередине гласной", "На дыхании, паузе или перед согласной", "Где удобно мышкой"],
        correct: 1,
        solution: "Дыхание, пауза, граница согласной<br>Ноль пересечения против щелчка<br>Середина гласной всегда слышна"
      },
      {
        title: "Кроссфейды",
        body: "Кроссфейд 5-10 ms на плотных согласных<br>20-50 ms на тянущихся нотах и дыханиях<br>Слишком короткий даёт щелчок, слишком длинный — провал<br><br>Equal-power для похожего материала, linear для разного<br>Проверяй кроссфейд на тихой громкости<br>Провал или горб на стыке слышен как яма в звуке",
        question: "Какой кроссфейд на тянущейся ноте?",
        options: ["1 ms", "20-50 ms", "500 ms"],
        correct: 1,
        solution: "5-10 ms на согласных, 20-50 ms на нотах<br>Короткий даёт щелчок, длинный — провал<br>Проверяй на тихой громкости"
      },
      {
        title: "Совпадение тембра",
        body: "Дубли должны совпадать по дистанции, подаче и яркости<br>Если панч записан ближе — он будет бубнить<br>Проксимити-эффект выдаёт шов даже при идеальном тайминге<br><br>Слушай соседние фразы вместе, а не по отдельности<br>Небольшая коррекция EQ спрячет шов<br>Лучше перезаписать фразу, чем склеивать несравнимое",
        question: "Почему панч с другой дистанции слышен?",
        options: ["Из-за громкости", "Из-за проксимити-эффекта и другого тембра", "Из-за названия дорожки"],
        correct: 1,
        solution: "Другая дистанция = другой тембр<br>Проксимити-эффект выдаёт шов<br>Слушай соседние фразы вместе"
      },
      {
        title: "Дыхания",
        body: "Не удаляй все дыхания — без них вокал звучит неживым<br>Дыхание — часть фразировки и ритма подачи<br>Прибери их на 3-6 dB вместо удаления<br><br>Оставь дыхание перед важной фразой<br>Полностью вырезанные вдохи дают эффект робота<br>Слушатель не замечает дыханий, но замечает их отсутствие",
        question: "Что делать с дыханиями в компе?",
        options: ["Вырезать все подчистую", "Оставить и прибрать на 3-6 dB", "Заменить реверберацией"],
        correct: 1,
        solution: "Дыхания — часть фразировки<br>Прибери на 3-6 dB, не удаляй<br>Без вдохов вокал звучит неживым"
      },
      {
        title: "Проверка склеек",
        body: "Сначала проверь в соло на щелчки и артефакты<br>Потом обязательно в контексте микса<br>Тихая громкость выявляет скачки уровня лучше громкой<br><br>Моно выявляет фазовые проблемы склейки<br>Наушники показывают детали, мониторы — баланс<br>Проверь на свежих ушах: уставшие пропускают швы",
        question: "Как проверять комп?",
        options: ["Только в соло на большой громкости", "В соло, потом в миксе, тихо и в моно", "Не проверять, и так сойдёт"],
        correct: 1,
        solution: "Соло на щелчки → микс на смысл<br>Тихая громкость выявляет скачки<br>Моно выявляет фазу, свежие уши — швы"
      },
      {
        title: "Клики и артефакты",
        body: "Щелчок на склейке — это разрыв волны не в нуле<br>Фейд 2-5 ms на краях клипа убирает большинство щелчков<br>DC offset даёт низкочастотный толчок на стыке<br><br>Проверь края каждого клипа, а не только стыки<br>Один громкий прослух в наушниках находит всё<br>Щелчок, не слышный в миксе, слышен в наушниках слушателя",
        question: "Откуда щелчок на склейке?",
        options: ["От слишком длинного кроссфейда", "От разрыва волны не в нуле", "От дыхания"],
        correct: 1,
        solution: "Разрыв не в нуле даёт щелчок<br>Фейд 2-5 ms на краях клипа<br>Проверь в наушниках один раз громко"
      },
      {
        title: "Чек-лист компинга",
        body: `Перед финалом компинга проверь<br>${M11_CHK}Плейлист собран, лучшее отмечено<br>${M11_CHK}Карта секций задана<br>${M11_CHK}Склейки на дыханиях и согласных<br>${M11_CHK}Кроссфейды без провалов и щелчков<br>${M11_CHK}Дыхания прибраны, не удалены<br>${M11_CHK}Проверка в соло, в миксе, тихо и в моно<br><br>Комп должен звучать как один дубль`,
        question: "Что входит в чек-лист компинга?",
        options: ["Только количество дублей", "Карта, точки склейки, кроссфейды, дыхания, проверка", "Только громкость"],
        correct: 1,
        solution: "Карта → склейки → кроссфейды → дыхания → проверка<br>Цель — звучание одного дубля<br>Швы не должны быть слышны"
      },
      {
        title: "Частые ошибки",
        body: "Ошибка №1: нарезка по словам — франкенштейн<br>Ошибка №2: склейка посередине гласной<br>Ошибка №3: удалены все дыхания<br><br>Ошибка №4: нет кроссфейдов — щелчки по всему вокалу<br>Ошибка №5: выбран точный дубль вместо живого<br>Ошибка №6: проверка только в соло, без микса",
        question: "Самая частая ошибка компинга?",
        options: ["Слишком мало дублей", "Нарезка по словам и склейки посередине гласной", "Слишком много маркеров"],
        correct: 1,
        solution: "Собирай по фразам, режь на паузах<br>Кроссфейды обязательны<br>Проверяй в контексте микса"
      }
    ]
  },

  en: {
    moduleName: "Module 11",
    moduleTitle: "Comping",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "What Comping Is",
        body: "Comping builds one lead vocal from the best moments of several takes<br>It is not picking one whole take, it is editing phrase by phrase<br>The goal is a single delivery, as if sung in one pass<br><br>The listener should never hear the joins<br>A good comp sounds like a live performance<br>A bad one sounds stitched from different people",
        question: "What is comping?",
        options: ["Picking one best take in full", "Building a lead from the best phrases of several takes", "Layering all takes at once"],
        correct: 1,
        solution: "Comping is phrase-level editing<br>The goal is one delivery with no audible joins<br>Not a collage, a single performance"
      },
      {
        title: "Playlist and Preparation",
        body: "Gather the takes into one playlist on a single track: lanes or a take folder<br>The same mic, distance and key are the baseline<br>Listen through every take once before you cut anything<br><br>Mark the good lines with markers or colour<br>Session notes save hours of searching<br>Chaos in the takes turns comping into archaeology",
        question: "What should you do before comping starts?",
        options: ["Start cutting the first take", "Build the playlist, listen through, mark the best", "Delete extra takes at random"],
        correct: 1,
        solution: "One playlist on a single track<br>Listen through everything and mark the good parts<br>Session notes are your comping map"
      },
      {
        title: "Song Map",
        body: "Decide first what character each section needs<br>Verse close and restrained, chorus open and powerful<br>Choose lines that serve that map, not lines that sound nice alone<br><br>Without a map the comp becomes a patchwork<br>Drama matters more than local perfection<br>Sections should build, not argue with each other",
        question: "Why map the song before comping?",
        options: ["To cut faster", "To choose lines that serve each section's character", "It is not needed"],
        correct: 1,
        solution: "Character of each section first<br>Then the lines that serve it<br>Without a map the comp sounds patchy"
      },
      {
        title: "Selection Criteria",
        body: "First criterion: emotion and delivery<br>Second: pitch, third: timing<br>Fourth: tonal match with the neighbouring phrases<br><br>Tuning fixes a note, nothing fixes delivery<br>Never choose the accurate take over the live one<br>A technically clean but empty comp loses",
        question: "What is the first selection criterion?",
        options: ["Perfect pitch", "Emotion and delivery", "The loudest recording"],
        correct: 1,
        solution: "Emotion, then pitch, timing and tone<br>Notes can be tuned, delivery cannot<br>A live take beats an accurate one"
      },
      {
        title: "Whole Phrases",
        body: "Build by phrases and lines, not by individual words<br>Word by word produces a Frankenstein with no breath or logic<br>The fewer joins, the more alive the result<br><br>Listen to the phrase from start to end, not to a fragment<br>A phrase has rise and fall inside it, do not tear them<br>One join per line is a good target",
        question: "At what step should a comp be built?",
        options: ["Word by word", "By phrases and lines", "Syllable by syllable"],
        correct: 1,
        solution: "The phrase is the smallest comping unit<br>Word-level cutting kills breath and logic<br>Fewer joins means a more alive result"
      },
      {
        title: "Edit Points",
        body: "Cut on a breath, a pause or before a consonant<br>Never cut in the middle of a vowel or a sustained note<br>Consonants give a natural boundary, vowels do not<br><br>Place the point at a zero crossing of the waveform<br>A pause forgives almost any join<br>Mid-vowel gives the join away with a jump in tone",
        question: "Where should the edit point go?",
        options: ["In the middle of a vowel", "On a breath, a pause or before a consonant", "Wherever the mouse lands"],
        correct: 1,
        solution: "Breath, pause, consonant boundary<br>Zero crossing prevents clicks<br>Mid-vowel is always audible"
      },
      {
        title: "Crossfades",
        body: "Crossfade 5-10 ms on tight consonants<br>20-50 ms on sustained notes and breaths<br>Too short gives a click, too long gives a dip<br><br>Equal-power for similar material, linear for different material<br>Check the crossfade at low volume<br>A dip or bump at the join is heard as a hole in the sound",
        question: "What crossfade length suits a sustained note?",
        options: ["1 ms", "20-50 ms", "500 ms"],
        correct: 1,
        solution: "5-10 ms on consonants, 20-50 ms on notes<br>Short clicks, long dips<br>Check at low volume"
      },
      {
        title: "Matching Tone",
        body: "Takes should match in distance, delivery and brightness<br>A punch recorded closer will sound boomy<br>Proximity effect reveals the join even with perfect timing<br><br>Listen to neighbouring phrases together, not in isolation<br>A small EQ correction can hide the join<br>Re-recording the phrase beats stitching incomparable material",
        question: "Why is a punch from a different distance audible?",
        options: ["Because of loudness", "Because of proximity effect and a different tone", "Because of the track name"],
        correct: 1,
        solution: "Different distance means different tone<br>Proximity effect reveals the join<br>Listen to neighbouring phrases together"
      },
      {
        title: "Breaths",
        body: "Do not delete every breath, without them the vocal sounds lifeless<br>Breathing is part of phrasing and the rhythm of delivery<br>Lower them by 3-6 dB instead of removing them<br><br>Keep the breath before an important phrase<br>Fully removed inhales create a robot effect<br>Listeners do not notice breaths, but they notice their absence",
        question: "What should you do with breaths in a comp?",
        options: ["Cut them all out", "Keep them and lower by 3-6 dB", "Replace them with reverb"],
        correct: 1,
        solution: "Breaths are part of phrasing<br>Lower by 3-6 dB, do not remove<br>Without inhales the vocal sounds lifeless"
      },
      {
        title: "Checking the Joins",
        body: "First check in solo for clicks and artefacts<br>Then always check in the context of the mix<br>Low volume reveals level jumps better than loud<br><br>Mono reveals phase problems at the join<br>Headphones show detail, monitors show balance<br>Check with fresh ears, tired ears miss joins",
        question: "How should a comp be checked?",
        options: ["Only in solo at high volume", "In solo, then in the mix, quietly and in mono", "No need to check"],
        correct: 1,
        solution: "Solo for clicks, mix for meaning<br>Low volume reveals level jumps<br>Mono reveals phase, fresh ears reveal joins"
      },
      {
        title: "Clicks and Artefacts",
        body: "A click at a join is a waveform break away from zero<br>A 2-5 ms fade at clip edges removes most clicks<br>DC offset causes a low-frequency thump at the join<br><br>Check the edges of every clip, not only the joins<br>One loud headphone pass finds everything<br>A click hidden in the mix is audible in the listener's headphones",
        question: "Where does a click at a join come from?",
        options: ["A crossfade that is too long", "A waveform break away from zero", "A breath"],
        correct: 1,
        solution: "A non-zero break causes the click<br>2-5 ms fades at clip edges<br>Do one loud headphone check"
      },
      {
        title: "Comping Checklist",
        body: `Before finishing the comp, verify<br>${M11_CHK}Playlist built, best parts marked<br>${M11_CHK}Section map defined<br>${M11_CHK}Joins on breaths and consonants<br>${M11_CHK}Crossfades with no dips or clicks<br>${M11_CHK}Breaths lowered, not deleted<br>${M11_CHK}Checked in solo, in the mix, quietly and in mono<br><br>The comp should sound like one take`,
        question: "What belongs on the comping checklist?",
        options: ["Only the number of takes", "Map, edit points, crossfades, breaths, checking", "Only loudness"],
        correct: 1,
        solution: "Map, joins, crossfades, breaths, checking<br>The goal is the sound of a single take<br>Joins must not be audible"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: word-by-word cutting makes a Frankenstein<br>Mistake #2: joining in the middle of a vowel<br>Mistake #3: every breath deleted<br><br>Mistake #4: no crossfades, clicks across the whole vocal<br>Mistake #5: choosing the accurate take over the live one<br>Mistake #6: checking only in solo, never in the mix",
        question: "What is the most common comping mistake?",
        options: ["Too few takes", "Word-level cutting and mid-vowel joins", "Too many markers"],
        correct: 1,
        solution: "Build by phrases, cut on pauses<br>Crossfades are mandatory<br>Check in the context of the mix"
      }
    ]
  },

  ja: {
    moduleName: "モジュール 11",
    moduleTitle: "コンピング",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "コンピングとは",
        body: "コンピングは複数テイクの最良の瞬間から1本のリードボーカルを作ります<br>1テイクを丸ごと選ぶのではなく、フレーズ単位で編集します<br>目標は一息で歌われたような統一された表現です<br><br>聴き手に継ぎ目を聞かせてはいけません<br>良いコンプは生の演奏に聞こえます<br>悪いコンプは別人の切り貼りに聞こえます",
        question: "コンピングとは？",
        options: ["最良の1テイクを丸ごと選ぶこと", "複数テイクの最良のフレーズからリードを作ること", "全テイクを同時に重ねること"],
        correct: 1,
        solution: "コンピングはフレーズ単位の編集です<br>目標は継ぎ目のない統一された表現<br>切り貼りではなく一つの演奏です"
      },
      {
        title: "プレイリストと準備",
        body: "テイクを1トラックのプレイリストにまとめます：レーンやテイクフォルダ<br>同じマイク、距離、キーが前提です<br>切る前に全テイクを一度通して聞いてください<br><br>良いラインはマーカーや色で印します<br>セッションのメモが何時間もの探索を節約します<br>テイクの混沌はコンピングを考古学にします",
        question: "コンピング前にすることは？",
        options: ["すぐ最初のテイクを切る", "プレイリストを作り、全部聞き、最良を印す", "不要なテイクを当てずっぽうに消す"],
        correct: 1,
        solution: "1トラックにプレイリスト<br>全部通して聞き、良い部分を印す<br>セッションのメモが地図になります"
      },
      {
        title: "曲の地図",
        body: "まず各セクションにどんな性格が必要か決めます<br>ヴァースは近く控えめに、コーラスは開いて力強く<br>単独で綺麗かではなく、その地図に合うラインを選びます<br><br>地図がないとコンプは継ぎはぎになります<br>物語は部分的な完璧さより重要です<br>セクションは互いに争わず、積み上がるべきです",
        question: "コンピング前に曲の地図を作る理由は？",
        options: ["早く切るため", "各セクションの性格に合うラインを選ぶため", "必要ない"],
        correct: 1,
        solution: "まず各セクションの性格<br>次にそれに合うライン<br>地図がないと継ぎはぎに聞こえます"
      },
      {
        title: "選択の基準",
        body: "第一の基準は感情と表現<br>二番目は音程、三番目はタイミング<br>四番目は前後のフレーズとの音色の一致<br><br>音程は補正できますが、表現は何でも直せません<br>正確なテイクより生のテイクを選んでください<br>技術的に綺麗でも空っぽのコンプは負けます",
        question: "第一の選択基準は？",
        options: ["完璧な音程", "感情と表現", "最も大きい録音"],
        correct: 1,
        solution: "感情 → 音程 → タイミング → 音色<br>音程は補正でき、表現はできません<br>生のテイクが正確なテイクに勝ります"
      },
      {
        title: "フレーズ単位",
        body: "単語ごとではなく、フレーズとライン単位で組みます<br>単語ごとは息も論理もないフランケンシュタインになります<br>継ぎ目が少ないほど結果は生きています<br><br>断片ではなくフレーズを最初から最後まで聞いてください<br>フレーズ内には上がりと下がりがあり、引き裂いてはいけません<br>1ラインに1継ぎ目が良い目安です",
        question: "コンプを組む単位は？",
        options: ["単語ごと", "フレーズとライン単位", "音節ごと"],
        correct: 1,
        solution: "フレーズがコンピングの最小単位です<br>単語ごとの切断は息と論理を殺します<br>継ぎ目が少ないほど生きます"
      },
      {
        title: "編集点",
        body: "息、休符、または子音の前で切ります<br>母音の途中や伸ばした音の途中で切ってはいけません<br>子音は自然な境界を作り、母音は作りません<br><br>点は波形のゼロクロシングに置きます<br>休符はほぼどんな継ぎ目も許します<br>母音の途中は音色の跳躍で継ぎ目が露出します",
        question: "編集点はどこに置く？",
        options: ["母音の途中", "息、休符、または子音の前", "マウスが置いた場所"],
        correct: 1,
        solution: "息、休符、子音の境界<br>ゼロクロシングでクリックを防ぎます<br>母音の途中は必ず聞こえます"
      },
      {
        title: "クロスフェード",
        body: "密な子音ではクロスフェード5-10 ms<br>伸ばした音や息では20-50 ms<br>短すぎるとクリック、長すぎると凹みになります<br><br>似た素材にはequal-power、異なる素材にはlinear<br>クロスフェードは小さい音量で確認してください<br>継ぎ目の凹みや盛り上がりは音の穴として聞こえます",
        question: "伸ばした音のクロスフェード長は？",
        options: ["1 ms", "20-50 ms", "500 ms"],
        correct: 1,
        solution: "子音は5-10 ms、伸ばした音は20-50 ms<br>短いとクリック、長いと凹み<br>小さい音量で確認します"
      },
      {
        title: "音色を合わせる",
        body: "テイクは距離、表現、明るさで一致すべきです<br>近距離で録ったパンチはこもって鳴ります<br>近接効果はタイミングが完璧でも継ぎ目を露出させます<br><br>隣接するフレーズを単独ではなく一緒に聞いてください<br>小さなEQ補正で継ぎ目を隠せます<br>比べられないものを繋ぐより、そのフレーズを録り直します",
        question: "距離の違うパンチが聞こえる理由は？",
        options: ["音量のせいで", "近接効果と異なる音色のせいで", "トラック名のせいで"],
        correct: 1,
        solution: "距離が違えば音色も違います<br>近接効果が継ぎ目を露出させます<br>隣接フレーズは一緒に聞きます"
      },
      {
        title: "息",
        body: "すべての息を削除しないでください。ないとボーカルは生きて聞こえません<br>息はフレージングと表現のリズムの一部です<br>削除する代わりに3-6 dB下げてください<br><br>重要なフレーズの前の息は残します<br>吸気を完全に切るとロボットのような効果になります<br>聴き手は息に気づきませんが、その不在には気づきます",
        question: "コンプの息はどう扱う？",
        options: ["全部切り取る", "残して3-6 dB下げる", "リバーブに置き換える"],
        correct: 1,
        solution: "息はフレージングの一部です<br>削除せず3-6 dB下げます<br>吸気がないと生きて聞こえません"
      },
      {
        title: "継ぎ目の確認",
        body: "まずソロでクリックとアーティファクトを確認します<br>次に必ずミックスの文脈で確認します<br>小さい音量は大きい音量よりレベルの跳躍を暴きます<br><br>モノは継ぎ目の位相問題を暴きます<br>ヘッドフォンは細部、モニターはバランスを示します<br>新鮮な耳で確認してください。疲れた耳は継ぎ目を通します",
        question: "コンプの確認方法は？",
        options: ["大音量のソロだけ", "ソロ、次にミックス、小音量とモノで", "確認しない"],
        correct: 1,
        solution: "ソロでクリック、ミックスで意味<br>小音量はレベルの跳躍を暴きます<br>モノは位相、新鮮な耳は継ぎ目を暴きます"
      },
      {
        title: "クリックとアーティファクト",
        body: "継ぎ目のクリックはゼロでない位置での波形の断裂です<br>クリップ端の2-5 msフェードが大半のクリックを除きます<br>DCオフセットは継ぎ目で低域の突発音を生みます<br><br>継ぎ目だけでなく全クリップの端を確認してください<br>ヘッドフォンで一度大きく聞けば全部見つかります<br>ミックスで隠れるクリックは聴き手のヘッドフォンで聞こえます",
        question: "継ぎ目のクリックの原因は？",
        options: ["長すぎるクロスフェード", "ゼロでない位置での波形の断裂", "息"],
        correct: 1,
        solution: "ゼロでない断裂がクリックを生みます<br>クリップ端に2-5 msのフェード<br>ヘッドフォンで一度大きく確認します"
      },
      {
        title: "コンピングのチェックリスト",
        body: `コンプを仕上げる前に確認<br>${M11_CHK}プレイリスト構築、最良部分を印した<br>${M11_CHK}セクションの地図を決めた<br>${M11_CHK}継ぎ目は息と子音の上<br>${M11_CHK}クロスフェードに凹みとクリックなし<br>${M11_CHK}息は下げたが削除していない<br>${M11_CHK}ソロ、ミックス、小音量、モノで確認<br><br>コンプは1テイクに聞こえるべきです`,
        question: "コンピングのチェックリストに含まれるのは？",
        options: ["テイク数だけ", "地図、編集点、クロスフェード、息、確認", "音量だけ"],
        correct: 1,
        solution: "地図 → 継ぎ目 → クロスフェード → 息 → 確認<br>目標は1テイクの響き<br>継ぎ目は聞こえてはいけません"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：単語ごとの切断でフランケンシュタイン<br>間違い#2：母音の途中での継ぎ目<br>間違い#3：すべての息を削除<br><br>間違い#4：クロスフェードなしでボーカル中にクリック<br>間違い#5：生のテイクより正確なテイクを選ぶ<br>間違い#6：ソロだけで確認しミックスで聞かない",
        question: "コンピングで最も多い間違いは？",
        options: ["テイクが少なすぎる", "単語ごとの切断と母音途中の継ぎ目", "マーカーが多すぎる"],
        correct: 1,
        solution: "フレーズで組み、休符で切ります<br>クロスフェードは必須です<br>ミックスの文脈で確認します"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ
// ============================================

function getModule11Meta(lang) {
  return MODULE11_DATA[lang] || MODULE11_DATA.ru;
}

function getModule11Cards(lang) {
  const data = MODULE11_DATA[lang] || MODULE11_DATA.ru;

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
      visual: M11_VISUALS[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}
