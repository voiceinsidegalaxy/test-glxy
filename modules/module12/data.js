// ============================================
// МОДУЛЬ 12: ВОССТАНОВЛЕНИЕ
// Файл: modules/module12/data.js
// Языки: ru / en / ja
// ============================================

const M12_CHK = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

const M12_VISUALS = [
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Damage</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Repair</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:78px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Mix</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:26px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">DC</div></div><div class="dyn-block"><div class="dyn-bar" style="height:36px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Hum</div></div><div class="dyn-block"><div class="dyn-bar" style="height:46px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Clicks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:56px;background:#FF9500;border-radius:8px;"></div><div class="dyn-bar-label">Clip</div></div><div class="dyn-block"><div class="dyn-bar" style="height:66px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Plosive</div></div></div>`,

  `<div class="phase-wrap"><div class="phase-row"><div class="phase-label">Click</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 Q 12.5 4 25 15 T 50 15 T 75 15 L 88 15 L 92 0 L 96 30 L 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#FF3B30" stroke-width="2"/></svg></div></div><div class="phase-row"><div class="phase-label">Repaired</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 Q 12.5 4 25 15 T 50 15 T 75 15 T 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#FFD700" stroke-width="2"/></svg></div></div></div>`,

  `<div class="pink-noise"><div class="noise-fill" style="background:linear-gradient(to top,rgba(255,59,48,.35),transparent)"></div><div class="noise-label" style="color:#FF3B30">Crackle</div></div>`,

  `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:100%;background:#FF3B30;"></div></div><div class="meter-markers"><span class="top">0 dBFS</span><span class="mid">CLIP</span><span>-Inf</span></div></div>`,

  `<div class="mode-graph"><div class="mode-line"></div><div class="mode-dip"></div><div class="mode-label">50 Hz + harmonics</div></div>`,

  `<div class="phase-wrap"><div class="phase-row"><div class="phase-label">DC offset</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><line x1="0" y1="15" x2="200" y2="15" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><path d="M0 8 Q 12.5 -3 25 8 T 50 8 T 75 8 T 100 8 T 125 8 T 150 8 T 175 8 T 200 8" fill="none" stroke="#FF3B30" stroke-width="2"/></svg></div></div><div class="phase-row"><div class="phase-label">Centered</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><line x1="0" y1="15" x2="200" y2="15" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><path d="M0 15 Q 12.5 4 25 15 T 50 15 T 75 15 T 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#34C759" stroke-width="2"/></svg></div></div></div>`,

  `<div class="spectrum-compare"><div class="spectrum-line ref" style="bottom:70px"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref" style="bottom:75px">Plosive</div><div class="spectrum-label mix">HPF 100 Hz</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,

  `<div class="silence-wrap"><div class="silence-line"></div><div class="silence-cut"></div><div class="silence-flat"></div></div>`,

  `<div class="ab-switch"><div class="ab-btn a">A</div><div class="ab-arrow">⇄</div><div class="ab-btn b">B</div></div>`,

  `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div></div><div class="graph-name">Repairable<br>clicks, hum</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div></div><div class="graph-name">Lost<br>hard clipping</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Clicks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Clip</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Hum</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Over-<br>processed</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Saving<br>the unsavable</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No room<br>tone</div></div></div>`
];

const MODULE12_DATA = {
  ru: {
    moduleName: "Модуль 12",
    moduleTitle: "Восстановление",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Что такое восстановление",
        body: "Восстановление — ремонт повреждений, а не улучшение тембра<br>Щелчки, клиппинг, гул и удары убираются до EQ и компрессии<br>Компрессор поднимает тихое — вместе с ним он поднимает и мусор<br><br>Сначала сделай запись пригодной, потом красивой<br>Ремонт после обработки почти всегда хуже<br>Это техническая гигиена, а не творческий этап",
        question: "Когда делать восстановление?",
        options: ["После компрессии и EQ", "До EQ и компрессии", "В самом конце на мастере"],
        correct: 1,
        solution: "Ремонт до тональной обработки<br>Компрессор усиливает щелчки и шум<br>Сначала пригодность, потом красота"
      },
      {
        title: "Порядок ремонта",
        body: "DC offset → гул → щелчки → клиппинг → взрывные → шум<br>Смещение убираем первым: оно съедает запас и ломает детекторы<br>Гул убираем до щелчков, иначе декликер реагирует на низ<br><br>Широкополосный шум — последний этап, отдельный модуль<br>Каждый шаг меняет условия для следующего<br>Прыгать по порядку — значит переделывать дважды",
        question: "Что убирать первым?",
        options: ["Широкополосный шум", "DC offset", "Взрывные согласные"],
        correct: 1,
        solution: "DC → гул → щелчки → клиппинг → взрывные → шум<br>Смещение ломает работу детекторов<br>Порядок экономит переделки"
      },
      {
        title: "Клики и попапы",
        body: "Щелчок — короткий выброс длиной 1-10 ms<br>Декликер интерполирует повреждённый участок по соседям<br>Слишком высокая чувствительность съедает согласные и транзиенты<br><br>Одиночный сложный щелчок лечат вручную в спектрограмме<br>Проверяй результат в соло и на тихой громкости<br>Артефакт «под водой» хуже исходного щелчка",
        question: "Как работает декликер?",
        options: ["Вырезает участок целиком", "Интерполирует повреждение по соседним сэмплам", "Добавляет реверб, чтобы скрыть"],
        correct: 1,
        solution: "Интерполяция по соседям<br>Завышенная чувствительность ест согласные<br>Сложный щелчок правь вручную"
      },
      {
        title: "Треск и crackle",
        body: "Crackle — плотный поток мелких щелчков, а не один выброс<br>Причины: плохой кабель, цифровые выпадения, винил, статика<br>Декликер по одному щелчку тут не справится — нужен decrackle<br><br>Начинай с минимальной глубины и добавляй по необходимости<br>Слишком агрессивный decrackle замыливает верх<br>Если треск по всему треку — сначала устрани причину, потом чисти",
        question: "Чем crackle отличается от щелчка?",
        options: ["Ничем", "Это плотный поток мелких щелчков", "Это низкочастотный гул"],
        correct: 1,
        solution: "Crackle — множество мелких щелчков<br>Нужен decrackle, а не одиночный декликер<br>Минимальная глубина, иначе замылится верх"
      },
      {
        title: "Клиппинг",
        body: "Клиппинг — срезанные вершины волны, информация утрачена<br>Деклиппер достраивает пики интерполяцией и возвращает запас<br>Он не восстанавливает утраченные гармоники, а делает правдоподобную замену<br><br>Лёгкий клиппинг на 2-3 пиках лечится хорошо<br>Плотный клиппинг по всей фразе — перезапись<br>После деклиппера обязательно оставь запас по уровню",
        question: "Что реально делает деклиппер?",
        options: ["Возвращает исходный звук полностью", "Достраивает пики интерполяцией", "Просто делает тише"],
        correct: 1,
        solution: "Достройка пиков, а не восстановление оригинала<br>Лёгкий клиппинг лечится, плотный — перезапись<br>После ремонта оставь запас"
      },
      {
        title: "Гул и buzz",
        body: "Гул сети — 50 Hz в Европе и России, 60 Hz в США<br>К нему идут гармоники: 100, 150, 200 Hz и дальше<br>Узкие notch-фильтры серией убирают гул, не трогая голос<br><br>Buzz с диммера шире и грязнее, чем чистый hum<br>Сначала устрани причину: земля, кабель, подальше от блока питания<br>Фильтр — последнее средство, а не первое",
        question: "Какая частота сетевого гула в России?",
        options: ["60 Hz", "50 Hz и её гармоники", "1 kHz"],
        correct: 1,
        solution: "50 Hz плюс гармоники 100, 150, 200 Hz<br>Узкие notch-фильтры серией<br>Сначала устрани причину, потом фильтруй"
      },
      {
        title: "DC offset",
        body: "DC offset — волна смещена относительно нулевой линии<br>Он съедает запас по уровню и даёт толчок на стыках<br>Убирается функцией Remove DC или фильтром 10-20 Hz<br><br>Смещение мешает детекторам компрессора и декликера<br>Проверяй визуально: волна должна быть симметрична<br>Это первый шаг ремонта, а не косметика",
        question: "Чем вреден DC offset?",
        options: ["Ничем, это косметика", "Съедает запас и даёт толчки на стыках", "Добавляет верхние частоты"],
        correct: 1,
        solution: "Смещение съедает headroom<br>Толчки на стыках и сбои детекторов<br>Убирай первым: Remove DC или HPF 10-20 Hz"
      },
      {
        title: "Взрывные согласные",
        body: "«П» и «Б» дают удар энергии в области 20-100 Hz<br>Это не тембр голоса, а поток воздуха в мембрану<br>HPF 80-120 Hz автоматизацией только на ударе сохраняет тело голоса<br><br>Постоянный HPF на весь трек обедняет вокал<br>Ручная правка: приглуши участок на 6-12 dB<br>Поп-фильтр на записи решает проблему заранее",
        question: "Как убрать взрывной согласный, не обеднив вокал?",
        options: ["Постоянный HPF на весь трек", "HPF или приглушение только на ударе", "Поднять верхние частоты"],
        correct: 1,
        solution: "Обработка только на ударе<br>Постоянный HPF обедняет тело голоса<br>Поп-фильтр предотвращает проблему"
      },
      {
        title: "Шорохи и посторонние звуки",
        body: "Одежда, стул, кабель, скрип пола — всё это слышно в паузах<br>Вырезай шум в промежутках между фразами<br>Но не оставляй цифровую тишину: она звучит как провал<br><br>Подкладывай room tone — ровный фон комнаты<br>Он склеивает вырезы и делает монтаж незаметным<br>Полная тишина между фразами выдаёт нарезку",
        question: "Что подкладывать вместо вырезанного шума в паузах?",
        options: ["Цифровую тишину", "Room tone — ровный фон комнаты", "Реверберацию"],
        correct: 1,
        solution: "Room tone склеивает вырезы<br>Цифровая тишина звучит как провал<br>Ровный фон делает монтаж незаметным"
      },
      {
        title: "Спектральный ремонт",
        body: "Спектрограмма показывает звук как картинку: время, частота, энергия<br>Кашель, скрип и телефон видны как отдельные пятна<br>Кистью или лассо выделяешь пятно и приглушаешь его<br><br>Attenuate лучше, чем полное удаление<br>Полное удаление оставляет дыру, которую слышно<br>Работай точечно: одно пятно за раз, потом слушай",
        question: "Как правильно убирать пятно в спектрограмме?",
        options: ["Удалить полностью", "Приглушить (attenuate) точечно", "Вырезать весь диапазон частот"],
        correct: 1,
        solution: "Приглушение вместо удаления<br>Полное удаление оставляет слышимую дыру<br>Точечно и с прослушиванием"
      },
      {
        title: "Пределы восстановления",
        body: "Не всё лечится: плотный клиппинг теряет информацию навсегда<br>Шум, замаскированный самим голосом, нельзя убрать без потерь<br>Фазовые проблемы двух микрофонов не решаются ремонтом<br><br>Реверб комнаты можно уменьшить, но не убрать полностью<br>Час попыток спасти дубль дороже получаса перезаписи<br>Признать предел — профессиональное решение",
        question: "Что нельзя восстановить полностью?",
        options: ["Одиночный щелчок", "Плотный клиппинг по всей фразе", "Сетевой гул 50 Hz"],
        correct: 1,
        solution: "Плотный клиппинг утрачен навсегда<br>Шум под сигналом и фаза не лечатся<br>Перезапись часто дешевле ремонта"
      },
      {
        title: "Чек-лист восстановления",
        body: `Перед тональной обработкой проверь<br>${M12_CHK}DC offset убран, волна симметрична<br>${M12_CHK}Гул и гармоники сняты<br>${M12_CHK}Щелчки и треск устранены без артефактов<br>${M12_CHK}Клиппинг оценён: ремонт или перезапись<br>${M12_CHK}Взрывные приглушены точечно<br>${M12_CHK}Паузы заполнены room tone<br><br>Теперь запись готова к EQ и компрессии`,
        question: "Что входит в чек-лист восстановления?",
        options: ["Только шумоподавление", "DC, гул, щелчки, клиппинг, взрывные, room tone", "Только громкость"],
        correct: 1,
        solution: "DC → гул → щелчки → клиппинг → взрывные → паузы<br>Room tone обязателен в вырезах<br>После этого можно обрабатывать тембр"
      },
      {
        title: "Частые ошибки",
        body: "Ошибка №1: агрессивный декликер съел согласные<br>Ошибка №2: попытка спасти плотно клиппованную фразу<br>Ошибка №3: цифровая тишина вместо room tone<br><br>Ошибка №4: ремонт после компрессии<br>Ошибка №5: notch-фильтрами вырезан весь низ<br>Ошибка №6: шумодав включён на максимум и звучит под водой",
        question: "Самая частая ошибка восстановления?",
        options: ["Слишком мало обработки", "Избыточная обработка и артефакты вместо шума", "Слишком тихий room tone"],
        correct: 1,
        solution: "Минимальная глубина обработки<br>Артефакты хуже исходного дефекта<br>Ремонтируй до компрессии, оставляй room tone"
      }
    ]
  },

  en: {
    moduleName: "Module 12",
    moduleTitle: "Restoration",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "What Restoration Is",
        body: "Restoration repairs damage, it does not improve tone<br>Clicks, clipping, hum and thumps are removed before EQ and compression<br>A compressor raises quiet material, and it raises the dirt with it<br><br>Make the recording usable first, beautiful second<br>Repair after processing is almost always worse<br>This is technical hygiene, not a creative stage",
        question: "When should restoration happen?",
        options: ["After compression and EQ", "Before EQ and compression", "At the very end on the master"],
        correct: 1,
        solution: "Repair before tonal processing<br>Compression amplifies clicks and noise<br>Usable first, beautiful second"
      },
      {
        title: "Repair Order",
        body: "DC offset, then hum, clicks, clipping, plosives, noise<br>Offset goes first: it eats headroom and confuses detectors<br>Hum goes before clicks, otherwise the de-clicker reacts to the low end<br><br>Broadband noise is the last stage and a separate module<br>Each step changes the conditions for the next<br>Jumping the order means doing the work twice",
        question: "What should be removed first?",
        options: ["Broadband noise", "DC offset", "Plosives"],
        correct: 1,
        solution: "DC, hum, clicks, clipping, plosives, noise<br>Offset breaks detector behaviour<br>Order saves rework"
      },
      {
        title: "Clicks and Pops",
        body: "A click is a short spike lasting 1-10 ms<br>A de-clicker interpolates the damaged area from its neighbours<br>Too much sensitivity eats consonants and transients<br><br>A single complex click is fixed by hand in the spectrogram<br>Check the result in solo and at low volume<br>An underwater artefact is worse than the original click",
        question: "How does a de-clicker work?",
        options: ["It cuts the section out entirely", "It interpolates the damage from neighbouring samples", "It adds reverb to hide it"],
        correct: 1,
        solution: "Interpolation from neighbours<br>Excess sensitivity eats consonants<br>Fix complex clicks by hand"
      },
      {
        title: "Crackle",
        body: "Crackle is a dense stream of tiny clicks, not a single spike<br>Causes: bad cable, digital dropouts, vinyl, static<br>A single de-clicker will not cope here, you need decrackle<br><br>Start at minimum depth and add only as needed<br>An overly aggressive decrackle smears the top end<br>If crackle covers the whole track, fix the cause before cleaning",
        question: "How does crackle differ from a click?",
        options: ["It does not", "It is a dense stream of tiny clicks", "It is low-frequency hum"],
        correct: 1,
        solution: "Crackle is many tiny clicks<br>Use decrackle, not a single de-clicker<br>Minimum depth, or the top end smears"
      },
      {
        title: "Clipping",
        body: "Clipping means flattened waveform peaks, information is gone<br>A de-clipper rebuilds peaks by interpolation and restores headroom<br>It does not recover lost harmonics, it makes a plausible replacement<br><br>Light clipping on 2-3 peaks repairs well<br>Heavy clipping across a whole phrase means re-recording<br>Always leave level headroom after de-clipping",
        question: "What does a de-clipper actually do?",
        options: ["Fully restores the original sound", "Rebuilds peaks by interpolation", "Just turns it down"],
        correct: 1,
        solution: "Rebuilding peaks, not recovering the original<br>Light clipping repairs, heavy needs re-recording<br>Leave headroom after repair"
      },
      {
        title: "Hum and Buzz",
        body: "Mains hum is 50 Hz in Europe and Russia, 60 Hz in the USA<br>It comes with harmonics: 100, 150, 200 Hz and upward<br>A series of narrow notch filters removes hum without touching the voice<br><br>Buzz from a dimmer is wider and dirtier than clean hum<br>Fix the cause first: grounding, cabling, distance from power supplies<br>Filtering is the last resort, not the first move",
        question: "What is the mains hum frequency in Europe?",
        options: ["60 Hz", "50 Hz and its harmonics", "1 kHz"],
        correct: 1,
        solution: "50 Hz plus harmonics at 100, 150, 200 Hz<br>A series of narrow notches<br>Fix the cause before filtering"
      },
      {
        title: "DC Offset",
        body: "DC offset means the waveform sits away from the zero line<br>It eats level headroom and causes thumps at edit points<br>Remove it with a Remove DC function or a 10-20 Hz filter<br><br>Offset confuses compressor and de-clicker detectors<br>Check visually: the waveform should be symmetrical<br>This is the first repair step, not cosmetics",
        question: "Why is DC offset harmful?",
        options: ["It is not, it is cosmetic", "It eats headroom and causes thumps at edits", "It adds high frequencies"],
        correct: 1,
        solution: "Offset eats headroom<br>Thumps at edits and detector errors<br>Remove first: Remove DC or a 10-20 Hz HPF"
      },
      {
        title: "Plosives",
        body: "P and B send a burst of energy into the 20-100 Hz area<br>It is not vocal tone, it is airflow hitting the diaphragm<br>An HPF at 80-120 Hz automated only on the burst keeps the body of the voice<br><br>A permanent HPF across the track thins the vocal<br>Manual fix: attenuate the spot by 6-12 dB<br>A pop filter at recording prevents the problem entirely",
        question: "How do you remove a plosive without thinning the vocal?",
        options: ["A permanent HPF on the whole track", "HPF or attenuation only on the burst", "Boost the high frequencies"],
        correct: 1,
        solution: "Process only the burst<br>A permanent HPF thins the body<br>A pop filter prevents the problem"
      },
      {
        title: "Rustles and Stray Noises",
        body: "Clothing, chairs, cables and floor creaks are all audible in the gaps<br>Cut the noise in the spaces between phrases<br>But do not leave digital silence, it sounds like a hole<br><br>Lay in room tone, a steady bed of the room<br>It glues the cuts and makes the editing invisible<br>Total silence between phrases gives the collage away",
        question: "What should replace cut noise in the gaps?",
        options: ["Digital silence", "Room tone, a steady room bed", "Reverb"],
        correct: 1,
        solution: "Room tone glues the cuts<br>Digital silence sounds like a hole<br>A steady bed makes editing invisible"
      },
      {
        title: "Spectral Repair",
        body: "A spectrogram shows sound as a picture: time, frequency, energy<br>A cough, a creak or a phone appear as separate shapes<br>Select the shape with a brush or lasso and attenuate it<br><br>Attenuate is better than full removal<br>Full removal leaves an audible hole<br>Work precisely: one shape at a time, then listen",
        question: "How should a shape in the spectrogram be removed?",
        options: ["Delete it completely", "Attenuate it precisely", "Cut the whole frequency range"],
        correct: 1,
        solution: "Attenuate rather than delete<br>Full removal leaves an audible hole<br>Precisely, and listen after each pass"
      },
      {
        title: "Limits of Restoration",
        body: "Not everything can be fixed: heavy clipping loses information permanently<br>Noise masked by the voice itself cannot be removed without loss<br>Phase problems between two microphones are not a repair job<br><br>Room reverb can be reduced but never fully removed<br>An hour of rescuing a take costs more than half an hour of re-recording<br>Recognising a limit is a professional decision",
        question: "What cannot be fully restored?",
        options: ["A single click", "Heavy clipping across a whole phrase", "50 Hz mains hum"],
        correct: 1,
        solution: "Heavy clipping is gone for good<br>Masked noise and phase are not repairable<br>Re-recording is often cheaper than repair"
      },
      {
        title: "Restoration Checklist",
        body: `Before tonal processing, verify<br>${M12_CHK}DC offset removed, waveform symmetrical<br>${M12_CHK}Hum and harmonics removed<br>${M12_CHK}Clicks and crackle gone without artefacts<br>${M12_CHK}Clipping assessed: repair or re-record<br>${M12_CHK}Plosives attenuated precisely<br>${M12_CHK}Gaps filled with room tone<br><br>Now the recording is ready for EQ and compression`,
        question: "What belongs on the restoration checklist?",
        options: ["Only noise reduction", "DC, hum, clicks, clipping, plosives, room tone", "Only loudness"],
        correct: 1,
        solution: "DC, hum, clicks, clipping, plosives, gaps<br>Room tone is mandatory in cuts<br>Only then process tone"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: an aggressive de-clicker ate the consonants<br>Mistake #2: trying to rescue a heavily clipped phrase<br>Mistake #3: digital silence instead of room tone<br><br>Mistake #4: repairing after compression<br>Mistake #5: notching away the entire low end<br>Mistake #6: noise reduction at maximum, sounding underwater",
        question: "What is the most common restoration mistake?",
        options: ["Too little processing", "Over-processing, artefacts instead of noise", "Room tone that is too quiet"],
        correct: 1,
        solution: "Minimum processing depth<br>Artefacts are worse than the original defect<br>Repair before compression, keep room tone"
      }
    ]
  },

  ja: {
    moduleName: "モジュール 12",
    moduleTitle: "レストレーション",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "レストレーションとは",
        body: "レストレーションは損傷の修復であり、音色の改善ではありません<br>クリック、クリッピング、ハム、突発音はEQとコンプの前に除きます<br>コンプレッサーは小さい音を持ち上げ、ゴミも一緒に持ち上げます<br><br>まず使える録音にし、その後に美しくします<br>処理の後の修復はほぼ常に悪い結果になります<br>これは技術的な衛生であり、創作段階ではありません",
        question: "レストレーションはいつ行う？",
        options: ["コンプとEQの後", "EQとコンプの前", "最後のマスターで"],
        correct: 1,
        solution: "音色処理の前に修復します<br>コンプはクリックとノイズを増幅します<br>まず使用可能、その後に美しく"
      },
      {
        title: "修復の順序",
        body: "DCオフセット → ハム → クリック → クリッピング → 破裂音 → ノイズ<br>オフセットを最初に：余裕を食い、検出器を狂わせます<br>ハムをクリックの前に除きます。さもないとデクリッカーが低域に反応します<br><br>広帯域ノイズは最後の段階で、別モジュールです<br>各段階が次の条件を変えます<br>順序を飛ばすと二度手間になります",
        question: "最初に除くものは？",
        options: ["広帯域ノイズ", "DCオフセット", "破裂音"],
        correct: 1,
        solution: "DC → ハム → クリック → クリッピング → 破裂音 → ノイズ<br>オフセットは検出器を狂わせます<br>順序は手戻りを減らします"
      },
      {
        title: "クリックとポップ",
        body: "クリックは1-10 msの短い突出です<br>デクリッカーは損傷部を隣接サンプルから補間します<br>感度が高すぎると子音とトランジェントを食います<br><br>単独の複雑なクリックはスペクトログラムで手作業します<br>結果はソロと小さい音量で確認してください<br>水中のようなアーティファクトは元のクリックより悪いです",
        question: "デクリッカーの仕組みは？",
        options: ["区間を丸ごと切り取る", "隣接サンプルから損傷を補間する", "リバーブを足して隠す"],
        correct: 1,
        solution: "隣接からの補間です<br>感度過剰は子音を食います<br>複雑なクリックは手作業で"
      },
      {
        title: "クラックル",
        body: "クラックルは単発ではなく、微細なクリックの密集した流れです<br>原因：不良ケーブル、デジタルドロップアウト、レコード、静電<br>単発用デクリッカーでは対応できず、デクラックルが必要です<br><br>最小の深さから始め、必要な分だけ足してください<br>過度に強いデクラックルは高域をぼかします<br>トラック全体ならまず原因を直し、その後に清掃します",
        question: "クラックルとクリックの違いは？",
        options: ["違いはない", "微細なクリックの密集した流れ", "低域のハムである"],
        correct: 1,
        solution: "クラックルは多数の微細クリック<br>単発用ではなくデクラックルを使います<br>最小の深さ、さもないと高域がぼけます"
      },
      {
        title: "クリッピング",
        body: "クリッピングは波形の頂点が切れた状態で、情報は失われています<br>デクリッパーは補間で頂点を再構築し、余裕を戻します<br>失われた倍音を復元するのではなく、もっともらしい代替を作ります<br><br>2-3ピークの軽いクリッピングはよく直ります<br>フレーズ全体の激しいクリッピングは録り直しです<br>デクリップ後は必ずレベルの余裕を残してください",
        question: "デクリッパーが実際にするのは？",
        options: ["元の音を完全に復元する", "補間で頂点を再構築する", "単に小さくする"],
        correct: 1,
        solution: "頂点の再構築であり元の復元ではありません<br>軽度は修復、激しいものは録り直し<br>修復後は余裕を残します"
      },
      {
        title: "ハムとバズ",
        body: "電源ハムは欧州とロシアで50 Hz、米国で60 Hzです<br>倍音が付いてきます：100、150、200 Hzと上へ<br>狭いノッチフィルターの連続で声を触らずにハムを除けます<br><br>調光器のバズは純粋なハムより広く汚いです<br>まず原因を直します：アース、ケーブル、電源からの距離<br>フィルターは最後の手段であり、最初ではありません",
        question: "欧州の電源ハムの周波数は？",
        options: ["60 Hz", "50 Hzとその倍音", "1 kHz"],
        correct: 1,
        solution: "50 Hzと100、150、200 Hzの倍音<br>狭いノッチの連続で除きます<br>フィルターの前に原因を直します"
      },
      {
        title: "DCオフセット",
        body: "DCオフセットは波形がゼロ線からずれた状態です<br>レベルの余裕を食い、編集点で突発音を生みます<br>Remove DC機能か10-20 Hzのフィルターで除きます<br><br>オフセットはコンプとデクリッカーの検出器を狂わせます<br>目視で確認してください：波形は対称であるべきです<br>これは装飾ではなく修復の第一段階です",
        question: "DCオフセットの害は？",
        options: ["害はなく装飾的な問題", "余裕を食い編集点で突発音を出す", "高域を足す"],
        correct: 1,
        solution: "オフセットは余裕を食います<br>編集点の突発音と検出器の誤動作<br>最初に除去：Remove DCか10-20 Hz"
      },
      {
        title: "破裂音",
        body: "パ行とバ行は20-100 Hz帯にエネルギーの突発を送ります<br>これは声の音色ではなく、膜に当たる気流です<br>突発時だけ自動化した80-120 HzのHPFが声の芯を保ちます<br><br>トラック全体の常時HPFはボーカルを痩せさせます<br>手作業なら該当箇所を6-12 dB下げます<br>録音時のポップフィルターが問題を未然に防ぎます",
        question: "声を痩せさせず破裂音を除く方法は？",
        options: ["トラック全体に常時HPF", "突発時だけのHPFか減衰", "高域を持ち上げる"],
        correct: 1,
        solution: "突発部分だけを処理します<br>常時HPFは芯を痩せさせます<br>ポップフィルターが未然に防ぎます"
      },
      {
        title: "衣擦れと混入音",
        body: "衣類、椅子、ケーブル、床のきしみは隙間で聞こえます<br>フレーズ間の隙間のノイズを切り取ってください<br>ただしデジタル無音を残してはいけません。穴のように聞こえます<br><br>ルームトーン、部屋の均一な下地を敷きます<br>それが切り取りを繋ぎ、編集を見えなくします<br>フレーズ間の完全な無音は切り貼りを露出させます",
        question: "切り取ったノイズの代わりに何を敷く？",
        options: ["デジタル無音", "ルームトーン、部屋の均一な下地", "リバーブ"],
        correct: 1,
        solution: "ルームトーンが切り取りを繋ぎます<br>デジタル無音は穴のように聞こえます<br>均一な下地が編集を隠します"
      },
      {
        title: "スペクトル修復",
        body: "スペクトログラムは音を絵として見せます：時間、周波数、エネルギー<br>咳、きしみ、電話は独立した形として現れます<br>ブラシか投げ縄で形を選び、減衰させます<br><br>完全削除より減衰の方が良いです<br>完全削除は聞こえる穴を残します<br>精密に作業します：一度に一つ、その後に聞きます",
        question: "スペクトログラムの形の除き方は？",
        options: ["完全に削除する", "精密に減衰させる", "周波数帯を丸ごと切る"],
        correct: 1,
        solution: "削除ではなく減衰<br>完全削除は聞こえる穴を残します<br>精密に、毎回聞いた後に"
      },
      {
        title: "修復の限界",
        body: "すべては直せません：激しいクリッピングは情報を永久に失います<br>声自体に掩蔽されたノイズは損失なしには除けません<br>2本のマイクの位相問題は修復の仕事ではありません<br><br>部屋の残響は減らせますが完全には除けません<br>1テイクを救う1時間は、録り直し30分より高くつきます<br>限界を認めるのは専門的な判断です",
        question: "完全に復元できないものは？",
        options: ["単独のクリック", "フレーズ全体の激しいクリッピング", "50 Hzの電源ハム"],
        correct: 1,
        solution: "激しいクリッピングは永久に失われます<br>掩蔽ノイズと位相は修復できません<br>録り直しは修復より安いことが多いです"
      },
      {
        title: "レストレーションのチェックリスト",
        body: `音色処理の前に確認<br>${M12_CHK}DCオフセット除去、波形は対称<br>${M12_CHK}ハムと倍音を除去<br>${M12_CHK}クリックとクラックルをアーティファクトなしで除去<br>${M12_CHK}クリッピング評価：修復か録り直しか<br>${M12_CHK}破裂音を精密に減衰<br>${M12_CHK}隙間をルームトーンで埋めた<br><br>これでEQとコンプの準備が整います`,
        question: "レストレーションのチェックリストに含まれるのは？",
        options: ["ノイズ除去だけ", "DC、ハム、クリック、クリッピング、破裂音、ルームトーン", "音量だけ"],
        correct: 1,
        solution: "DC → ハム → クリック → クリッピング → 破裂音 → 隙間<br>切り取りにはルームトーンが必須<br>その後に音色を処理します"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：強いデクリッカーが子音を食った<br>間違い#2：激しくクリップしたフレーズを救おうとする<br>間違い#3：ルームトーンの代わりにデジタル無音<br><br>間違い#4：コンプの後に修復する<br>間違い#5：ノッチで低域を全部切り取った<br>間違い#6：ノイズ除去を最大にして水中のように聞こえる",
        question: "レストレーションで最も多い間違いは？",
        options: ["処理が少なすぎる", "過剰処理でノイズの代わりにアーティファクト", "ルームトーンが静かすぎる"],
        correct: 1,
        solution: "処理の深さは最小に<br>アーティファクトは元の欠陥より悪いです<br>コンプ前に修復し、ルームトーンを残します"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ
// ============================================

function getModule12Meta(lang) {
  return MODULE12_DATA[lang] || MODULE12_DATA.ru;
}

function getModule12Cards(lang) {
  const data = MODULE12_DATA[lang] || MODULE12_DATA.ru;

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
      visual: M12_VISUALS[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}
