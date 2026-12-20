// ============================================
// МОДУЛЬ 04: ПЛАНИРОВАНИЕ МИКСА
// Файл: modules/module04/data.js
// ============================================

const M04_CHK18 = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';
const M04_CHK16 = '<svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

function m04Bar(h, c, l) {
  return '<div class="dyn-block"><div class="dyn-bar" style="height:' + h + 'px;background:' + c + ';border-radius:8px;"></div><div class="dyn-bar-label">' + l + '</div></div>';
}
function m04Arrow(s) { return '<div class="dyn-arrow">' + s + '</div>'; }
function m04Schema(inner) { return '<div class="dyn-schema">' + inner + '</div>'; }

const M04_LABELS = {
  ru: [
    ['План','Микс','Результат'],
    ['Вокал<br>8 треков','Инструменты<br>12 треков','FX<br>4 трека'],
    ['Главное','Второстепенное','Фон'],
    [],
    ['1.Restore','2.Edit','3.Tune','4.Balance','5.Pan','6.EQ'],
    ['Вокал','Бас','Бочка'],
    ['L<br>Гитары','C<br>Вокал','R<br>Гитары'],
    ['Низ','Середина'],
    ['Вокал<br>Компрессия','Бас<br>Комп+Сат','Бочка<br>Атака'],
    ['Вокал<br>Short Rev','Барабаны<br>Room','Гитары<br>Hall'],
    ['Анализ','Приоритеты','План','Готов'],
    ['Нет<br>плана','Слишком<br>детально','Игнор<br>референса'],
    ['План','Гибкость']
  ],
  en: [
    ['Plan','Mix','Result'],
    ['Vocals<br>8 tracks','Instruments<br>12 tracks','FX<br>4 tracks'],
    ['Key','Secondary','Background'],
    [],
    ['1.Restore','2.Edit','3.Tune','4.Balance','5.Pan','6.EQ'],
    ['Vocal','Bass','Kick'],
    ['L<br>Guitars','C<br>Vocal','R<br>Guitars'],
    ['Low','Mid'],
    ['Vocal<br>Comp','Bass<br>Comp+Sat','Kick<br>Attack'],
    ['Vocal<br>Short Rev','Drums<br>Room','Guitars<br>Hall'],
    ['Analyze','Priorities','Plan','Ready'],
    ['No<br>plan','Too<br>detailed','Ignore<br>reference'],
    ['Plan','Flexibility']
  ],
  ja: [
    ['計画','ミックス','結果'],
    ['ボーカル<br>8トラック','楽器<br>12トラック','FX<br>4トラック'],
    ['主要','二次的','背景'],
    [],
    ['1.復元','2.編集','3.チューン','4.バランス','5.パン','6.EQ'],
    ['ボーカル','ベース','キック'],
    ['L<br>ギター','C<br>ボーカル','R<br>ギター'],
    ['低域','中域'],
    ['ボーカル<br>コンプ','ベース<br>コンプ+サチ','キック<br>アタック'],
    ['ボーカル<br>Short Rev','ドラム<br>Room','ギター<br>Hall'],
    ['分析','優先','計画','完了'],
    ['計画<br>なし','詳細<br>すぎる','リファレンス<br>無視'],
    ['計画','柔軟性']
  ]
};

