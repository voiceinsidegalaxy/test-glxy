// ============================================
// МОДУЛЬ 04: ПЛАНИРОВАНИЕ МИКСА
// Файл: modules/module04/data.js
// ============================================

const MODULE04_DATA = {
  ru: {
    moduleName: "Модуль 04",
    moduleTitle: "Планирование микса",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Зачем нужен план микса",
        body: "План микса — это дорожная карта от сырых дорожек до готового трека<br>Без плана ты будешь метаться между задачами и терять время<br>План помогает расставить приоритеты и не забыть важные этапы<br><br>Хороший план экономит 30-50% времени сведения<br>Он снижает тревожность: ты всегда знаешь, что делать дальше<br>Профессионалы никогда не начинают микс без плана",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">План</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Микс</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Результат</div></div></div>`,
        question: "Зачем составлять план перед миксом?",
        options: ["Это формальность", "Чтобы экономить время и расставлять приоритеты", "Требование лейбла"],
        correct: 1,
        solution: "План экономит 30-50% времени сведения<br>Он снижает тревожность и помогает фокусироваться<br>Профессионалы всегда планируют перед работой"
      },
      {
        title: "Анализ исходников",
        body: "Перед планированием изучи все дорожки проекта<br>Посчитай количество треков: вокал, инструменты, FX<br>Оцени качество записей: есть ли шум, клиппинг, артефакты<br><br>Определи, какие треки требуют восстановления<br>Найди проблемные места: фазовые конфликты, резонансы<br>Это займёт 15-20 минут, но спасёт часы работы",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Вокал<br>8 треков</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Инструменты<br>12 треков</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>4 трека</div></div></div>`,
        question: "Что нужно сделать перед планированием?",
        options: ["Сразу начать с EQ", "Изучить все дорожки и оценить их качество", "Позвать артиста"],
        correct: 1,
        solution: "Посчитай треки, оцени качество записей<br>Найди проблемные места: шум, клиппинг, фаза<br>Это займёт 15-20 минут, но спасёт часы работы"
      },
      {
        title: "Приоритеты в миксе",
        body: "Не все элементы одинаково важны<br>Определи главные элементы: обычно вокал + бас + бочка<br>Второстепенные: гитары, клавиши, перкуссия<br>Фоновые: атмосферы, эффекты, эмбиент<br><br>Главные элементы получают больше времени и внимания<br>Второстепенные поддерживают главные, не конкурируют<br>Фоновые заполняют пространство, не мешают",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Главное</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Второстепенное</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Фон</div></div></div>`,
        question: "Какие элементы обычно главные в миксе?",
        options: ["Гитары и клавиши", "Вокал, бас, бочка", "Эффекты и атмосферы"],
        correct: 1,
        solution: "Главные: вокал + бас + бочка<br>Второстепенные: гитары, клавиши, перкуссия<br>Фоновые: атмосферы, эффекты, эмбиент"
      },
      {
        title: "Референс-план",
        body: "Используй референс (модуль 03) для создания плана<br>Запиши конкретные цели: «вокал как у X», «бас плотнее», «шире стерео»<br>Без конкретных целей план превращается в абстракцию<br><br>Сравни свой микс с референсом по пунктам:<br>— Баланс частот<br>— Ширина стерео<br>— Плотность и динамика<br>— Чёткость вокала",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "Как использовать референс в планировании?",
        options: ["Скопировать настройки", "Записать конкретные цели по элементам", "Игнорировать"],
        correct: 1,
        solution: "Запиши конкретные цели: «вокал как у X», «бас плотнее»<br>Сравни по пунктам: баланс, ширина, плотность, чёткость<br>Без целей план превращается в абстракцию"
      },
      {
        title: "Порядок обработки",
        body: "Правильный порядок экономит время и улучшает результат<br>1. Восстановление (шумоподавление, де-клиппинг)<br>2. Компинг и редактирование<br>3. Тюнинг вокала<br>4. Баланс уровней (faders)<br>5. Панорамирование<br>6. EQ и компрессия<br>7. Пространственные эффекты<br><br>Не начинай с EQ — сначала баланс, потом обработка",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">1.Restore</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">2.Edit</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">3.Tune</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">4.Balance</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">5.Pan</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF9500;border-radius:8px;"></div><div class="dyn-bar-label">6.EQ</div></div></div>`,
        question: "С чего начинать обработку?",
        options: ["С EQ и компрессии", "С восстановления и редактирования", "С реверберации"],
        correct: 1,
        solution: "Порядок: восстановление → редактирование → тюнинг → баланс → панорама → EQ/компрессия → эффекты<br>Не начинай с EQ — сначала баланс<br>Правильный порядок экономит время"
      },
      {
        title: "Баланс уровней (Faders First)",
        body: "Первый и самый важный шаг — баланс громкости<br>Сдвинь все фейдеры в ноль, затем выстраивай баланс<br>Начни с главного элемента (вокал), добавляй остальные<br><br>80% хорошего микса — это правильный баланс<br>Не используй EQ и компрессию, пока баланс не готов<br>Если баланс плохой — никакая обработка не спасёт",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:85%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">Вокал</span><span class="mid">Бас</span><span>Бочка</span></div></div>`,
        question: "Что важнее всего в начале микса?",
        options: ["EQ и компрессия", "Баланс уровней фейдерами", "Реверберация"],
        correct: 1,
        solution: "80% хорошего микса — правильный баланс<br>Начни с главного элемента, добавляй остальные<br>Не трогай EQ, пока баланс не готов"
      },
      {
        title: "План панорамирования",
        body: "Панорама создаёт ширину и пространство в миксе<br>Центр: вокал, бас, бочка, малый барабан<br>Лево/право: гитары, клавиши, бэк-вокал<br>Края: эффекты, атмосферы, перкуссия<br><br>Не размещай важные элементы по краям<br>Симметричное панорамирование даёт стабильность<br>Асимметричное — движение и интерес",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L<br>Гитары</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">C<br>Вокал</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R<br>Гитары</div></div></div>`,
        question: "Что обычно размещают по центру?",
        options: ["Гитары и клавиши", "Вокал, бас, бочка", "Эффекты и атмосферы"],
        correct: 1,
        solution: "Центр: вокал, бас, бочка, малый барабан<br>Лево/право: гитары, клавиши, бэк-вокал<br>Края: эффекты, атмосферы, перкуссия"
      },
      {
        title: "План по частотам",
        body: "Каждый элемент должен иметь своё место в спектре<br>Низ (20-250 Hz): бас, бочка<br>Середина (250 Hz - 4 kHz): вокал, гитары, клавиши<br>Верх (4-20 kHz): тарелки, воздух, детали<br><br>Если два элемента конкурируют в одной полосе — решай<br>Либо панорамируй их, либо режь частоты<br>Либо меняй аранжировку",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">Низ</div><div class="spectrum-label mix">Середина</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "Где живёт вокал в спектре?",
        options: ["20-250 Hz (низ)", "250 Hz - 4 kHz (середина)", "4-20 kHz (верх)"],
        correct: 1,
        solution: "Низ (20-250 Hz): бас, бочка<br>Середина (250 Hz - 4 kHz): вокал, гитары<br>Верх (4-20 kHz): тарелки, воздух"
      },
      {
        title: "План по динамике",
        body: "Реши, какие элементы требуют компрессии<br>Вокал: почти всегда нужен компрессор<br>Бас: обычно компрессия + сатурация<br>Бочка: компрессия для атаки<br>Гитары: часто параллельная компрессия<br><br>Не компрессируй всё подряд<br>Сначала послушай — может, элемент уже хорош<br>Компрессия — инструмент, а не обязательство",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Вокал<br>Компрессия</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Бас<br>Комп+Сат</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Бочка<br>Атака</div></div></div>`,
        question: "Какой элемент почти всегда требует компрессии?",
        options: ["Тарелки", "Вокал", "Атмосферы"],
        correct: 1,
        solution: "Вокал: почти всегда компрессия<br>Бас: компрессия + сатурация<br>Не компрессируй всё подряд — сначала послушай"
      },
      {
        title: "План по пространству",
        body: "Реверберация и дилей создают глубину и объём<br>Реши заранее, какие элементы получат пространство<br>Вокал: обычно короткий реверб + дилей<br>Барабаны: room reverb для живости<br>Гитары: часто hall или plate reverb<br><br>Не добавляй реверб на всё — микс станет мутным<br>Используй send/return для контроля<br>Планируй пространство до начала обработки",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Вокал<br>Short Rev</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Барабаны<br>Room</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Гитары<br>Hall</div></div></div>`,
        question: "Какой реверб обычно используют для вокала?",
        options: ["Hall (длинный)", "Short (короткий)", "Без реверба"],
        correct: 1,
        solution: "Вокал: короткий реверб + дилей<br>Барабаны: room reverb<br>Гитары: hall или plate<br>Не добавляй реверб на всё"
      },
      {
        title: "Чек-лист планирования",
        body: `Перед началом микса пройдись по чек-листу<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Исходники изучены и оценены<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Приоритеты расставлены<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Референс-план составлен<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Порядок обработки определён<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Планы по балансу, панораме, частотам, динамике, пространству готовы<br><br>Это занимает 30 минут, экономит часы`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Анализ</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Приоритеты</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>План</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Готов</div></div></div>`,
        question: "Что нужно сделать перед миксом?",
        options: ["Сразу начать с EQ", "Пройтись по чек-листу планирования", "Позвать инженера"],
        correct: 1,
        solution: "Изучи исходники, расставь приоритеты<br>Составь референс-план, определи порядок<br>Подготовь планы по всем аспектам микса"
      },
      {
        title: "Частые ошибки планирования",
        body: "Ошибка №1: нет плана — работа хаотична<br>Ошибка №2: слишком детальный план — теряется гибкость<br>Ошибка №3: игнорирование референса — субъективные решения<br><br>Ошибка №4: начало с EQ до баланса — wasted time<br>Ошибка №5: компрессия всего подряд — убивает динамику<br>Ошибка №6: реверб на всё — мутный микс",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Нет<br>плана</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Слишком<br>детально</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Игнор<br>референса</div></div></div>`,
        question: "Какая самая частая ошибка планирования?",
        options: ["Слишком детальный план", "Отсутствие плана", "Использование референса"],
        correct: 1,
        solution: "Нет плана = хаотичная работа<br>Слишком детальный = потеря гибкости<br>Игнор референса = субъективные решения"
      },
      {
        title: "Гибкость плана",
        body: "План — это ориентир, а не догма<br>В процессе микса ты будешь находить новые решения<br>Иногда план нужно менять — это нормально<br><br>Если элемент звучит хорошо без обработки — не трогай<br>Если баланс работает без EQ — не добавляй<br>План помогает начать, но не ограничивает творчество",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">План</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Гибкость</div></div></div>`,
        question: "Что делать, если план не работает?",
        options: ["Следовать плану любой ценой", "Адаптировать план под результат", "Бросить микс"],
        correct: 1,
        solution: "План — ориентир, а не догма<br>Если элемент звучит хорошо — не трогай<br>План помогает начать, но не ограничивает"
      }
    ]
  },
  en: {
    moduleName: "Module 04",
    moduleTitle: "Mix Planning",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "Why You Need a Mix Plan",
        body: "A mix plan is a roadmap from raw tracks to finished song<br>Without a plan, you'll jump between tasks and waste time<br>A plan helps set priorities and not miss important stages<br><br>A good plan saves 30-50% of mixing time<br>It reduces anxiety: you always know what to do next<br>Professionals never start a mix without a plan",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Plan</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Mix</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Result</div></div></div>`,
        question: "Why create a plan before mixing?",
        options: ["It's a formality", "To save time and set priorities", "Label requirement"],
        correct: 1,
        solution: "A plan saves 30-50% of mixing time<br>It reduces anxiety and helps you focus<br>Professionals always plan before working"
      },
      {
        title: "Source Material Analysis",
        body: "Before planning, study all project tracks<br>Count the tracks: vocals, instruments, FX<br>Assess recording quality: is there noise, clipping, artifacts?<br><br>Identify which tracks need restoration<br>Find problem areas: phase conflicts, resonances<br>This takes 15-20 minutes but saves hours of work",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Vocals<br>8 tracks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Instruments<br>12 tracks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>4 tracks</div></div></div>`,
        question: "What to do before planning?",
        options: ["Start with EQ immediately", "Study all tracks and assess quality", "Call the artist"],
        correct: 1,
        solution: "Count tracks, assess recording quality<br>Find problem areas: noise, clipping, phase<br>This takes 15-20 minutes but saves hours"
      },
      {
        title: "Mix Priorities",
        body: "Not all elements are equally important<br>Identify key elements: usually vocal + bass + kick<br>Secondary: guitars, keys, percussion<br>Background: atmospheres, effects, ambient<br><br>Key elements get more time and attention<br>Secondary support the key, don't compete<br>Background fills space, doesn't interfere",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Key</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Secondary</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Background</div></div></div>`,
        question: "Which elements are usually key in a mix?",
        options: ["Guitars and keys", "Vocal, bass, kick", "Effects and atmospheres"],
        correct: 1,
        solution: "Key: vocal + bass + kick<br>Secondary: guitars, keys, percussion<br>Background: atmospheres, effects, ambient"
      },
      {
        title: "Reference Plan",
        body: "Use your reference (Module 03) to create a plan<br>Write specific goals: \"vocal like X\", \"bass tighter\", \"wider stereo\"<br>Without specific goals, the plan becomes abstract<br><br>Compare your mix to the reference by points:<br>— Frequency balance<br>— Stereo width<br>— Density and dynamics<br>— Vocal clarity",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "How to use reference in planning?",
        options: ["Copy settings", "Write specific goals for elements", "Ignore it"],
        correct: 1,
        solution: "Write specific goals: \"vocal like X\", \"bass tighter\"<br>Compare by points: balance, width, density, clarity<br>Without goals, the plan becomes abstract"
      },
      {
        title: "Processing Order",
        body: "Correct order saves time and improves results<br>1. Restoration (noise reduction, de-clipping)<br>2. Comping and editing<br>3. Vocal tuning<br>4. Level balance (faders)<br>5. Panning<br>6. EQ and compression<br>7. Spatial effects<br><br>Don't start with EQ — balance first, then processing",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">1.Restore</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">2.Edit</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">3.Tune</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">4.Balance</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">5.Pan</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF9500;border-radius:8px;"></div><div class="dyn-bar-label">6.EQ</div></div></div>`,
        question: "Where to start processing?",
        options: ["With EQ and compression", "With restoration and editing", "With reverb"],
        correct: 1,
        solution: "Order: restoration → editing → tuning → balance → panning → EQ/compression → effects<br>Don't start with EQ — balance first<br>Correct order saves time"
      },
      {
        title: "Level Balance (Faders First)",
        body: "The first and most important step is volume balance<br>Set all faders to zero, then build the balance<br>Start with the key element (vocal), add others<br><br>80% of a good mix is correct balance<br>Don't use EQ and compression until balance is ready<br>If balance is bad — no processing will save it",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:85%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">Vocal</span><span class="mid">Bass</span><span>Kick</span></div></div>`,
        question: "What's most important at the start of mixing?",
        options: ["EQ and compression", "Level balance with faders", "Reverb"],
        correct: 1,
        solution: "80% of a good mix is correct balance<br>Start with key element, add others<br>Don't touch EQ until balance is ready"
      },
      {
        title: "Panning Plan",
        body: "Panning creates width and space in the mix<br>Center: vocal, bass, kick, snare<br>Left/Right: guitars, keys, backing vocals<br>Edges: effects, atmospheres, percussion<br><br>Don't place key elements at the edges<br>Symmetric panning gives stability<br>Asymmetric gives movement and interest",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L<br>Guitars</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">C<br>Vocal</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R<br>Guitars</div></div></div>`,
        question: "What usually goes in the center?",
        options: ["Guitars and keys", "Vocal, bass, kick", "Effects and atmospheres"],
        correct: 1,
        solution: "Center: vocal, bass, kick, snare<br>Left/Right: guitars, keys, backing vocals<br>Edges: effects, atmospheres, percussion"
      },
      {
        title: "Frequency Plan",
        body: "Each element should have its place in the spectrum<br>Low (20-250 Hz): bass, kick<br>Mid (250 Hz - 4 kHz): vocal, guitars, keys<br>High (4-20 kHz): cymbals, air, details<br><br>If two elements compete in the same band — decide<br>Either pan them, or cut frequencies<br>Or change the arrangement",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">Low</div><div class="spectrum-label mix">Mid</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "Where does vocal live in the spectrum?",
        options: ["20-250 Hz (low)", "250 Hz - 4 kHz (mid)", "4-20 kHz (high)"],
        correct: 1,
        solution: "Low (20-250 Hz): bass, kick<br>Mid (250 Hz - 4 kHz): vocal, guitars<br>High (4-20 kHz): cymbals, air"
      },
      {
        title: "Dynamics Plan",
        body: "Decide which elements need compression<br>Vocal: almost always needs compression<br>Bass: usually compression + saturation<br>Kick: compression for attack<br>Guitars: often parallel compression<br><br>Don't compress everything<br>First listen — maybe the element is already good<br>Compression is a tool, not an obligation",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Vocal<br>Comp</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Bass<br>Comp+Sat</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Kick<br>Attack</div></div></div>`,
        question: "Which element almost always needs compression?",
        options: ["Cymbals", "Vocal", "Atmospheres"],
        correct: 1,
        solution: "Vocal: almost always compression<br>Bass: compression + saturation<br>Don't compress everything — listen first"
      },
      {
        title: "Space Plan",
        body: "Reverb and delay create depth and volume<br>Decide in advance which elements get space<br>Vocal: usually short reverb + delay<br>Drums: room reverb for liveliness<br>Guitars: often hall or plate reverb<br><br>Don't add reverb to everything — mix becomes muddy<br>Use send/return for control<br>Plan space before starting processing",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Vocal<br>Short Rev</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Drums<br>Room</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Guitars<br>Hall</div></div></div>`,
        question: "What reverb is usually used for vocal?",
        options: ["Hall (long)", "Short", "No reverb"],
        correct: 1,
        solution: "Vocal: short reverb + delay<br>Drums: room reverb<br>Guitars: hall or plate<br>Don't add reverb to everything"
      },
      {
        title: "Planning Checklist",
        body: `Before mixing, go through the checklist<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Source material studied and assessed<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Priorities set<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Reference plan created<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Processing order determined<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Plans for balance, panning, frequencies, dynamics, space ready<br><br>This takes 30 minutes, saves hours`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Analyze</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Priorities</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Plan</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Ready</div></div></div>`,
        question: "What to do before mixing?",
        options: ["Start with EQ immediately", "Go through planning checklist", "Call the engineer"],
        correct: 1,
        solution: "Study sources, set priorities<br>Create reference plan, determine order<br>Prepare plans for all mix aspects"
      },
      {
        title: "Common Planning Mistakes",
        body: "Mistake #1: no plan — work is chaotic<br>Mistake #2: too detailed plan — flexibility lost<br>Mistake #3: ignoring reference — subjective decisions<br><br>Mistake #4: starting with EQ before balance — wasted time<br>Mistake #5: compressing everything — kills dynamics<br>Mistake #6: reverb on everything — muddy mix",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No<br>plan</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too<br>detailed</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Ignore<br>reference</div></div></div>`,
        question: "What's the most common planning mistake?",
        options: ["Too detailed plan", "No plan", "Using reference"],
        correct: 1,
        solution: "No plan = chaotic work<br>Too detailed = lost flexibility<br>Ignoring reference = subjective decisions"
      },
      {
        title: "Plan Flexibility",
        body: "A plan is a guide, not a dogma<br>During mixing, you'll find new solutions<br>Sometimes the plan needs changing — that's normal<br><br>If an element sounds good without processing — don't touch it<br>If balance works without EQ — don't add it<br>A plan helps you start, but doesn't limit creativity",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Plan</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Flexibility</div></div></div>`,
        question: "What to do if the plan doesn't work?",
        options: ["Follow the plan at any cost", "Adapt the plan to the result", "Quit the mix"],
        correct: 1,
        solution: "A plan is a guide, not a dogma<br>If an element sounds good — don't touch it<br>A plan helps start, but doesn't limit"
      }
    ]
  },
  es: {
    moduleName: "Módulo 04",
    moduleTitle: "Planificación del mix",
    completeTitle: "Módulo completado",
    completeText: "¡Buen trabajo! Vuelve al mapa del curso.",
    backText: "Volver al mapa del curso",
    nextBtn: "Siguiente",
    solutionLabel: "Solución",
    cards: [
      {
        title: "¿Por qué necesitas un plan de mix?",
        body: "Un plan de mix es una hoja de ruta desde pistas crudas hasta canción terminada<br>Sin plan, saltarás entre tareas y perderás tiempo<br>Un plan ayuda a establecer prioridades y no perder etapas importantes<br><br>Un buen plan ahorra 30-50% del tiempo de mezcla<br>Reduce la ansiedad: siempre sabes qué hacer después<br>Los profesionales nunca empiezan un mix sin plan",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Plan</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Mix</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Resultado</div></div></div>`,
        question: "¿Por qué crear un plan antes de mezclar?",
        options: ["Es una formalidad", "Para ahorrar tiempo y establecer prioridades", "Requisito del sello"],
        correct: 1,
        solution: "Un plan ahorra 30-50% del tiempo de mezcla<br>Reduce la ansiedad y ayuda a enfocarse<br>Los profesionales siempre planifican antes de trabajar"
      },
      {
        title: "Análisis del material fuente",
        body: "Antes de planificar, estudia todas las pistas del proyecto<br>Cuenta las pistas: voces, instrumentos, FX<br>Evalúa la calidad de grabación: ¿hay ruido, clipping, artefactos?<br><br>Identifica qué pistas necesitan restauración<br>Encuentra áreas problemáticas: conflictos de fase, resonancias<br>Esto toma 15-20 minutos pero ahorra horas de trabajo",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Voces<br>8 pistas</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Instrumentos<br>12 pistas</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>4 pistas</div></div></div>`,
        question: "¿Qué hacer antes de planificar?",
        options: ["Empezar con EQ inmediatamente", "Estudiar todas las pistas y evaluar calidad", "Llamar al artista"],
        correct: 1,
        solution: "Cuenta pistas, evalúa calidad de grabación<br>Encuentra áreas problemáticas: ruido, clipping, fase<br>Esto toma 15-20 minutos pero ahorra horas"
      },
      {
        title: "Prioridades del mix",
        body: "No todos los elementos son igualmente importantes<br>Identifica elementos clave: usualmente voz + bajo + bombo<br>Secundarios: guitarras, teclados, percusión<br>Fondo: atmósferas, efectos, ambiente<br><br>Elementos clave reciben más tiempo y atención<br>Secundarios apoyan a los clave, no compiten<br>Fondo llena espacio, no interfiere",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Clave</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Secundario</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Fondo</div></div></div>`,
        question: "¿Qué elementos suelen ser clave en un mix?",
        options: ["Guitarras y teclados", "Voz, bajo, bombo", "Efectos y atmósferas"],
        correct: 1,
        solution: "Clave: voz + bajo + bombo<br>Secundarios: guitarras, teclados, percusión<br>Fondo: atmósferas, efectos, ambiente"
      },
      {
        title: "Plan de referencia",
        body: "Usa tu referencia (Módulo 03) para crear un plan<br>Escribe objetivos específicos: \"voz como X\", \"bajo más apretado\", \"estéreo más ancho\"<br>Sin objetivos específicos, el plan se vuelve abstracto<br><br>Compara tu mix con la referencia por puntos:<br>— Balance de frecuencias<br>— Amplitud estéreo<br>— Densidad y dinámica<br>— Claridad vocal",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "¿Cómo usar la referencia en la planificación?",
        options: ["Copiar ajustes", "Escribir objetivos específicos para elementos", "Ignorarla"],
        correct: 1,
        solution: "Escribe objetivos específicos: \"voz como X\", \"bajo más apretado\"<br>Compara por puntos: balance, amplitud, densidad, claridad<br>Sin objetivos, el plan se vuelve abstracto"
      },
      {
        title: "Orden de procesamiento",
        body: "El orden correcto ahorra tiempo y mejora resultados<br>1. Restauración (reducción de ruido, de-clipping)<br>2. Comping y edición<br>3. Afinación vocal<br>4. Balance de niveles (faders)<br>5. Panorámica<br>6. EQ y compresión<br>7. Efectos espaciales<br><br>No empieces con EQ — primero balance, luego procesamiento",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">1.Restaurar</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">2.Editar</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">3.Afinar</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">4.Balance</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">5.Pan</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF9500;border-radius:8px;"></div><div class="dyn-bar-label">6.EQ</div></div></div>`,
        question: "¿Dónde empezar el procesamiento?",
        options: ["Con EQ y compresión", "Con restauración y edición", "Con reverb"],
        correct: 1,
        solution: "Orden: restauración → edición → afinación → balance → panorámica → EQ/compresión → efectos<br>No empieces con EQ — primero balance<br>El orden correcto ahorra tiempo"
      },
      {
        title: "Balance de niveles (Faders First)",
        body: "El primer y más importante paso es el balance de volumen<br>Pon todos los faders en cero, luego construye el balance<br>Empieza con el elemento clave (voz), añade los demás<br><br>80% de un buen mix es balance correcto<br>No uses EQ y compresión hasta que el balance esté listo<br>Si el balance es malo — ningún procesamiento lo salvará",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:85%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">Voz</span><span class="mid">Bajo</span><span>Bombo</span></div></div>`,
        question: "¿Qué es más importante al empezar a mezclar?",
        options: ["EQ y compresión", "Balance de niveles con faders", "Reverb"],
        correct: 1,
        solution: "80% de un buen mix es balance correcto<br>Empieza con elemento clave, añade los demás<br>No toques EQ hasta que el balance esté listo"
      },
      {
        title: "Plan de panorámica",
        body: "La panorámica crea amplitud y espacio en el mix<br>Centro: voz, bajo, bombo, caja<br>Izquierda/Derecha: guitarras, teclados, coros<br>Bordes: efectos, atmósferas, percusión<br><br>No coloques elementos clave en los bordes<br>Panorámica simétrica da estabilidad<br>Asimétrica da movimiento e interés",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L<br>Guitarras</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">C<br>Voz</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R<br>Guitarras</div></div></div>`,
        question: "¿Qué suele ir en el centro?",
        options: ["Guitarras y teclados", "Voz, bajo, bombo", "Efectos y atmósferas"],
        correct: 1,
        solution: "Centro: voz, bajo, bombo, caja<br>Izquierda/Derecha: guitarras, teclados, coros<br>Bordes: efectos, atmósferas, percusión"
      },
      {
        title: "Plan de frecuencias",
        body: "Cada elemento debe tener su lugar en el espectro<br>Graves (20-250 Hz): bajo, bombo<br>Medios (250 Hz - 4 kHz): voz, guitarras, teclados<br>Agudos (4-20 kHz): platillos, aire, detalles<br><br>Si dos elementos compiten en la misma banda — decide<br>O panoramízalos, o corta frecuencias<br>O cambia el arreglo",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">Graves</div><div class="spectrum-label mix">Medios</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "¿Dónde vive la voz en el espectro?",
        options: ["20-250 Hz (graves)", "250 Hz - 4 kHz (medios)", "4-20 kHz (agudos)"],
        correct: 1,
        solution: "Graves (20-250 Hz): bajo, bombo<br>Medios (250 Hz - 4 kHz): voz, guitarras<br>Agudos (4-20 kHz): platillos, aire"
      },
      {
        title: "Plan de dinámica",
        body: "Decide qué elementos necesitan compresión<br>Voz: casi siempre necesita compresión<br>Bajo: usualmente compresión + saturación<br>Bombo: compresión para ataque<br>Guitarras: a menudo compresión paralela<br><br>No comprimas todo<br>Primero escucha — quizás el elemento ya está bien<br>La compresión es una herramienta, no una obligación",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Voz<br>Comp</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Bajo<br>Comp+Sat</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Bombo<br>Ataque</div></div></div>`,
        question: "¿Qué elemento casi siempre necesita compresión?",
        options: ["Platillos", "Voz", "Atmósferas"],
        correct: 1,
        solution: "Voz: casi siempre compresión<br>Bajo: compresión + saturación<br>No comprimas todo — escucha primero"
      },
      {
        title: "Plan de espacio",
        body: "Reverb y delay crean profundidad y volumen<br>Decide de antemano qué elementos reciben espacio<br>Voz: usualmente reverb corto + delay<br>Batería: room reverb para vivacidad<br>Guitarras: a menudo hall o plate reverb<br><br>No añadas reverb a todo — el mix se vuelve turbio<br>Usa send/return para control<br>Planifica el espacio antes de empezar el procesamiento",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Voz<br>Short Rev</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Batería<br>Room</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Guitarras<br>Hall</div></div></div>`,
        question: "¿Qué reverb se usa usualmente para voz?",
        options: ["Hall (largo)", "Short (corto)", "Sin reverb"],
        correct: 1,
        solution: "Voz: reverb corto + delay<br>Batería: room reverb<br>Guitarras: hall o plate<br>No añadas reverb a todo"
      },
      {
        title: "Lista de verificación de planificación",
        body: `Antes de mezclar, pasa por la lista de verificación<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Material fuente estudiado y evaluado<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Prioridades establecidas<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Plan de referencia creado<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Orden de procesamiento determinado<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Planes para balance, panorámica, frecuencias, dinámica, espacio listos<br><br>Esto toma 30 minutos, ahorra horas`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Análisis</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Prioridades</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Plan</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Listo</div></div></div>`,
        question: "¿Qué hacer antes de mezclar?",
        options: ["Empezar con EQ inmediatamente", "Pasar por lista de verificación de planificación", "Llamar al ingeniero"],
        correct: 1,
        solution: "Estudia fuentes, establece prioridades<br>Crea plan de referencia, determina orden<br>Prepara planes para todos los aspectos del mix"
      },
      {
        title: "Errores comunes de planificación",
        body: "Error #1: sin plan — el trabajo es caótico<br>Error #2: plan demasiado detallado — flexibilidad perdida<br>Error #3: ignorar referencia — decisiones subjetivas<br><br>Error #4: empezar con EQ antes del balance — tiempo perdido<br>Error #5: comprimir todo — mata la dinámica<br>Error #6: reverb en todo — mix turbio",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Sin<br>plan</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Demasiado<br>detallado</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Ignorar<br>referencia</div></div></div>`,
        question: "¿Cuál es el error de planificación más común?",
        options: ["Plan demasiado detallado", "Sin plan", "Usar referencia"],
        correct: 1,
        solution: "Sin plan = trabajo caótico<br>Demasiado detallado = flexibilidad perdida<br>Ignorar referencia = decisiones subjetivas"
      },
      {
        title: "Flexibilidad del plan",
        body: "Un plan es una guía, no un dogma<br>Durante el mix, encontrarás nuevas soluciones<br>A veces el plan necesita cambiar — eso es normal<br><br>Si un elemento suena bien sin procesamiento — no lo toques<br>Si el balance funciona sin EQ — no lo añadas<br>Un plan ayuda a empezar, pero no limita la creatividad",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Plan</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Flexibilidad</div></div></div>`,
        question: "¿Qué hacer si el plan no funciona?",
        options: ["Seguir el plan a cualquier costo", "Adaptar el plan al resultado", "Abandonar el mix"],
        correct: 1,
        solution: "Un plan es una guía, no un dogma<br>Si un elemento suena bien — no lo toques<br>Un plan ayuda a empezar, pero no limita"
      }
    ]
  },
  ja: {
    moduleName: "モジュール 04",
    moduleTitle: "ミックス計画",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "なぜミックス計画が必要か",
        body: "ミックス計画は、生トラックから完成曲へのロードマップです<br>計画なしでは、タスク間を飛び回り、時間を無駄にします<br>計画は優先順位を設定し、重要なステージを逃さないのに役立ちます<br><br>良い計画はミキシング時間の30-50%を節約します<br>不安を軽減します：次に何をすべきか常にわかります<br>プロは計画なしでミックスを始めません",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">計画</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">ミックス</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">結果</div></div></div>`,
        question: "ミキシング前に計画を立てる理由は？",
        options: ["形式です", "時間節約と優先順位設定のため", "レーベルの要件"],
        correct: 1,
        solution: "計画はミキシング時間の30-50%を節約します<br>不安を軽減し、集中するのに役立ちます<br>プロは常に働く前に計画します"
      },
      {
        title: "素材分析",
        body: "計画前に、プロジェクトの全トラックを研究してください<br>トラックを数える：ボーカル、楽器、FX<br>録音品質を評価：ノイズ、クリッピング、アーティファクトはありますか？<br><br>どのトラックが復元を必要とするか特定してください<br>問題領域を見つける：位相衝突、共鳴<br>これは15-20分かかりますが、数時間の作業を節約します",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">ボーカル<br>8トラック</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">楽器<br>12トラック</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>4トラック</div></div></div>`,
        question: "計画前に何をすべきですか？",
        options: ["すぐにEQを始める", "全トラックを研究し品質を評価", "アーティストを呼ぶ"],
        correct: 1,
        solution: "トラックを数え、録音品質を評価<br>問題領域を見つける：ノイズ、クリッピング、位相<br>これは15-20分かかりますが、時間を節約します"
      },
      {
        title: "ミックスの優先順位",
        body: "すべての要素が同じように重要なわけではありません<br>主要要素を特定：通常ボーカル + ベース + キック<br>二次的：ギター、キー、パーカッション<br>背景：雰囲気、エフェクト、アンビエント<br><br>主要要素はより多くの時間と注意を受けます<br>二次的は主要をサポートし、競争しません<br>背景は空間を埋め、干渉しません",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">主要</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">二次的</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">背景</div></div></div>`,
        question: "ミックスで通常主要な要素は？",
        options: ["ギターとキー", "ボーカル、ベース、キック", "エフェクトと雰囲気"],
        correct: 1,
        solution: "主要：ボーカル + ベース + キック<br>二次的：ギター、キー、パーカッション<br>背景：雰囲気、エフェクト、アンビエント"
      },
      {
        title: "リファレンス計画",
        body: "リファレンス（モジュール03）を使用して計画を作成します<br>具体的な目標を書く：「ボーカルはXのように」「ベースをタイトに」「ステレオを広く」<br>具体的な目標なしでは、計画は抽象的になります<br><br>ポイントごとにリファレンスとミックスを比較：<br>— 周波数バランス<br>— ステレオ幅<br>— 密度とダイナミクス<br>— ボーカルの明瞭さ",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "計画でリファレンスをどう使う？",
        options: ["設定をコピー", "要素の具体的な目標を書く", "無視する"],
        correct: 1,
        solution: "具体的な目標を書く：「ボーカルはXのように」「ベースをタイトに」<br>ポイントで比較：バランス、幅、密度、明瞭さ<br>目標なしでは、計画は抽象的になります"
      },
      {
        title: "処理順序",
        body: "正しい順序は時間を節約し、結果を改善します<br>1. 復元（ノイズリダクション、デクリッピング）<br>2. コンピングと編集<br>3. ボーカルチューニング<br>4. レベルバランス（フェーダー）<br>5. パンニング<br>6. EQとコンプレッション<br>7. 空間エフェクト<br><br>EQから始めないで — まずバランス、その後処理",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">1.復元</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">2.編集</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">3.チューン</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">4.バランス</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">5.パン</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF9500;border-radius:8px;"></div><div class="dyn-bar-label">6.EQ</div></div></div>`,
        question: "処理をどこから始める？",
        options: ["EQとコンプレッションから", "復元と編集から", "リバーブから"],
        correct: 1,
        solution: "順序：復元 → 編集 → チューニング → バランス → パンニング → EQ/コンプレッション → エフェクト<br>EQから始めない — まずバランス<br>正しい順序は時間を節約します"
      },
      {
        title: "レベルバランス（Faders First）",
        body: "最初で最も重要なステップは音量バランスです<br>すべてのフェーダーをゼロに設定し、バランスを構築します<br>主要要素（ボーカル）から始め、他を追加します<br><br>良いミックスの80%は正しいバランスです<br>バランスが準備できるまでEQとコンプレッションを使用しないで<br>バランスが悪い場合 — どの処理も救えません",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:85%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">ボーカル</span><span class="mid">ベース</span><span>キック</span></div></div>`,
        question: "ミキシング開始時に最も重要なのは？",
        options: ["EQとコンプレッション", "フェーダーでのレベルバランス", "リバーブ"],
        correct: 1,
        solution: "良いミックスの80%は正しいバランスです<br>主要要素から始め、他を追加<br>バランスが準備できるまでEQに触れないで"
      },
      {
        title: "パンニング計画",
        body: "パンニングはミックスに幅と空間を作成します<br>センター：ボーカル、ベース、キック、スネア<br>左/右：ギター、キー、バッキングボーカル<br>エッジ：エフェクト、雰囲気、パーカッション<br><br>主要要素をエッジに配置しないで<br>対称パンニングは安定性を与えます<br>非対称は動きと興味を与えます",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L<br>ギター</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">C<br>ボーカル</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R<br>ギター</div></div></div>`,
        question: "通常センターに何がある？",
        options: ["ギターとキー", "ボーカル、ベース、キック", "エフェクトと雰囲気"],
        correct: 1,
        solution: "センター：ボーカル、ベース、キック、スネア<br>左/右：ギター、キー、バッキングボーカル<br>エッジ：エフェクト、雰囲気、パーカッション"
      },
      {
        title: "周波数計画",
        body: "各要素はスペクトルに自分の場所を持つべきです<br>低域（20-250 Hz）：ベース、キック<br>中域（250 Hz - 4 kHz）：ボーカル、ギター、キー<br>高域（4-20 kHz）：シンバル、空気、ディテール<br><br>2つの要素が同じバンドで競争する場合 — 決定してください<br>パンニングするか、周波数をカットするか<br>またはアレンジメントを変更する",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">低域</div><div class="spectrum-label mix">中域</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "ボーカルはスペクトルのどこに住む？",
        options: ["20-250 Hz（低域）", "250 Hz - 4 kHz（中域）", "4-20 kHz（高域）"],
        correct: 1,
        solution: "低域（20-250 Hz）：ベース、キック<br>中域（250 Hz - 4 kHz）：ボーカル、ギター<br>高域（4-20 kHz）：シンバル、空気"
      },
      {
        title: "ダイナミクス計画",
        body: "どの要素がコンプレッションを必要とするか決定します<br>ボーカル：ほぼ常にコンプレッションが必要<br>ベース：通常コンプレッション + サチュレーション<br>キック：アタック用コンプレッション<br>ギター：しばしばパラレルコンプレッション<br><br>すべてをコンプレスしないで<br>まず聞く — おそらく要素はすでに良いです<br>コンプレッションはツールであり、義務ではありません",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">ボーカル<br>コンプ</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">ベース<br>コンプ+サチ</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">キック<br>アタック</div></div></div>`,
        question: "どの要素がほぼ常にコンプレッションを必要とする？",
        options: ["シンバル", "ボーカル", "雰囲気"],
        correct: 1,
        solution: "ボーカル：ほぼ常にコンプレッション<br>ベース：コンプレッション + サチュレーション<br>すべてをコンプレスしないで — まず聞く"
      },
      {
        title: "空間計画",
        body: "リバーブとディレイは深さと音量を作成します<br>どの要素が空間を得るか事前に決定します<br>ボーカル：通常ショートリバーブ + ディレイ<br>ドラム：活気用ルームリバーブ<br>ギター：しばしばホールまたはプレートリバーブ<br><br>すべてにリバーブを追加しないで — ミックスが濁ります<br>コントロールにsend/returnを使用<br>処理開始前に空間を計画します",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">ボーカル<br>Short Rev</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">ドラム<br>Room</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">ギター<br>Hall</div></div></div>`,
        question: "ボーカルに通常どのリバーブを使う？",
        options: ["Hall（ロング）", "Short（ショート）", "リバーブなし"],
        correct: 1,
        solution: "ボーカル：ショートリバーブ + ディレイ<br>ドラム：ルームリバーブ<br>ギター：ホールまたはプレート<br>すべてにリバーブを追加しないで"
      },
      {
        title: "計画チェックリスト",
        body: `ミキシング前にチェックリストを確認<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>素材を研究・評価<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>優先順位設定<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>リファレンス計画作成<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>処理順序決定<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>バランス、パン、周波数、ダイナミクス、空間の計画準備完了<br><br>これで30分かかりますが、時間を節約します`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>分析</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>計画</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>完了</div></div></div>`,
        question: "ミキシング前に何をすべき？",
        options: ["すぐにEQを始める", "計画チェックリストを確認", "エンジニアを呼ぶ"],
        correct: 1,
        solution: "素材を研究、優先順位を設定<br>リファレンス計画を作成、順序を決定<br>ミックスのすべての側面の計画を準備"
      },
      {
        title: "計画のよくある間違い",
        body: "間違い#1：計画なし — 作業は混沌<br>間違い#2：詳細すぎる計画 — 柔軟性喪失<br>間違い#3：リファレンス無視 — 主観的決定<br><br>間違い#4：バランス前にEQから始める — 時間無駄<br>間違い#5：すべてをコンプレス — ダイナミクスを殺す<br>間違い#6：すべてにリバーブ — 濁ったミックス",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">計画<br>なし</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">詳細<br>すぎる</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">リファレンス<br>無視</div></div></div>`,
        question: "最もよくある計画の間違いは？",
        options: ["詳細すぎる計画", "計画なし", "リファレンス使用"],
        correct: 1,
        solution: "計画なし = 混沌とした作業<br>詳細すぎる = 柔軟性喪失<br>リファレンス無視 = 主観的決定"
      },
      {
        title: "計画の柔軟性",
        body: "計画はガイドであり、教義ではありません<br>ミキシング中、新しい解決策を見つけるでしょう<br>時々計画は変更が必要です — それは普通です<br><br>要素が処理なしで良く聞こえる場合 — 触れないで<br>バランスがEQなしで機能する場合 — 追加しないで<br>計画は始めるのに役立ちますが、創造性を制限しません",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">計画</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">柔軟性</div></div></div>`,
        question: "計画が機能しない場合どうする？",
        options: ["どんな代償を払っても計画に従う", "計画を結果に適応させる", "ミックスを放棄"],
        correct: 1,
        solution: "計画はガイドであり、教義ではありません<br>要素が良く聞こえる — 触れないで<br>計画は始めるのに役立ちますが、制限しません"
      }
    ]
  },
  ko: {
    moduleName: "모듈 04",
    moduleTitle: "믹스 계획",
    completeTitle: "모듈 완료",
    completeText: "수고하셨습니다! 코스 맵으로 돌아가세요.",
    backText: "코스 맵으로 돌아가기",
    nextBtn: "다음",
    solutionLabel: "해설",
    cards: [
      {
        title: "왜 믹스 계획이 필요한가",
        body: "믹스 계획은 원본 트랙에서 완성된 곡까지의 로드맵입니다<br>계획 없이는 작업 간을 뛰어다니고 시간을 낭비합니다<br>계획은 우선순위를 설정하고 중요한 단계를 놓치지 않는 데 도움이 됩니다<br><br>좋은 계획은 믹싱 시간의 30-50%를 절약합니다<br>불안을 줄입니다: 다음에 무엇을 해야 할지 항상 압니다<br>프로는 계획 없이 믹스를 시작하지 않습니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">계획</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">믹스</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">결과</div></div></div>`,
        question: "믹싱 전에 계획을 세우는 이유는?",
        options: ["형식입니다", "시간 절약과 우선순위 설정을 위해", "레이블 요구사항"],
        correct: 1,
        solution: "계획은 믹싱 시간의 30-50%를 절약합니다<br>불안을 줄이고 집중하는 데 도움이 됩니다<br>프로는 항상 일하기 전에 계획합니다"
      },
      {
        title: "소스 분석",
        body: "계획 전에 프로젝트의 모든 트랙을 연구하세요<br>트랙을 세세요: 보컬, 악기, FX<br>녹음 품질을 평가하세요: 노이즈, 클리핑, 아티팩트가 있나요?<br><br>어떤 트랙이 복원을 필요로 하는지 확인하세요<br>문제 영역을 찾으세요: 위상 충돌, 공명<br>이것은 15-20분 걸리지만 수 시간의 작업을 절약합니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">보컬<br>8트랙</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">악기<br>12트랙</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">FX<br>4트랙</div></div></div>`,
        question: "계획 전에 무엇을 해야 하나요?",
        options: ["바로 EQ 시작", "모든 트랙을 연구하고 품질 평가", "아티스트 부르기"],
        correct: 1,
        solution: "트랙을 세고, 녹음 품질을 평가하세요<br>문제 영역을 찾으세요: 노이즈, 클리핑, 위상<br>이것은 15-20분 걸리지만 시간을 절약합니다"
      },
      {
        title: "믹스 우선순위",
        body: "모든 요소가 똑같이 중요한 것은 아닙니다<br>핵심 요소를 확인하세요: 보통 보컬 + 베이스 + 킥<br>보조: 기타, 키, 퍼커션<br>배경: 분위기, 이펙트, 앰비언트<br><br>핵심 요소는 더 많은 시간과 관심을 받습니다<br>보조는 핵심을 지원하고, 경쟁하지 않습니다<br>배경은 공간을 채우고, 간섭하지 않습니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">핵심</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">보조</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">배경</div></div></div>`,
        question: "믹스에서 보통 핵심 요소는?",
        options: ["기타와 키", "보컬, 베이스, 킥", "이펙트와 분위기"],
        correct: 1,
        solution: "핵심: 보컬 + 베이스 + 킥<br>보조: 기타, 키, 퍼커션<br>배경: 분위기, 이펙트, 앰비언트"
      },
      {
        title: "레퍼런스 계획",
        body: "레퍼런스(모듈 03)를 사용하여 계획을 만드세요<br>구체적인 목표를 쓰세요: \"보컬은 X처럼\", \"베이스를 타이트하게\", \"스테레오를 넓게\"<br>구체적인 목표 없이는 계획이 추상적이 됩니다<br><br>포인트별로 레퍼런스와 믹스를 비교하세요:<br>— 주파수 밸런스<br>— 스테레오 폭<br>— 밀도와 다이내믹스<br>— 보컬 선명도",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "계획에서 레퍼런스를 어떻게 사용?",
        options: ["설정 복사", "요소의 구체적인 목표 작성", "무시"],
        correct: 1,
        solution: "구체적인 목표를 쓰세요: \"보컬은 X처럼\", \"베이스를 타이트하게\"<br>포인트로 비교: 밸런스, 폭, 밀도, 선명도<br>목표 없이는 계획이 추상적이 됩니다"
      },
      {
        title: "처리 순서",
        body: "올바른 순서는 시간을 절약하고 결과를 개선합니다<br>1. 복원(노이즈 리덕션, 디클리핑)<br>2. 컴핑과 편집<br>3. 보컬 튜닝<br>4. 레벨 밸런스(페이더)<br>5. 패닝<br>6. EQ와 컴프레션<br>7. 공간 이펙트<br><br>EQ부터 시작하지 마세요 — 먼저 밸런스, 그 다음 처리",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">1.복원</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">2.편집</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">3.튜닝</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">4.밸런스</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">5.팬</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF9500;border-radius:8px;"></div><div class="dyn-bar-label">6.EQ</div></div></div>`,
        question: "처리를 어디서 시작?",
        options: ["EQ와 컴프레션부터", "복원과 편집부터", "리버브부터"],
        correct: 1,
        solution: "순서: 복원 → 편집 → 튜닝 → 밸런스 → 패닝 → EQ/컴프레션 → 이펙트<br>EQ부터 시작하지 마세요 — 먼저 밸런스<br>올바른 순서는 시간을 절약합니다"
      },
      {
        title: "레벨 밸런스 (Faders First)",
        body: "첫 번째이자 가장 중요한 단계는 볼륨 밸런스입니다<br>모든 페이더를 0으로 설정한 다음 밸런스를 구축하세요<br>핵심 요소(보컬)부터 시작하고, 나머지를 추가하세요<br><br>좋은 믹스의 80%는 올바른 밸런스입니다<br>밸런스가 준비될 때까지 EQ와 컴프레션을 사용하지 마세요<br>밸런스가 나쁘면 — 어떤 처리도 구할 수 없습니다",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:85%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">보컬</span><span class="mid">베이스</span><span>킥</span></div></div>`,
        question: "믹싱 시작 시 가장 중요한 것은?",
        options: ["EQ와 컴프레션", "페이더로 레벨 밸런스", "리버브"],
        correct: 1,
        solution: "좋은 믹스의 80%는 올바른 밸런스입니다<br>핵심 요소부터 시작하고, 나머지를 추가<br>밸런스가 준비될 때까지 EQ를 만지지 마세요"
      },
      {
        title: "패닝 계획",
        body: "패닝은 믹스에 폭과 공간을 만듭니다<br>센터: 보컬, 베이스, 킥, 스네어<br>좌/우: 기타, 키, 백킹 보컬<br>가장자리: 이펙트, 분위기, 퍼커션<br><br>핵심 요소를 가장자리에 배치하지 마세요<br>대칭 패닝은 안정성을 줍니다<br>비대칭은 움직임과 흥미를 줍니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">L<br>기타</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">C<br>보컬</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">R<br>기타</div></div></div>`,
        question: "보통 센터에 무엇이 있는가?",
        options: ["기타와 키", "보컬, 베이스, 킥", "이펙트와 분위기"],
        correct: 1,
        solution: "센터: 보컬, 베이스, 킥, 스네어<br>좌/우: 기타, 키, 백킹 보컬<br>가장자리: 이펙트, 분위기, 퍼커션"
      },
      {
        title: "주파수 계획",
        body: "각 요소는 스펙트럼에 자신의 자리를 가져야 합니다<br>저역(20-250 Hz): 베이스, 킥<br>중역(250 Hz - 4 kHz): 보컬, 기타, 키<br>고역(4-20 kHz): 심벌즈, 공기, 디테일<br><br>두 요소가 같은 밴드에서 경쟁하면 — 결정하세요<br>패닝하거나, 주파수를 자르거나<br>또는 어레인지먼트를 변경하세요",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">저역</div><div class="spectrum-label mix">중역</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "보컬은 스펙트럼의 어디에 사는가?",
        options: ["20-250 Hz (저역)", "250 Hz - 4 kHz (중역)", "4-20 kHz (고역)"],
        correct: 1,
        solution: "저역(20-250 Hz): 베이스, 킥<br>중역(250 Hz - 4 kHz): 보컬, 기타<br>고역(4-20 kHz): 심벌즈, 공기"
      },
      {
        title: "다이내믹스 계획",
        body: "어떤 요소가 컴프레션을 필요로 하는지 결정하세요<br>보컬: 거의 항상 컴프레션 필요<br>베이스: 보통 컴프레션 + 새추레이션<br>킥: 어택용 컴프레션<br>기타: 종종 패럴렐 컴프레션<br><br>모든 것을 컴프레스하지 마세요<br>먼저 들으세요 — 아마 요소는 이미 좋습니다<br>컴프레션은 도구이며, 의무가 아닙니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">보컬<br>컴프</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">베이스<br>컴프+새추</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">킥<br>어택</div></div></div>`,
        question: "어떤 요소가 거의 항상 컴프레션을 필요로 하는가?",
        options: ["심벌즈", "보컬", "분위기"],
        correct: 1,
        solution: "보컬: 거의 항상 컴프레션<br>베이스: 컴프레션 + 새추레이션<br>모든 것을 컴프레스하지 마세요 — 먼저 들으세요"
      },
      {
        title: "공간 계획",
        body: "리버브와 딜레이는 깊이와 볼륨을 만듭니다<br>어떤 요소가 공간을 받을지 미리 결정하세요<br>보컬: 보통 숏 리버브 + 딜레이<br>드럼: 생동감용 룸 리버브<br>기타: 종종 홀 또는 플레이트 리버브<br><br>모든 것에 리버브를 추가하지 마세요 — 믹스가 탁해집니다<br>컨트롤에 send/return을 사용하세요<br>처리 시작 전에 공간을 계획하세요",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">보컬<br>Short Rev</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">드럼<br>Room</div></div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">기타<br>Hall</div></div></div>`,
        question: "보컬에 보통 어떤 리버브를 사용하는가?",
        options: ["Hall (긴)", "Short (짧은)", "리버브 없음"],
        correct: 1,
        solution: "보컬: 숏 리버브 + 딜레이<br>드럼: 룸 리버브<br>기타: 홀 또는 플레이트<br>모든 것에 리버브를 추가하지 마세요"
      },
      {
        title: "계획 체크리스트",
        body: `믹싱 전에 체크리스트를 확인하세요<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>소스 연구 및 평가<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>우선순위 설정<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>레퍼런스 계획 작성<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>처리 순서 결정<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>밸런스, 패닝, 주파수, 다이내믹스, 공간 계획 준비 완료<br><br>이것은 30분 걸리지만 시간을 절약합니다`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>분석</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>우선</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>계획</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>준비</div></div></div>`,
        question: "믹싱 전에 무엇을 해야 하나요?",
        options: ["바로 EQ 시작", "계획 체크리스트 확인", "엔지니어 부르기"],
        correct: 1,
        solution: "소스를 연구하고, 우선순위를 설정하세요<br>레퍼런스 계획을 작성하고, 순서를 결정하세요<br>믹스의 모든 측면에 대한 계획을 준비하세요"
      },
      {
        title: "계획의 흔한 실수",
        body: "실수 #1: 계획 없음 — 작업이 혼란스럽습니다<br>실수 #2: 너무 자세한 계획 — 유연성 상실<br>실수 #3: 레퍼런스 무시 — 주관적 결정<br><br>실수 #4: 밸런스 전에 EQ부터 시작 — 시간 낭비<br>실수 #5: 모든 것을 컴프레스 — 다이내믹스를 죽입니다<br>실수 #6: 모든 것에 리버브 — 탁한 믹스",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">계획<br>없음</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">너무<br>자세함</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">레퍼런스<br>무시</div></div></div>`,
        question: "가장 흔한 계획 실수는?",
        options: ["너무 자세한 계획", "계획 없음", "레퍼런스 사용"],
        correct: 1,
        solution: "계획 없음 = 혼란스러운 작업<br>너무 자세한 = 유연성 상실<br>레퍼런스 무시 = 주관적 결정"
      },
      {
        title: "계획의 유연성",
        body: "계획은 가이드이지만 교리가 아닙니다<br>믹싱 중에 새로운 해결책을 찾을 것입니다<br>때때로 계획은 변경이 필요합니다 — 그것은 정상입니다<br><br>요소가 처리 없이 좋게 들리면 — 만지지 마세요<br>밸런스가 EQ 없이 작동하면 — 추가하지 마세요<br>계획은 시작하는 데 도움이 되지만, 창의성을 제한하지 않습니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">계획</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">유연성</div></div></div>`,
        question: "계획이 작동하지 않으면 어떻게?",
        options: ["어떤 대가를 치르더라도 계획을 따름", "계획을 결과에 적응시킴", "믹스 포기"],
        correct: 1,
        solution: "계획은 가이드이지만 교리가 아닙니다<br>요소가 좋게 들리면 — 만지지 마세요<br>계획은 시작하는 데 도움이 되지만, 제한하지 않습니다"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ ДЛЯ УНИВЕРСАЛЬНОГО ШАБЛОНА
// ============================================

function getModule04Meta(lang) {
  return MODULE04_DATA[lang] || MODULE04_DATA.ru;
}

function getModule04Cards(lang) {
  const data = MODULE04_DATA[lang] || MODULE04_DATA.ru;
  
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