function m04Visuals(lang) {
  const L = M04_LABELS[lang] || M04_LABELS.ru;
  return [
    m04Schema(m04Bar(30,'#FFD700',L[0][0]) + m04Arrow('→') + m04Bar(50,'#34C759',L[0][1]) + m04Arrow('→') + m04Bar(70,'#FFD700',L[0][2])),
    m04Schema(m04Bar(40,'#FFD700',L[1][0]) + m04Bar(40,'#007AFF',L[1][1]) + m04Bar(40,'#AF52DE',L[1][2])),
    m04Schema(m04Bar(70,'#FFD700',L[2][0]) + m04Bar(50,'#007AFF',L[2][1]) + m04Bar(30,'#8E8E93',L[2][2])),
    '<div class="ref-play"><div class="ref-ring"></div></div>',
    m04Schema(m04Bar(20,'#FF3B30',L[4][0]) + m04Bar(30,'#FFD700',L[4][1]) + m04Bar(40,'#007AFF',L[4][2]) + m04Bar(50,'#34C759',L[4][3]) + m04Bar(60,'#AF52DE',L[4][4]) + m04Bar(70,'#FF9500',L[4][5])),
    '<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:85%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">' + L[5][0] + '</span><span class="mid">' + L[5][1] + '</span><span>' + L[5][2] + '</span></div></div>',
    m04Schema(m04Bar(50,'#FFD700',L[6][0]) + m04Bar(70,'#FF3B30',L[6][1]) + m04Bar(50,'#FFD700',L[6][2])),
    '<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">' + L[7][0] + '</div><div class="spectrum-label mix">' + L[7][1] + '</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>',
    m04Schema(m04Bar(60,'#FFD700',L[8][0]) + m04Bar(50,'#007AFF',L[8][1]) + m04Bar(40,'#34C759',L[8][2])),
    m04Schema(m04Bar(40,'#FFD700',L[9][0]) + m04Bar(50,'#007AFF',L[9][1]) + m04Bar(60,'#AF52DE',L[9][2])),
    m04Schema(m04Bar(30,'#34C759',M04_CHK16 + '<br>' + L[10][0]) + m04Bar(30,'#34C759',M04_CHK16 + '<br>' + L[10][1]) + m04Bar(30,'#34C759',M04_CHK16 + '<br>' + L[10][2]) + m04Bar(30,'#34C759',M04_CHK16 + '<br>' + L[10][3])),
    m04Schema(m04Bar(40,'#FF3B30',L[11][0]) + m04Bar(40,'#FF3B30',L[11][1]) + m04Bar(40,'#FF3B30',L[11][2])),
    m04Schema(m04Bar(50,'#FFD700',L[12][0]) + m04Arrow('→') + m04Bar(70,'#34C759',L[12][1]))
  ];
}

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
        question: "Зачем составлять план перед миксом?",
        options: ["Это формальность", "Чтобы экономить время и расставлять приоритеты", "Требование лейбла"],
        correct: 1,
        solution: "План экономит 30-50% времени сведения<br>Он снижает тревожность и помогает фокусироваться<br>Профессионалы всегда планируют перед работой"
      },
      {
        title: "Анализ исходников",
        body: "Перед планированием изучи все дорожки проекта<br>Посчитай количество треков: вокал, инструменты, FX<br>Оцени качество записей: есть ли шум, клиппинг, артефакты<br><br>Определи, какие треки требуют восстановления<br>Найди проблемные места: фазовые конфликты, резонансы<br>Это займёт 15-20 минут, но спасёт часы работы",
        question: "Что нужно сделать перед планированием?",
        options: ["Сразу начать с EQ", "Изучить все дорожки и оценить их качество", "Позвать артиста"],
        correct: 1,
        solution: "Посчитай треки, оцени качество записей<br>Найди проблемные места: шум, клиппинг, фаза<br>Это займёт 15-20 минут, но спасёт часы работы"
      },
      {
        title: "Приоритеты в миксе",
        body: "Не все элементы одинаково важны<br>Определи главные элементы: обычно вокал + бас + бочка<br>Второстепенные: гитары, клавиши, перкуссия<br>Фоновые: атмосферы, эффекты, эмбиент<br><br>Главные элементы получают больше времени и внимания<br>Второстепенные поддерживают главные, не конкурируют<br>Фоновые заполняют пространство, не мешают",
        question: "Какие элементы обычно главные в миксе?",
        options: ["Гитары и клавиши", "Вокал, бас, бочка", "Эффекты и атмосферы"],
        correct: 1,
        solution: "Главные: вокал + бас + бочка<br>Второстепенные: гитары, клавиши, перкуссия<br>Фоновые: атмосферы, эффекты, эмбиент"
      },
      {
        title: "Референс-план",
        body: "Используй референс (модуль 03) для создания плана<br>Запиши конкретные цели: «вокал как у X», «бас плотнее», «шире стерео»<br>Без конкретных целей план превращается в абстракцию<br><br>Сравни свой микс с референсом по пунктам:<br>— Баланс частот<br>— Ширина стерео<br>— Плотность и динамика<br>— Чёткость вокала",
        question: "Как использовать референс в планировании?",
        options: ["Скопировать настройки", "Записать конкретные цели по элементам", "Игнорировать"],
        correct: 1,
        solution: "Запиши конкретные цели: «вокал как у X», «бас плотнее»<br>Сравни по пунктам: баланс, ширина, плотность, чёткость<br>Без целей план превращается в абстракцию"
      },
      {
        title: "Порядок обработки",
        body: "Правильный порядок экономит время и улучшает результат<br>1. Восстановление (шумоподавление, де-клиппинг)<br>2. Компинг и редактирование<br>3. Тюнинг вокала<br>4. Баланс уровней (faders)<br>5. Панорамирование<br>6. EQ и компрессия<br>7. Пространственные эффекты<br><br>Не начинай с EQ — сначала баланс, потом обработка",
        question: "С чего начинать обработку?",
        options: ["С EQ и компрессии", "С восстановления и редактирования", "С реверберации"],
        correct: 1,
        solution: "Порядок: восстановление → редактирование → тюнинг → баланс → панорама → EQ/компрессия → эффекты<br>Не начинай с EQ — сначала баланс<br>Правильный порядок экономит время"
      },
      {
        title: "Баланс уровней (Faders First)",
        body: "Первый и самый важный шаг — баланс громкости<br>Сдвинь все фейдеры в ноль, затем выстраивай баланс<br>Начни с главного элемента (вокал), добавляй остальные<br><br>80% хорошего микса — это правильный баланс<br>Не используй EQ и компрессию, пока баланс не готов<br>Если баланс плохой — никакая обработка не спасёт",
        question: "Что важнее всего в начале микса?",
        options: ["EQ и компрессия", "Баланс уровней фейдерами", "Реверберация"],
        correct: 1,
        solution: "80% хорошего микса — правильный баланс<br>Начни с главного элемента, добавляй остальные<br>Не трогай EQ, пока баланс не готов"
      },
      {
        title: "План панорамирования",
        body: "Панорама создаёт ширину и пространство в миксе<br>Центр: вокал, бас, бочка, малый барабан<br>Лево/право: гитары, клавиши, бэк-вокал<br>Края: эффекты, атмосферы, перкуссия<br><br>Не размещай важные элементы по краям<br>Симметричное панорамирование даёт стабильность<br>Асимметричное — движение и интерес",
        question: "Что обычно размещают по центру?",
        options: ["Гитары и клавиши", "Вокал, бас, бочка", "Эффекты и атмосферы"],
        correct: 1,
        solution: "Центр: вокал, бас, бочка, малый барабан<br>Лево/право: гитары, клавиши, бэк-вокал<br>Края: эффекты, атмосферы, перкуссия"
      },
      {
        title: "План по частотам",
        body: "Каждый элемент должен иметь своё место в спектре<br>Низ (20-250 Hz): бас, бочка<br>Середина (250 Hz - 4 kHz): вокал, гитары, клавиши<br>Верх (4-20 kHz): тарелки, воздух, детали<br><br>Если два элемента конкурируют в одной полосе — решай<br>Либо панорамируй их, либо режь частоты<br>Либо меняй аранжировку",
        question: "Где живёт вокал в спектре?",
        options: ["20-250 Hz (низ)", "250 Hz - 4 kHz (середина)", "4-20 kHz (верх)"],
        correct: 1,
        solution: "Низ (20-250 Hz): бас, бочка<br>Середина (250 Hz - 4 kHz): вокал, гитары<br>Верх (4-20 kHz): тарелки, воздух"
      },
      {
        title: "План по динамике",
        body: "Реши, какие элементы требуют компрессии<br>Вокал: почти всегда нужен компрессор<br>Бас: обычно компрессия + сатурация<br>Бочка: компрессия для атаки<br>Гитары: часто параллельная компрессия<br><br>Не компрессируй всё подряд<br>Сначала послушай — может, элемент уже хорош<br>Компрессия — инструмент, а не обязательство",
        question: "Какой элемент почти всегда требует компрессии?",
        options: ["Тарелки", "Вокал", "Атмосферы"],
        correct: 1,
        solution: "Вокал: почти всегда компрессия<br>Бас: компрессия + сатурация<br>Не компрессируй всё подряд — сначала послушай"
      },
      {
        title: "План по пространству",
        body: "Реверберация и дилей создают глубину и объём<br>Реши заранее, какие элементы получат пространство<br>Вокал: обычно короткий реверб + дилей<br>Барабаны: room reverb для живости<br>Гитары: часто hall или plate reverb<br><br>Не добавляй реверб на всё — микс станет мутным<br>Используй send/return для контроля<br>Планируй пространство до начала обработки",
        question: "Какой реверб обычно используют для вокала?",
        options: ["Hall (длинный)", "Short (короткий)", "Без реверба"],
        correct: 1,
        solution: "Вокал: короткий реверб + дилей<br>Барабаны: room reverb<br>Гитары: hall или plate<br>Не добавляй реверб на всё"
      },
      {
        title: "Чек-лист планирования",
        body: `Перед началом микса пройдись по чек-листу<br>${M04_CHK18}Исходники изучены и оценены<br>${M04_CHK18}Приоритеты расставлены<br>${M04_CHK18}Референс-план составлен<br>${M04_CHK18}Порядок обработки определён<br>${M04_CHK18}Планы по балансу, панораме, частотам, динамике, пространству готовы<br><br>Это занимает 30 минут, экономит часы`,
        question: "Что нужно сделать перед миксом?",
        options: ["Сразу начать с EQ", "Пройтись по чек-листу планирования", "Позвать инженера"],
        correct: 1,
        solution: "Изучи исходники, расставь приоритеты<br>Составь референс-план, определи порядок<br>Подготовь планы по всем аспектам микса"
      },
      {
        title: "Частые ошибки планирования",
        body: "Ошибка №1: нет плана — работа хаотична<br>Ошибка №2: слишком детальный план — теряется гибкость<br>Ошибка №3: игнорирование референса — субъективные решения<br><br>Ошибка №4: начало с EQ до баланса — потерянное время<br>Ошибка №5: компрессия всего подряд — убивает динамику<br>Ошибка №6: реверб на всё — мутный микс",
        question: "Какая самая частая ошибка планирования?",
        options: ["Слишком детальный план", "Отсутствие плана", "Использование референса"],
        correct: 1,
        solution: "Нет плана = хаотичная работа<br>Слишком детальный = потеря гибкости<br>Игнор референса = субъективные решения"
      },
      {
        title: "Гибкость плана",
        body: "План — это ориентир, а не догма<br>В процессе микса ты будешь находить новые решения<br>Иногда план нужно менять — это нормально<br><br>Если элемент звучит хорошо без обработки — не трогай<br>Если баланс работает без EQ — не добавляй<br>План помогает начать, но не ограничивает творчество",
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
        question: "Why create a plan before mixing?",
        options: ["It's a formality", "To save time and set priorities", "Label requirement"],
        correct: 1,
        solution: "A plan saves 30-50% of mixing time<br>It reduces anxiety and helps you focus<br>Professionals always plan before working"
      },
      {
        title: "Source Material Analysis",
        body: "Before planning, study all project tracks<br>Count the tracks: vocals, instruments, FX<br>Assess recording quality: is there noise, clipping, artifacts?<br><br>Identify which tracks need restoration<br>Find problem areas: phase conflicts, resonances<br>This takes 15-20 minutes but saves hours of work",
        question: "What to do before planning?",
        options: ["Start with EQ immediately", "Study all tracks and assess quality", "Call the artist"],
        correct: 1,
        solution: "Count tracks, assess recording quality<br>Find problem areas: noise, clipping, phase<br>This takes 15-20 minutes but saves hours"
      },
      {
        title: "Mix Priorities",
        body: "Not all elements are equally important<br>Identify key elements: usually vocal + bass + kick<br>Secondary: guitars, keys, percussion<br>Background: atmospheres, effects, ambient<br><br>Key elements get more time and attention<br>Secondary support the key, don't compete<br>Background fills space, doesn't interfere",
        question: "Which elements are usually key in a mix?",
        options: ["Guitars and keys", "Vocal, bass, kick", "Effects and atmospheres"],
        correct: 1,
        solution: "Key: vocal + bass + kick<br>Secondary: guitars, keys, percussion<br>Background: atmospheres, effects, ambient"
      },
      {
        title: "Reference Plan",
        body: "Use your reference (Module 03) to create a plan<br>Write specific goals: \"vocal like X\", \"bass tighter\", \"wider stereo\"<br>Without specific goals, the plan becomes abstract<br><br>Compare your mix to the reference by points:<br>— Frequency balance<br>— Stereo width<br>— Density and dynamics<br>— Vocal clarity",
        question: "How to use reference in planning?",
        options: ["Copy settings", "Write specific goals for elements", "Ignore it"],
        correct: 1,
        solution: "Write specific goals: \"vocal like X\", \"bass tighter\"<br>Compare by points: balance, width, density, clarity<br>Without goals, the plan becomes abstract"
      },
      {
        title: "Processing Order",
        body: "Correct order saves time and improves results<br>1. Restoration (noise reduction, de-clipping)<br>2. Comping and editing<br>3. Vocal tuning<br>4. Level balance (faders)<br>5. Panning<br>6. EQ and compression<br>7. Spatial effects<br><br>Don't start with EQ — balance first, then processing",
        question: "Where to start processing?",
        options: ["With EQ and compression", "With restoration and editing", "With reverb"],
        correct: 1,
        solution: "Order: restoration → editing → tuning → balance → panning → EQ/compression → effects<br>Don't start with EQ — balance first<br>Correct order saves time"
      },
      {
        title: "Level Balance (Faders First)",
        body: "The first and most important step is volume balance<br>Set all faders to zero, then build the balance<br>Start with the key element (vocal), add others<br><br>80% of a good mix is correct balance<br>Don't use EQ and compression until balance is ready<br>If balance is bad — no processing will save it",
        question: "What's most important at the start of mixing?",
        options: ["EQ and compression", "Level balance with faders", "Reverb"],
        correct: 1,
        solution: "80% of a good mix is correct balance<br>Start with key element, add others<br>Don't touch EQ until balance is ready"
      },
      {
        title: "Panning Plan",
        body: "Panning creates width and space in the mix<br>Center: vocal, bass, kick, snare<br>Left/Right: guitars, keys, backing vocals<br>Edges: effects, atmospheres, percussion<br><br>Don't place key elements at the edges<br>Symmetric panning gives stability<br>Asymmetric gives movement and interest",
        question: "What usually goes in the center?",
        options: ["Guitars and keys", "Vocal, bass, kick", "Effects and atmospheres"],
        correct: 1,
        solution: "Center: vocal, bass, kick, snare<br>Left/Right: guitars, keys, backing vocals<br>Edges: effects, atmospheres, percussion"
      },
      {
        title: "Frequency Plan",
        body: "Each element should have its place in the spectrum<br>Low (20-250 Hz): bass, kick<br>Mid (250 Hz - 4 kHz): vocal, guitars, keys<br>High (4-20 kHz): cymbals, air, details<br><br>If two elements compete in the same band — decide<br>Either pan them, or cut frequencies<br>Or change the arrangement",
        question: "Where does vocal live in the spectrum?",
        options: ["20-250 Hz (low)", "250 Hz - 4 kHz (mid)", "4-20 kHz (high)"],
        correct: 1,
        solution: "Low (20-250 Hz): bass, kick<br>Mid (250 Hz - 4 kHz): vocal, guitars<br>High (4-20 kHz): cymbals, air"
      },
      {
        title: "Dynamics Plan",
        body: "Decide which elements need compression<br>Vocal: almost always needs compression<br>Bass: usually compression + saturation<br>Kick: compression for attack<br>Guitars: often parallel compression<br><br>Don't compress everything<br>First listen — maybe the element is already good<br>Compression is a tool, not an obligation",
        question: "Which element almost always needs compression?",
        options: ["Cymbals", "Vocal", "Atmospheres"],
        correct: 1,
        solution: "Vocal: almost always compression<br>Bass: compression + saturation<br>Don't compress everything — listen first"
      },
      {
        title: "Space Plan",
        body: "Reverb and delay create depth and volume<br>Decide in advance which elements get space<br>Vocal: usually short reverb + delay<br>Drums: room reverb for liveliness<br>Guitars: often hall or plate reverb<br><br>Don't add reverb to everything — mix becomes muddy<br>Use send/return for control<br>Plan space before starting processing",
        question: "What reverb is usually used for vocal?",
        options: ["Hall (long)", "Short", "No reverb"],
        correct: 1,
        solution: "Vocal: short reverb + delay<br>Drums: room reverb<br>Guitars: hall or plate<br>Don't add reverb to everything"
      },
      {
        title: "Planning Checklist",
        body: `Before mixing, go through the checklist<br>${M04_CHK18}Source material studied and assessed<br>${M04_CHK18}Priorities set<br>${M04_CHK18}Reference plan created<br>${M04_CHK18}Processing order determined<br>${M04_CHK18}Plans for balance, panning, frequencies, dynamics, space ready<br><br>This takes 30 minutes, saves hours`,
        question: "What to do before mixing?",
        options: ["Start with EQ immediately", "Go through planning checklist", "Call the engineer"],
        correct: 1,
        solution: "Study sources, set priorities<br>Create reference plan, determine order<br>Prepare plans for all mix aspects"
      },
      {
        title: "Common Planning Mistakes",
        body: "Mistake #1: no plan — work is chaotic<br>Mistake #2: too detailed plan — flexibility lost<br>Mistake #3: ignoring reference — subjective decisions<br><br>Mistake #4: starting with EQ before balance — wasted time<br>Mistake #5: compressing everything — kills dynamics<br>Mistake #6: reverb on everything — muddy mix",
        question: "What's the most common planning mistake?",
        options: ["Too detailed plan", "No plan", "Using reference"],
        correct: 1,
        solution: "No plan = chaotic work<br>Too detailed = lost flexibility<br>Ignoring reference = subjective decisions"
      },
      {
        title: "Plan Flexibility",
        body: "A plan is a guide, not a dogma<br>During mixing, you'll find new solutions<br>Sometimes the plan needs changing — that's normal<br><br>If an element sounds good without processing — don't touch it<br>If balance works without EQ — don't add it<br>A plan helps you start, but doesn't limit creativity",
        question: "What to do if the plan doesn't work?",
        options: ["Follow the plan at any cost", "Adapt the plan to the result", "Quit the mix"],
        correct: 1,
        solution: "A plan is a guide, not a dogma<br>If an element sounds good — don't touch it<br>A plan helps start, but doesn't limit"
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
        question: "ミキシング前に計画を立てる理由は？",
        options: ["形式です", "時間節約と優先順位設定のため", "レーベルの要件"],
        correct: 1,
        solution: "計画はミキシング時間の30-50%を節約します<br>不安を軽減し、集中するのに役立ちます<br>プロは常に働く前に計画します"
      },
      {
        title: "素材分析",
        body: "計画前に、プロジェクトの全トラックを研究してください<br>トラックを数える：ボーカル、楽器、FX<br>録音品質を評価：ノイズ、クリッピング、アーティファクトはありますか？<br><br>どのトラックが復元を必要とするか特定してください<br>問題領域を見つける：位相衝突、共鳴<br>これは15-20分かかりますが、数時間の作業を節約します",
        question: "計画前に何をすべきですか？",
        options: ["すぐにEQを始める", "全トラックを研究し品質を評価", "アーティストを呼ぶ"],
        correct: 1,
        solution: "トラックを数え、録音品質を評価<br>問題領域を見つける：ノイズ、クリッピング、位相<br>これは15-20分かかりますが、時間を節約します"
      },
      {
        title: "ミックスの優先順位",
        body: "すべての要素が同じように重要なわけではありません<br>主要要素を特定：通常ボーカル + ベース + キック<br>二次的：ギター、キー、パーカッション<br>背景：雰囲気、エフェクト、アンビエント<br><br>主要要素はより多くの時間と注意を受けます<br>二次的は主要をサポートし、競争しません<br>背景は空間を埋め、干渉しません",
        question: "ミックスで通常主要な要素は？",
        options: ["ギターとキー", "ボーカル、ベース、キック", "エフェクトと雰囲気"],
        correct: 1,
        solution: "主要：ボーカル + ベース + キック<br>二次的：ギター、キー、パーカッション<br>背景：雰囲気、エフェクト、アンビエント"
      },
      {
        title: "リファレンス計画",
        body: "リファレンス（モジュール03）を使用して計画を作成します<br>具体的な目標を書く：「ボーカルはXのように」「ベースをタイトに」「ステレオを広く」<br>具体的な目標なしでは、計画は抽象的になります<br><br>ポイントごとにリファレンスとミックスを比較：<br>— 周波数バランス<br>— ステレオ幅<br>— 密度とダイナミクス<br>— ボーカルの明瞭さ",
        question: "計画でリファレンスをどう使う？",
        options: ["設定をコピー", "要素の具体的な目標を書く", "無視する"],
        correct: 1,
        solution: "具体的な目標を書く：「ボーカルはXのように」「ベースをタイトに」<br>ポイントで比較：バランス、幅、密度、明瞭さ<br>目標なしでは、計画は抽象的になります"
      },
      {
        title: "処理順序",
        body: "正しい順序は時間を節約し、結果を改善します<br>1. 復元（ノイズリダクション、デクリッピング）<br>2. コンピングと編集<br>3. ボーカルチューニング<br>4. レベルバランス（フェーダー）<br>5. パンニング<br>6. EQとコンプレッション<br>7. 空間エフェクト<br><br>EQから始めないで — まずバランス、その後処理",
        question: "処理をどこから始める？",
        options: ["EQとコンプレッションから", "復元と編集から", "リバーブから"],
        correct: 1,
        solution: "順序：復元 → 編集 → チューニング → バランス → パンニング → EQ/コンプレッション → エフェクト<br>EQから始めない — まずバランス<br>正しい順序は時間を節約します"
      },
      {
        title: "レベルバランス（Faders First）",
        body: "最初で最も重要なステップは音量バランスです<br>すべてのフェーダーをゼロに設定し、バランスを構築します<br>主要要素（ボーカル）から始め、他を追加します<br><br>良いミックスの80%は正しいバランスです<br>バランスが準備できるまでEQとコンプレッションを使用しないで<br>バランスが悪い場合 — どの処理も救えません",
        question: "ミキシング開始時に最も重要なのは？",
        options: ["EQとコンプレッション", "フェーダーでのレベルバランス", "リバーブ"],
        correct: 1,
        solution: "良いミックスの80%は正しいバランスです<br>主要要素から始め、他を追加<br>バランスが準備できるまでEQに触れないで"
      },
      {
        title: "パンニング計画",
        body: "パンニングはミックスに幅と空間を作成します<br>センター：ボーカル、ベース、キック、スネア<br>左/右：ギター、キー、バッキングボーカル<br>エッジ：エフェクト、雰囲気、パーカッション<br><br>主要要素をエッジに配置しないで<br>対称パンニングは安定性を与えます<br>非対称は動きと興味を与えます",
        question: "通常センターに何がある？",
        options: ["ギターとキー", "ボーカル、ベース、キック", "エフェクトと雰囲気"],
        correct: 1,
        solution: "センター：ボーカル、ベース、キック、スネア<br>左/右：ギター、キー、バッキングボーカル<br>エッジ：エフェクト、雰囲気、パーカッション"
      },
      {
        title: "周波数計画",
        body: "各要素はスペクトルに自分の場所を持つべきです<br>低域（20-250 Hz）：ベース、キック<br>中域（250 Hz - 4 kHz）：ボーカル、ギター、キー<br>高域（4-20 kHz）：シンバル、空気、ディテール<br><br>2つの要素が同じバンドで競争する場合 — 決定してください<br>パンニングするか、周波数をカットするか<br>またはアレンジメントを変更する",
        question: "ボーカルはスペクトルのどこに住む？",
        options: ["20-250 Hz（低域）", "250 Hz - 4 kHz（中域）", "4-20 kHz（高域）"],
        correct: 1,
        solution: "低域（20-250 Hz）：ベース、キック<br>中域（250 Hz - 4 kHz）：ボーカル、ギター<br>高域（4-20 kHz）：シンバル、空気"
      },
      {
        title: "ダイナミクス計画",
        body: "どの要素がコンプレッションを必要とするか決定します<br>ボーカル：ほぼ常にコンプレッションが必要<br>ベース：通常コンプレッション + サチュレーション<br>キック：アタック用コンプレッション<br>ギター：しばしばパラレルコンプレッション<br><br>すべてをコンプレスしないで<br>まず聞く — おそらく要素はすでに良いです<br>コンプレッションはツールであり、義務ではありません",
        question: "どの要素がほぼ常にコンプレッションを必要とする？",
        options: ["シンバル", "ボーカル", "雰囲気"],
        correct: 1,
        solution: "ボーカル：ほぼ常にコンプレッション<br>ベース：コンプレッション + サチュレーション<br>すべてをコンプレスしないで — まず聞く"
      },
      {
        title: "空間計画",
        body: "リバーブとディレイは深さと音量を作成します<br>どの要素が空間を得るか事前に決定します<br>ボーカル：通常ショートリバーブ + ディレイ<br>ドラム：活気用ルームリバーブ<br>ギター：しばしばホールまたはプレートリバーブ<br><br>すべてにリバーブを追加しないで — ミックスが濁ります<br>コントロールにsend/returnを使用<br>処理開始前に空間を計画します",
        question: "ボーカルに通常どのリバーブを使う？",
        options: ["Hall（ロング）", "Short（ショート）", "リバーブなし"],
        correct: 1,
        solution: "ボーカル：ショートリバーブ + ディレイ<br>ドラム：ルームリバーブ<br>ギター：ホールまたはプレート<br>すべてにリバーブを追加しないで"
      },
      {
        title: "計画チェックリスト",
        body: `ミキシング前にチェックリストを確認<br>${M04_CHK18}素材を研究・評価<br>${M04_CHK18}優先順位設定<br>${M04_CHK18}リファレンス計画作成<br>${M04_CHK18}処理順序決定<br>${M04_CHK18}バランス、パン、周波数、ダイナミクス、空間の計画準備完了<br><br>これで30分かかりますが、時間を節約します`,
        question: "ミキシング前に何をすべき？",
        options: ["すぐにEQを始める", "計画チェックリストを確認", "エンジニアを呼ぶ"],
        correct: 1,
        solution: "素材を研究、優先順位を設定<br>リファレンス計画を作成、順序を決定<br>ミックスのすべての側面の計画を準備"
      },
      {
        title: "計画のよくある間違い",
        body: "間違い#1：計画なし — 作業は混沌<br>間違い#2：詳細すぎる計画 — 柔軟性喪失<br>間違い#3：リファレンス無視 — 主観的決定<br><br>間違い#4：バランス前にEQから始める — 時間の無駄<br>間違い#5：すべてをコンプレス — ダイナミクスを殺す<br>間違い#6：すべてにリバーブ — 濁ったミックス",
        question: "最もよくある計画の間違いは？",
        options: ["詳細すぎる計画", "計画なし", "リファレンス使用"],
        correct: 1,
        solution: "計画なし = 混沌とした作業<br>詳細すぎる = 柔軟性喪失<br>リファレンス無視 = 主観的決定"
      },
      {
        title: "計画の柔軟性",
        body: "計画はガイドであり、教義ではありません<br>ミキシング中、新しい解決策を見つけるでしょう<br>時々計画は変更が必要です — それは普通です<br><br>要素が処理なしで良く聞こえる場合 — 触れないで<br>バランスがEQなしで機能する場合 — 追加しないで<br>計画は始めるのに役立ちますが、創造性を制限しません",
        question: "計画が機能しない場合どうする？",
        options: ["どんな代償を払っても計画に従う", "計画を結果に適応させる", "ミックスを放棄"],
        correct: 1,
        solution: "計画はガイドであり、教義ではありません<br>要素が良く聞こえる — 触れないで<br>計画は始めるのに役立ちますが、制限しません"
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
  const visuals = m04Visuals(lang);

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
      visual: visuals[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}
