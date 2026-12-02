// ============================================
// МОДУЛЬ 01: ДАННЫЕ НА ВСЕХ ЯЗЫКАХ
// ============================================

const MODULE01_DATA = {
  ru: {
    moduleName: "Модуль 01",
    moduleTitle: "Физика звука, слух и акустика",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "0 dBFS — это предел",
        body: "В цифровой среде (DAW) 0 dBFS — это абсолютный технический максимум<br>Любой сигнал, превышающий этот порог, обрезается по жесткому алгоритму<br>Это создает цифровой клиппинг — резкий треск и гармонические искажения<br><br>В отличие от аналогового оборудования, где перегрузка может звучать мягко и музыкально<br>Цифровая перегрузка всегда разрушительна<br>Даже кратковременный выход за 0 dBFS необратимо портит запись",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill"></div></div><div class="meter-markers"><span class="top">0 dB CLIP</span><span class="mid">-18 dB</span><span>-60 dB</span></div></div>`,
        question: "Что произойдет при превышении 0 dBFS?",
        options: ["Звук станет теплее", "Произойдет цифровой клиппинг", "DAW понизит громкость"],
        correct: 1,
        solution: "Никогда не допускай пиков выше 0 dBFS<br>Используй gain-плагины или trim на каждом треке<br>Если клиппинг уже произошел — перезапиши источник или используй деклипперы (iZotope RX De-clip)"
      },
      {
        title: "-18 dBFS и Headroom",
        body: "-18 dBFS соответствует отметке 0 VU на аналоговых приборах<br>Это калибровочная точка входа для корректной работы эмуляций<br>Отдельно существует понятие Headroom — запас до 0 dBFS<br><br>Инженеры мастеринга просят оставлять пики микса на уровне -6 dBFS<br>Это пространство необходимо для эквализации и компрессии на финальном этапе<br>Без риска цифрового клиппинга",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:70%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-18 dBFS</span><span class="mid">Калибровка</span><span></span></div></div>`,
        question: "Для чего нужен запас -6 dBFS до потолка?",
        options: ["Чтобы плагины работали громче", "Для обработки на этапе мастеринга", "Это требование стриминга"],
        correct: 1,
        solution: "Используй gain-плагин на каждом треке, чтобы пики не превышали -6 dBFS<br>Не путай с калибровкой -18 dBFS: первое — запас для мастера, второе — рабочая точка плагинов"
      },
      {
        title: "LUFS против dBFS",
        body: "dBFS показывает мгновенные пики сигнала<br>LUFS измеряет среднюю воспринимаемую громкость за время<br>Стриминговые платформы нормализуют треки именно по LUFS<br><br>Пики важны только для предотвращения клиппинга<br>Но субъективную громкость определяет именно средняя величина<br>Поэтому ориентируйся на LUFS при финальной проверке",
        visual: `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:80px;background:#FFD700;"></div><div class="g-bar" style="height:30px;background:#FFD700;opacity:0.5;"></div></div><div class="graph-name">dBFS</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:40px;background:#34C759;"></div><div class="g-bar" style="height:40px;background:#34C759;"></div></div><div class="graph-name">LUFS</div></div></div>`,
        question: "Какой параметр важнее для Spotify?",
        options: ["Пиковый уровень (dBFS)", "Средняя громкость (LUFS)", "Частота дискретизации"],
        correct: 1,
        solution: "Используй анализатор громкости (Youlean Loudness Meter)<br>Целься в -14 LUFS integrated для поп-музыки<br>Пики должны оставаться ниже -1 dBTP true peak"
      },
      {
        title: "Стандарты стриминга",
        body: "Spotify и YouTube нормализуют контент до -14 LUFS<br>Apple Music использует стандарт -16 LUFS<br>Эти значения являются ориентирами, а не жесткими лимитами<br><br>Если трек громче (-10 LUFS), платформа принудительно сделает его тише<br>Динамический диапазон при этом не восстановится<br>Трек просто станет тише, но сохранит артефакты компрессии",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">-14</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">-16</div><div class="plat-bar" style="height:60px;background:#FA243C;"></div><div class="plat-name">Apple</div></div></div>`,
        question: "Что сделает Spotify с треком -10 LUFS?",
        options: ["Оставит как есть", "Понизит до -14 LUFS", "Удалит трек"],
        correct: 1,
        solution: "Не гонись за максимальной громкостью на этапе сведения<br>Своди с запасом динамики<br>Финальную громкость отдай мастеринг-инженеру"
      },
      {
        title: "Усталость слуха",
        body: "Слуховые рецепторы устают после 2 часов непрерывной работы<br>Первыми теряют чувствительность клетки высоких частот<br>Мозг компенсирует потерю, и ты добавляешь яркость эквалайзером<br><br>Результат: утром микс звучит резко и неприятно<br>Это самая частая причина плохих решений в сведении<br>Всегда делай перерывы",
        visual: `<div class="timer-badge">2:00 часа</div>`,
        question: "Как бороться с усталостью слуха?",
        options: ["Громче включать мониторы", "Перерыв 10-15 минут каждый час", "Пить кофе"],
        correct: 1,
        solution: "Установи таймер: 50 минут работы, 10 минут тишины<br>Работай на умеренной громкости (75-80 дБ SPL)<br>Никогда не своди более 4 часов подряд"
      },
      {
        title: "Стоячие волны",
        body: "В необработанной комнате низкие частоты отражаются от стен<br>В углах бас всегда звучит громче и гулче<br>Это физическая особенность помещения, а не твоего микса<br><br>Если начнешь резать бас из-за этого — в другой комнате он будет тонким<br>Доверяй референсам больше, чем своему восприятию баса<br>Проверяй микс на разных системах",
        visual: `<div class="room-wrap"><div class="room-box"></div><div class="corner-glow tl"></div><div class="corner-glow tr"></div><div class="corner-glow bl"></div><div class="corner-glow br"></div></div>`,
        question: "Где бас звучит наиболее искаженно?",
        options: ["В центре", "В углах", "У двери"],
        correct: 1,
        solution: "Не принимай решений по басу в углу комнаты<br>Отойди от задней стены минимум на 1 метр<br>Лучшее решение: проверяй бас в наушниках и машине"
      },
      {
        title: "Комнатные моды",
        body: "Из-за интерференции некоторые частоты могут пропадать или усиливаться<br>Ты можешь ошибочно вырезать 200 Гц, потому что комната их скрывает<br>В другом помещении эти 200 Гц будут звучать нормально<br><br>Ты лечил симптом, а не причину<br>Используй визуальный анализатор для проверки АЧХ<br>Не трогай EQ на частотах провалов комнаты",
        visual: `<div class="mode-graph"><div class="mode-line"></div><div class="mode-dip"></div><div class="mode-label">200 Гц провал</div></div>`,
        question: "Почему нельзя верить всему, что слышишь?",
        options: ["Плохие колонки", "Комнатные моды", "Усталость слуха"],
        correct: 1,
        solution: "Используй розовый шум и спектроанализатор (SPAN)<br>Если видишь устойчивый провал — не трогай EQ на этой частоте<br>Доверяй визуальной информации в необработанной комнате"
      },
      {
        title: "Розовый шум как эталон",
        body: "Розовый шум имеет равную энергию на октаву<br>Это идеальный тестовый сигнал для оценки АЧХ помещения<br>Запусти его через мониторы и смотри на спектроанализатор<br><br>Выпирающие пики — моды усиления<br>Провалы — моды гашения<br>Не пытайся компенсировать их эквалайзером на мастере",
        visual: `<div class="pink-noise"><div class="noise-fill"></div><div class="noise-label">Pink Noise</div></div>`,
        question: "Какой сигнал лучше для проверки АЧХ?",
        options: ["Синус 1 кГц", "Розовый шум", "Белый шум"],
        correct: 1,
        solution: "Используй Voxengo SPAN или встроенный анализатор DAW<br>Сравни спектр с идеальной наклонной линией<br>Компенсация комнатных проблем эквалайзером усугубит ситуацию"
      },
      {
        title: "Моно — это правда",
        body: "В стерео можно скрыть проблемы фазы и маскировки<br>В моно всё становится очевидным<br>Если вокал пропадает в моно — у тебя фазовая проблема<br><br>Большинство телефонов и клубов играют в моно<br>Переключайся в моно каждые 15-20 минут<br>Особенно критично проверять стерео-эффекты и панорамирование",
        visual: `<div class="mono-pill">MONO</div>`,
        question: "Зачем проверять микс в моно?",
        options: ["Совместимость с телефонами", "Экономия батареи", "Это не нужно"],
        correct: 0,
        solution: "Если элемент пропадает в моно — проверь фазу<br>Уменьши ширину стерео-эффекта или измени панорамирование<br>Моно-совместимость — базовое требование профи"
      },
      {
        title: "Калибровка слуха",
        body: "Перед сведением включи профессиональный референс того же жанра<br>Послушай 1-2 минуты для калибровки мозга под правильный баланс<br>Без этого ты будешь сверяться со своими ошибками<br><br>Используй level-matched сравнение (Metric AB)<br>Сравнивай конкретные элементы: вокал, бас, ширина<br>Записывай наблюдения — это твоя дорожная карта",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "Что сделать первым делом перед сведением?",
        options: ["Крутить EQ", "Послушать референс", "Добавить компрессор"],
        correct: 1,
        solution: "Выбирай референсы того же жанра и настроения<br>Выравнивай громкость перед сравнением<br>Записывай наблюдения в заметки"
      },
      {
        title: "Динамический диапазон",
        body: "Разница между самым тихим и громким звуком в треке<br>Сведение — это искусство управления этим диапазоном<br>Слишком большой диапазон неудобен в шумной обстановке<br><br>Слишком маленький («кирпич») лишает музыку жизни<br>Используй компрессию осознанно<br>Параллельная компрессия добавляет плотность без уничтожения динамики",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Широкий</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Сжатый</div></div></div>`,
        question: "Что происходит при уменьшении динамики?",
        options: ["Звучит естественнее", "Становится громче, но теряет живость", "Исчезают высокие"],
        correct: 1,
        solution: "Медленная атака сохраняет транзиенты<br>Clip gain перед компрессором выравнивает уровни слов<br>Всегда оставляй немного динамики — плоский сигнал утомляет"
      },
      {
        title: "Фаза: Основы",
        body: "Когда две волны совпадают пиками — они усиливаются<br>Когда пик попадает на впадину (180°) — они гасят друг друга<br>Полная противофаза дает абсолютную тишину<br><br>Частичная противофаза вызывает потерю частот<br>Это одна из самых коварных проблем в записи<br>Всегда проверяй фазу при записи на два микрофона",
        visual: `<div class="phase-wrap"><div class="phase-row"><span class="phase-label">В фазе</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#34C759" fill="none" stroke-width="2"/></svg></div></div><div class="phase-row"><span class="phase-label">Против фазы</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#8E8E93" fill="none" stroke-width="2" opacity="0.3"/><path d="M0 15 Q25 30, 50 15 Q75 0, 100 15 Q125 30, 150 15 Q175 0, 200 15" stroke="#FF3B30" fill="none" stroke-width="2"/></svg></div></div></div>`,
        question: "Что будет, если сложить две волны, одна перевернута на 180°?",
        options: ["Станет громче", "Звук исчезнет", "Появится эхо"],
        correct: 1,
        solution: "Нажми кнопку invert phase и выбери вариант с большим басом<br>Используй корреляционный метр: значение должно быть ближе к +1<br>Для исправления используй Little Labs IBP или сдвиг сэмплов"
      },
      {
        title: "Цифровая тишина",
        body: "В аналоге полной тишины не бывает (шум ленты, гул)<br>В цифре тишина — это математический ноль<br>Это позволяет делать идеально чистые паузы и резкие старты<br><br>Используй это как художественный прием<br>Обрезай хвосты реверберации для четких пауз<br>Контраст между тишиной и звуком — мощный драматургический инструмент",
        visual: `<div class="silence-wrap"><div class="silence-line"></div><div class="silence-cut"></div><div class="silence-flat"></div></div>`,
        question: "В чем преимущество цифровой тишины?",
        options: ["Теплее звучит", "Абсолютная чистота в паузах", "Меньше места"],
        correct: 1,
        solution: "Применяй noise gate аккуратно — агрессивные настройки создают обрывы<br>Если хочешь тепло — используй легкую сатурацию на мастере<br>Контраст тишины и звука — мощный инструмент"
      }
    ]
  },
  en: {
    moduleName: "Module 01",
    moduleTitle: "Sound Physics, Hearing and Acoustics",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "0 dBFS is the limit",
        body: "In a digital environment (DAW), 0 dBFS is the absolute technical maximum<br>Any signal exceeding this threshold is clipped by a hard algorithm<br>This creates digital clipping — harsh crackle and harmonic distortion<br><br>Unlike analog equipment, where overload can sound soft and musical<br>Digital overload is always destructive<br>Even a brief excursion above 0 dBFS irreversibly damages the recording",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill"></div></div><div class="meter-markers"><span class="top">0 dB CLIP</span><span class="mid">-18 dB</span><span>-60 dB</span></div></div>`,
        question: "What happens when you exceed 0 dBFS?",
        options: ["The sound becomes warmer", "Digital clipping occurs", "The DAW lowers the volume"],
        correct: 1,
        solution: "Never allow peaks above 0 dBFS<br>Use gain plugins or trim on each track<br>If clipping has already occurred — re-record the source or use de-clippers (iZotope RX De-clip)"
      },
      {
        title: "-18 dBFS and Headroom",
        body: "-18 dBFS corresponds to the 0 VU mark on analog meters<br>This is the calibration entry point for correct emulation operation<br>There is also the concept of Headroom — the margin to 0 dBFS<br><br>Mastering engineers ask to leave mix peaks at -6 dBFS<br>This space is necessary for EQ and compression at the final stage<br>Without the risk of digital clipping",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:70%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-18 dBFS</span><span class="mid">Calibration</span><span></span></div></div>`,
        question: "Why do you need -6 dBFS headroom to the ceiling?",
        options: ["So plugins work louder", "For processing at the mastering stage", "It's a streaming requirement"],
        correct: 1,
        solution: "Use a gain plugin on each track so peaks don't exceed -6 dBFS<br>Don't confuse with -18 dBFS calibration: the first is headroom for mastering, the second is the plugins' working point"
      },
      {
        title: "LUFS vs dBFS",
        body: "dBFS shows instantaneous signal peaks<br>LUFS measures average perceived loudness over time<br>Streaming platforms normalize tracks specifically by LUFS<br><br>Peaks are only important to prevent clipping<br>But subjective loudness is determined by the average value<br>Therefore, focus on LUFS during final checking",
        visual: `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:80px;background:#FFD700;"></div><div class="g-bar" style="height:30px;background:#FFD700;opacity:0.5;"></div></div><div class="graph-name">dBFS</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:40px;background:#34C759;"></div><div class="g-bar" style="height:40px;background:#34C759;"></div></div><div class="graph-name">LUFS</div></div></div>`,
        question: "Which parameter is more important for Spotify?",
        options: ["Peak level (dBFS)", "Average loudness (LUFS)", "Sampling rate"],
        correct: 1,
        solution: "Use a loudness analyzer (Youlean Loudness Meter)<br>Aim for -14 LUFS integrated for pop music<br>Peaks should stay below -1 dBTP true peak"
      },
      {
        title: "Streaming Standards",
        body: "Spotify and YouTube normalize content to -14 LUFS<br>Apple Music uses the -16 LUFS standard<br>These values are guidelines, not hard limits<br><br>If a track is louder (-10 LUFS), the platform will forcibly make it quieter<br>The dynamic range will not be restored<br>The track will just become quieter, but retain compression artifacts",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">-14</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">-16</div><div class="plat-bar" style="height:60px;background:#FA243C;"></div><div class="plat-name">Apple</div></div></div>`,
        question: "What will Spotify do with a -10 LUFS track?",
        options: ["Leave it as is", "Lower it to -14 LUFS", "Delete the track"],
        correct: 1,
        solution: "Don't chase maximum loudness at the mixing stage<br>Mix with dynamic range headroom<br>Give the final loudness to the mastering engineer"
      },
      {
        title: "Ear Fatigue",
        body: "Auditory receptors tire after 2 hours of continuous work<br>High-frequency cells lose sensitivity first<br>The brain compensates for the loss, and you add brightness with EQ<br><br>Result: in the morning the mix sounds harsh and unpleasant<br>This is the most common cause of bad mixing decisions<br>Always take breaks",
        visual: `<div class="timer-badge">2:00 hours</div>`,
        question: "How to deal with ear fatigue?",
        options: ["Turn monitors up louder", "10-15 min break every hour", "Drink coffee"],
        correct: 1,
        solution: "Set a timer: 50 minutes work, 10 minutes silence<br>Work at moderate volume (75-80 dB SPL)<br>Never mix for more than 4 hours straight"
      },
      {
        title: "Standing Waves",
        body: "In an untreated room, low frequencies reflect off the walls<br>Bass always sounds louder and boomier in corners<br>This is a physical feature of the room, not your mix<br><br>If you start cutting bass because of this — it will be thin in another room<br>Trust references more than your perception of bass<br>Check the mix on different systems",
        visual: `<div class="room-wrap"><div class="room-box"></div><div class="corner-glow tl"></div><div class="corner-glow tr"></div><div class="corner-glow bl"></div><div class="corner-glow br"></div></div>`,
        question: "Where does bass sound most distorted?",
        options: ["In the center", "In the corners", "By the door"],
        correct: 1,
        solution: "Don't make bass decisions in the corner of the room<br>Move at least 1 meter from the back wall<br>Best solution: check bass in headphones and in the car"
      },
      {
        title: "Room Modes",
        body: "Due to interference, some frequencies may disappear or be amplified<br>You might mistakenly cut 200 Hz because the room hides them<br>In another room, these 200 Hz will sound normal<br><br>You treated the symptom, not the cause<br>Use a visual analyzer to check frequency response<br>Don't touch EQ at room dip frequencies",
        visual: `<div class="mode-graph"><div class="mode-line"></div><div class="mode-dip"></div><div class="mode-label">200 Hz dip</div></div>`,
        question: "Why can't you trust everything you hear?",
        options: ["Bad speakers", "Room modes", "Ear fatigue"],
        correct: 1,
        solution: "Use pink noise and a spectrum analyzer (SPAN)<br>If you see a persistent dip — don't touch EQ at that frequency<br>Trust visual information in an untreated room"
      },
      {
        title: "Pink Noise as a Reference",
        body: "Pink noise has equal energy per octave<br>This is the ideal test signal for evaluating room frequency response<br>Run it through monitors and look at the spectrum analyzer<br><br>Protruding peaks — reinforcement modes<br>Dips — cancellation modes<br>Don't try to compensate for them with EQ on the master",
        visual: `<div class="pink-noise"><div class="noise-fill"></div><div class="noise-label">Pink Noise</div></div>`,
        question: "Which signal is better for checking frequency response?",
        options: ["1 kHz sine", "Pink noise", "White noise"],
        correct: 1,
        solution: "Use Voxengo SPAN or the DAW's built-in analyzer<br>Compare the spectrum to an ideal sloped line<br>Compensating room problems with EQ will make things worse"
      },
      {
        title: "Mono is the truth",
        body: "In stereo, you can hide phase and masking problems<br>In mono, everything becomes obvious<br>If the vocal disappears in mono — you have a phase problem<br><br>Most phones and clubs play in mono<br>Switch to mono every 15-20 minutes<br>It's especially critical to check stereo effects and panning",
        visual: `<div class="mono-pill">MONO</div>`,
        question: "Why check the mix in mono?",
        options: ["Compatibility with phones", "Battery saving", "It's not needed"],
        correct: 0,
        solution: "If an element disappears in mono — check the phase<br>Reduce the width of the stereo effect or change panning<br>Mono compatibility is a basic professional requirement"
      },
      {
        title: "Ear Calibration",
        body: "Before mixing, turn on a professional reference of the same genre<br>Listen for 1-2 minutes to calibrate your brain to the right balance<br>Without this, you'll compare yourself to your own mistakes<br><br>Use level-matched comparison (Metric AB)<br>Compare specific elements: vocal, bass, width<br>Write down observations — this is your roadmap",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "What to do first before mixing?",
        options: ["Tweak EQ", "Listen to a reference", "Add a compressor"],
        correct: 1,
        solution: "Choose references of the same genre and mood<br>Match volume before comparing<br>Write down observations in notes"
      },
      {
        title: "Dynamic Range",
        body: "The difference between the quietest and loudest sound in a track<br>Mixing is the art of managing this range<br>Too large a range is inconvenient in a noisy environment<br><br>Too small a range (\"brick\") deprives music of life<br>Use compression consciously<br>Parallel compression adds density without destroying dynamics",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Wide</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Compressed</div></div></div>`,
        question: "What happens when you reduce dynamics?",
        options: ["Sounds more natural", "Becomes louder but loses life", "Highs disappear"],
        correct: 1,
        solution: "Slow attack preserves transients<br>Clip gain before the compressor evens out word levels<br>Always leave some dynamics — a flat signal is tiring"
      },
      {
        title: "Phase: Basics",
        body: "When two waves match in peaks — they reinforce each other<br>When a peak hits a trough (180°) — they cancel each other<br>Full anti-phase gives absolute silence<br><br>Partial anti-phase causes frequency loss<br>This is one of the most insidious problems in recording<br>Always check phase when recording with two microphones",
        visual: `<div class="phase-wrap"><div class="phase-row"><span class="phase-label">In phase</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#34C759" fill="none" stroke-width="2"/></svg></div></div><div class="phase-row"><span class="phase-label">Out of phase</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#8E8E93" fill="none" stroke-width="2" opacity="0.3"/><path d="M0 15 Q25 30, 50 15 Q75 0, 100 15 Q125 30, 150 15 Q175 0, 200 15" stroke="#FF3B30" fill="none" stroke-width="2"/></svg></div></div></div>`,
        question: "What happens if you add two waves, one flipped 180°?",
        options: ["It gets louder", "The sound disappears", "An echo appears"],
        correct: 1,
        solution: "Press the invert phase button and choose the version with more bass<br>Use a correlation meter: the value should be closer to +1<br>To fix, use Little Labs IBP or sample shifting"
      },
      {
        title: "Digital Silence",
        body: "In analog, there is no complete silence (tape noise, hum)<br>In digital, silence is mathematical zero<br>This allows perfectly clean pauses and sharp starts<br><br>Use this as an artistic technique<br>Cut reverb tails for clear pauses<br>The contrast between silence and sound is a powerful dramatic tool",
        visual: `<div class="silence-wrap"><div class="silence-line"></div><div class="silence-cut"></div><div class="silence-flat"></div></div>`,
        question: "What is the advantage of digital silence?",
        options: ["Sounds warmer", "Absolute cleanliness in pauses", "Takes less space"],
        correct: 1,
        solution: "Apply noise gate carefully — aggressive settings create cuts<br>If you want warmth — use light saturation on the master<br>The contrast of silence and sound is a powerful tool"
      }
    ]
  },
  es: {
    moduleName: "Módulo 01",
    moduleTitle: "Física del sonido, audición y acústica",
    completeTitle: "Módulo completado",
    completeText: "¡Buen trabajo! Vuelve al mapa del curso.",
    backText: "Volver al mapa del curso",
    nextBtn: "Siguiente",
    solutionLabel: "Solución",
    cards: [
      {
        title: "0 dBFS es el límite",
        body: "En un entorno digital (DAW), 0 dBFS es el máximo técnico absoluto<br>Cualquier señal que supere este umbral se recorta con un algoritmo rígido<br>Esto crea clipping digital — chasquidos ásperos y distorsión armónica<br><br>A diferencia del equipo analógico, donde la sobrecarga puede sonar suave y musical<br>La sobrecarga digital siempre es destructiva<br>Incluso una breve excursión por encima de 0 dBFS daña irreversiblemente la grabación",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill"></div></div><div class="meter-markers"><span class="top">0 dB CLIP</span><span class="mid">-18 dB</span><span>-60 dB</span></div></div>`,
        question: "¿Qué sucede al superar 0 dBFS?",
        options: ["El sonido se vuelve más cálido", "Ocurre clipping digital", "El DAW baja el volumen"],
        correct: 1,
        solution: "Nunca permitas picos por encima de 0 dBFS<br>Usa plugins de ganancia o trim en cada pista<br>Si ya ocurrió clipping — re-graba la fuente o usa de-clippers (iZotope RX De-clip)"
      },
      {
        title: "-18 dBFS y Headroom",
        body: "-18 dBFS corresponde a la marca 0 VU en medidores analógicos<br>Este es el punto de entrada de calibración para el correcto funcionamiento de emulaciones<br>También existe el concepto de Headroom — el margen hasta 0 dBFS<br><br>Los ingenieros de mastering piden dejar los picos del mix en -6 dBFS<br>Este espacio es necesario para EQ y compresión en la etapa final<br>Sin riesgo de clipping digital",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:70%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-18 dBFS</span><span class="mid">Calibración</span><span></span></div></div>`,
        question: "¿Para qué necesitas headroom de -6 dBFS hasta el techo?",
        options: ["Para que los plugins funcionen más fuerte", "Para procesamiento en la etapa de mastering", "Es un requisito de streaming"],
        correct: 1,
        solution: "Usa un plugin de ganancia en cada pista para que los picos no superen -6 dBFS<br>No confundas con calibración -18 dBFS: el primero es headroom para mastering, el segundo es el punto de trabajo de los plugins"
      },
      {
        title: "LUFS vs dBFS",
        body: "dBFS muestra picos instantáneos de la señal<br>LUFS mide el volumen promedio percibido en el tiempo<br>Las plataformas de streaming normalizan pistas específicamente por LUFS<br><br>Los picos solo son importantes para prevenir clipping<br>Pero el volumen subjetivo lo determina el valor promedio<br>Por lo tanto, enfócate en LUFS durante la verificación final",
        visual: `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:80px;background:#FFD700;"></div><div class="g-bar" style="height:30px;background:#FFD700;opacity:0.5;"></div></div><div class="graph-name">dBFS</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:40px;background:#34C759;"></div><div class="g-bar" style="height:40px;background:#34C759;"></div></div><div class="graph-name">LUFS</div></div></div>`,
        question: "¿Qué parámetro es más importante para Spotify?",
        options: ["Nivel de pico (dBFS)", "Volumen promedio (LUFS)", "Frecuencia de muestreo"],
        correct: 1,
        solution: "Usa un analizador de volumen (Youlean Loudness Meter)<br>Apunta a -14 LUFS integrated para música pop<br>Los picos deben mantenerse por debajo de -1 dBTP true peak"
      },
      {
        title: "Estándares de streaming",
        body: "Spotify y YouTube normalizan el contenido a -14 LUFS<br>Apple Music usa el estándar -16 LUFS<br>Estos valores son guías, no límites rígidos<br><br>Si una pista es más fuerte (-10 LUFS), la plataforma la hará más silenciosa por la fuerza<br>El rango dinámico no se restaurará<br>La pista simplemente se volverá más silenciosa, pero conservará artefactos de compresión",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">-14</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">-16</div><div class="plat-bar" style="height:60px;background:#FA243C;"></div><div class="plat-name">Apple</div></div></div>`,
        question: "¿Qué hará Spotify con una pista de -10 LUFS?",
        options: ["Dejarla como está", "Bajarla a -14 LUFS", "Eliminar la pista"],
        correct: 1,
        solution: "No persigas el volumen máximo en la etapa de mezcla<br>Mezcla con headroom de rango dinámico<br>Da el volumen final al ingeniero de mastering"
      },
      {
        title: "Fatiga auditiva",
        body: "Los receptores auditivos se cansan después de 2 horas de trabajo continuo<br>Las células de alta frecuencia pierden sensibilidad primero<br>El cerebro compensa la pérdida, y añades brillo con EQ<br><br>Resultado: por la mañana la mezcla suena áspera y desagradable<br>Esta es la causa más común de malas decisiones de mezcla<br>Siempre haz pausas",
        visual: `<div class="timer-badge">2:00 horas</div>`,
        question: "¿Cómo lidiar con la fatiga auditiva?",
        options: ["Subir más los monitores", "Pausa de 10-15 min cada hora", "Beber café"],
        correct: 1,
        solution: "Configura un temporizador: 50 minutos de trabajo, 10 minutos de silencio<br>Trabaja a volumen moderado (75-80 dB SPL)<br>Nunca mezcles más de 4 horas seguidas"
      },
      {
        title: "Ondas estacionarias",
        body: "En una sala no tratada, las bajas frecuencias se reflejan en las paredes<br>El bajo siempre suena más fuerte y retumbante en las esquinas<br>Esta es una característica física de la sala, no de tu mezcla<br><br>Si empiezas a cortar el bajo por esto — será delgado en otra sala<br>Confía más en las referencias que en tu percepción del bajo<br>Verifica la mezcla en diferentes sistemas",
        visual: `<div class="room-wrap"><div class="room-box"></div><div class="corner-glow tl"></div><div class="corner-glow tr"></div><div class="corner-glow bl"></div><div class="corner-glow br"></div></div>`,
        question: "¿Dónde suena más distorsionado el bajo?",
        options: ["En el centro", "En las esquinas", "Junto a la puerta"],
        correct: 1,
        solution: "No tomes decisiones de bajo en la esquina de la sala<br>Aléjate al menos 1 metro de la pared trasera<br>Mejor solución: verifica el bajo en auriculares y en el coche"
      },
      {
        title: "Modos de sala",
        body: "Debido a la interferencia, algunas frecuencias pueden desaparecer o amplificarse<br>Puedes cortar erróneamente 200 Hz porque la sala los oculta<br>En otra sala, estos 200 Hz sonarán normales<br><br>Trataste el síntoma, no la causa<br>Usa un analizador visual para verificar la respuesta de frecuencia<br>No toques el EQ en las frecuencias de los dips de la sala",
        visual: `<div class="mode-graph"><div class="mode-line"></div><div class="mode-dip"></div><div class="mode-label">Dip 200 Hz</div></div>`,
        question: "¿Por qué no puedes confiar en todo lo que escuchas?",
        options: ["Malos altavoces", "Modos de sala", "Fatiga auditiva"],
        correct: 1,
        solution: "Usa ruido rosa y un analizador de espectro (SPAN)<br>Si ves un dip persistente — no toques el EQ en esa frecuencia<br>Confía en la información visual en una sala no tratada"
      },
      {
        title: "Ruido rosa como referencia",
        body: "El ruido rosa tiene igual energía por octava<br>Esta es la señal de prueba ideal para evaluar la respuesta de frecuencia de la sala<br>Reprodúcelo a través de monitores y mira el analizador de espectro<br><br>Picos salientes — modos de refuerzo<br>Dips — modos de cancelación<br>No intentes compensarlos con EQ en el master",
        visual: `<div class="pink-noise"><div class="noise-fill"></div><div class="noise-label">Ruido Rosa</div></div>`,
        question: "¿Qué señal es mejor para verificar la respuesta de frecuencia?",
        options: ["Seno de 1 kHz", "Ruido rosa", "Ruido blanco"],
        correct: 1,
        solution: "Usa Voxengo SPAN o el analizador integrado del DAW<br>Compara el espectro con una línea inclinada ideal<br>Compensar problemas de sala con EQ empeorará las cosas"
      },
      {
        title: "Mono es la verdad",
        body: "En estéreo puedes ocultar problemas de fase y enmascaramiento<br>En mono, todo se vuelve obvio<br>Si el vocal desaparece en mono — tienes un problema de fase<br><br>La mayoría de teléfonos y clubes reproducen en mono<br>Cambia a mono cada 15-20 minutos<br>Es especialmente crítico verificar efectos estéreo y panorámica",
        visual: `<div class="mono-pill">MONO</div>`,
        question: "¿Por qué verificar la mezcla en mono?",
        options: ["Compatibilidad con teléfonos", "Ahorro de batería", "No es necesario"],
        correct: 0,
        solution: "Si un elemento desaparece en mono — verifica la fase<br>Reduce el ancho del efecto estéreo o cambia la panorámica<br>La compatibilidad mono es un requisito básico profesional"
      },
      {
        title: "Calibración auditiva",
        body: "Antes de mezclar, enciende una referencia profesional del mismo género<br>Escucha 1-2 minutos para calibrar tu cerebro al equilibrio correcto<br>Sin esto, te compararás con tus propios errores<br><br>Usa comparación con nivel igualado (Metric AB)<br>Compara elementos específicos: vocal, bajo, ancho<br>Anota observaciones — esta es tu hoja de ruta",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "¿Qué hacer primero antes de mezclar?",
        options: ["Tocar el EQ", "Escuchar una referencia", "Añadir un compresor"],
        correct: 1,
        solution: "Elige referencias del mismo género y estado de ánimo<br>Iguala el volumen antes de comparar<br>Anota observaciones en notas"
      },
      {
        title: "Rango dinámico",
        body: "La diferencia entre el sonido más silencioso y el más fuerte en una pista<br>Mezclar es el arte de gestionar este rango<br>Un rango demasiado grande es incómodo en un entorno ruidoso<br><br>Un rango demasiado pequeño (\"ladrillo\") priva a la música de vida<br>Usa la compresión conscientemente<br>La compresión paralela añade densidad sin destruir la dinámica",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Amplio</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Comprimido</div></div></div>`,
        question: "¿Qué sucede al reducir la dinámica?",
        options: ["Suena más natural", "Se vuelve más fuerte pero pierde vida", "Desaparecen los agudos"],
        correct: 1,
        solution: "Ataque lento preserva transitorios<br>Clip gain antes del compresor nivela los niveles de palabras<br>Siempre deja algo de dinámica — una señal plana cansa"
      },
      {
        title: "Fase: Conceptos básicos",
        body: "Cuando dos ondas coinciden en picos — se refuerzan<br>Cuando un pico cae en un valle (180°) — se cancelan<br>La anti-fase completa da silencio absoluto<br><br>La anti-fase parcial causa pérdida de frecuencia<br>Este es uno de los problemas más insidiosos en la grabación<br>Siempre verifica la fase al grabar con dos micrófonos",
        visual: `<div class="phase-wrap"><div class="phase-row"><span class="phase-label">En fase</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#34C759" fill="none" stroke-width="2"/></svg></div></div><div class="phase-row"><span class="phase-label">Fuera de fase</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#8E8E93" fill="none" stroke-width="2" opacity="0.3"/><path d="M0 15 Q25 30, 50 15 Q75 0, 100 15 Q125 30, 150 15 Q175 0, 200 15" stroke="#FF3B30" fill="none" stroke-width="2"/></svg></div></div></div>`,
        question: "¿Qué pasa si sumas dos ondas, una invertida 180°?",
        options: ["Se vuelve más fuerte", "El sonido desaparece", "Aparece un eco"],
        correct: 1,
        solution: "Presiona el botón invert phase y elige la versión con más bajo<br>Usa un medidor de correlación: el valor debe estar más cerca de +1<br>Para corregir, usa Little Labs IBP o desplazamiento de samples"
      },
      {
        title: "Silencio digital",
        body: "En analógico no hay silencio completo (ruido de cinta, zumbido)<br>En digital, el silencio es cero matemático<br>Esto permite pausas perfectamente limpias e inicios nítidos<br><br>Úsalo como técnica artística<br>Corta las colas de reverberación para pausas claras<br>El contraste entre silencio y sonido es una poderosa herramienta dramática",
        visual: `<div class="silence-wrap"><div class="silence-line"></div><div class="silence-cut"></div><div class="silence-flat"></div></div>`,
        question: "¿Cuál es la ventaja del silencio digital?",
        options: ["Suena más cálido", "Limpieza absoluta en las pausas", "Ocupa menos espacio"],
        correct: 1,
        solution: "Aplica noise gate con cuidado — configuraciones agresivas crean cortes<br>Si quieres calidez — usa saturación ligera en el master<br>El contraste de silencio y sonido es una herramienta poderosa"
      }
    ]
  },
  ja: {
    moduleName: "モジュール 01",
    moduleTitle: "音の物理、聴覚、音響学",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "0 dBFS が限界",
        body: "デジタル環境（DAW）では、0 dBFS が絶対的な技術的最大値です<br>この閾値を超える信号は、ハードアルゴリズムによってクリップされます<br>これによりデジタルクリッピングが発生し、 harsh なノイズと高調波歪みが生じます<br><br>アナログ機器ではオーバーロードが柔らかく音楽的に聞こえることがあります<br>デジタルオーバーロードは常に破壊的です<br>0 dBFS を少しでも超えると、録音は不可逆的に損なわれます",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill"></div></div><div class="meter-markers"><span class="top">0 dB CLIP</span><span class="mid">-18 dB</span><span>-60 dB</span></div></div>`,
        question: "0 dBFS を超えると何が起こりますか？",
        options: ["音が温かくなる", "デジタルクリッピングが発生する", "DAW が音量を下げる"],
        correct: 1,
        solution: "0 dBFS を超えるピークを絶対に許さない<br>各トラックにゲインプラグインまたはトリムを使用<br>クリッピングがすでに発生した場合は、ソースを再録音するか、デクリッパー（iZotope RX De-clip）を使用"
      },
      {
        title: "-18 dBFS とヘッドルーム",
        body: "-18 dBFS はアナログメーターの 0 VU マークに対応します<br>これはエミュレーションの正しい動作のためのキャリブレーションエントリーポイントです<br>ヘッドルームという概念もあります — 0 dBFS までのマージンです<br><br>マスタリングエンジニアはミックスのピークを -6 dBFS に残すよう求めます<br>このスペースは、最終段階での EQ とコンプレッションに必要です<br>デジタルクリッピングのリスクなしに",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:70%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-18 dBFS</span><span class="mid">キャリブレーション</span><span></span></div></div>`,
        question: "天井までの -6 dBFS ヘッドルームはなぜ必要ですか？",
        options: ["プラグインをより大きく動作させるため", "マスタリング段階での処理のため", "ストリーミングの要件"],
        correct: 1,
        solution: "各トラックにゲインプラグインを使用し、ピークが -6 dBFS を超えないように<br>-18 dBFS キャリブレーションと混同しないでください：前者はマスタリング用のヘッドルーム、後者はプラグインの作業点"
      },
      {
        title: "LUFS 対 dBFS",
        body: "dBFS は瞬間的な信号ピークを示します<br>LUFS は時間あたりの平均知覚音量を測定します<br>ストリーミングプラットフォームは特に LUFS によってトラックを正規化します<br><br>ピークはクリッピング防止にのみ重要です<br>しかし主観的な音量は平均値によって決定されます<br>したがって、最終チェック時には LUFS に焦点を当ててください",
        visual: `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:80px;background:#FFD700;"></div><div class="g-bar" style="height:30px;background:#FFD700;opacity:0.5;"></div></div><div class="graph-name">dBFS</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:40px;background:#34C759;"></div><div class="g-bar" style="height:40px;background:#34C759;"></div></div><div class="graph-name">LUFS</div></div></div>`,
        question: "Spotify にとってどのパラメータがより重要ですか？",
        options: ["ピークレベル（dBFS）", "平均音量（LUFS）", "サンプリングレート"],
        correct: 1,
        solution: "ラウドネスアナライザー（Youlean Loudness Meter）を使用<br>ポップミュージックには -14 LUFS integrated を目指す<br>ピークは -1 dBTP true peak 以下に保つ"
      },
      {
        title: "ストリーミング標準",
        body: "Spotify と YouTube はコンテンツを -14 LUFS に正規化します<br>Apple Music は -16 LUFS 標準を使用します<br>これらの値はガイドラインであり、ハードリミットではありません<br><br>トラックがより大きい場合（-10 LUFS）、プラットフォームは強制的にそれを静かにします<br>ダイナミックレンジは復元されません<br>トラックは単に静かくなりますが、コンプレッションアーティファクトは保持されます",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">-14</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">-16</div><div class="plat-bar" style="height:60px;background:#FA243C;"></div><div class="plat-name">Apple</div></div></div>`,
        question: "Spotify は -10 LUFS のトラックをどうしますか？",
        options: ["そのままにする", "-14 LUFS に下げる", "トラックを削除する"],
        correct: 1,
        solution: "ミキシング段階で最大音量を追求しない<br>ダイナミックレンジのヘッドルームを持ってミックスする<br>最終音量はマスタリングエンジニアに任せる"
      },
      {
        title: "聴覚疲労",
        body: "聴覚受容体は 2 時間の連続作業後に疲れます<br>高周波細胞が最初に感度を失います<br>脳は損失を補償し、EQ で明るさを追加します<br><br>結果：朝にはミックスが harsh で不快に聞こえます<br>これはミキシングの悪い決定の最も一般的な原因です<br>常に休憩を取ってください",
        visual: `<div class="timer-badge">2:00 時間</div>`,
        question: "聴覚疲労にどう対処しますか？",
        options: ["モニターをより大きくする", "1 時間ごとに 10-15 分の休憩", "コーヒーを飲む"],
        correct: 1,
        solution: "タイマーを設定：50 分作業、10 分静寂<br>適度な音量（75-80 dB SPL）で作業<br>4 時間以上連続でミックスしない"
      },
      {
        title: "定在波",
        body: "未処理の部屋では、低周波が壁から反射します<br>ベースは常に角でより大きく響きます<br>これは部屋の物理的特性であり、ミックスではありません<br><br>このためにベースをカットし始めると、別の部屋では薄くなります<br>ベースの知覚よりもリファレンスを信頼してください<br>異なるシステムでミックスを確認してください",
        visual: `<div class="room-wrap"><div class="room-box"></div><div class="corner-glow tl"></div><div class="corner-glow tr"></div><div class="corner-glow bl"></div><div class="corner-glow br"></div></div>`,
        question: "ベースが最も歪んで聞こえるのはどこですか？",
        options: ["中央", "角", "ドアの近く"],
        correct: 1,
        solution: "部屋の角でベースの決定をしない<br>背面の壁から少なくとも 1 メートル離れる<br>最善の解決策：ヘッドフォンと車でベースを確認"
      },
      {
        title: "ルームモード",
        body: "干渉により、一部の周波数が消えたり増幅されたりする可能性があります<br>部屋が隠しているため、誤って 200 Hz をカットする可能性があります<br>別の部屋では、これらの 200 Hz は正常に聞こえます<br><br>あなたは原因ではなく症状を治療しました<br>視覚アナライザーを使用して周波数応答を確認してください<br>ルームディップ周波数で EQ に触れないでください",
        visual: `<div class="mode-graph"><div class="mode-line"></div><div class="mode-dip"></div><div class="mode-label">200 Hz ディップ</div></div>`,
        question: "なぜ聞くものすべてを信頼できないのですか？",
        options: ["悪いスピーカー", "ルームモード", "聴覚疲労"],
        correct: 1,
        solution: "ピンクノイズとスペクトラムアナライザー（SPAN）を使用<br>持続的なディップが見える場合は、その周波数で EQ に触れない<br>未処理の部屋では視覚情報を信頼する"
      },
      {
        title: "リファレンスとしてのピンクノイズ",
        body: "ピンクノイズはオクターブあたり等しいエネルギーを持ちます<br>これは部屋の周波数応答を評価するための理想的なテスト信号です<br>モニターを通じて再生し、スペクトラムアナライザーを見てください<br><br>突出したピーク — 増強モード<br>ディップ — キャンセレーションモード<br>マスターで EQ によって補償しようとしないでください",
        visual: `<div class="pink-noise"><div class="noise-fill"></div><div class="noise-label">ピンクノイズ</div></div>`,
        question: "周波数応答を確認するのにどの信号が適していますか？",
        options: ["1 kHz サイン", "ピンクノイズ", "ホワイトノイズ"],
        correct: 1,
        solution: "Voxengo SPAN または DAW 内蔵アナライザーを使用<br>スペクトラムを理想的な傾斜線と比較<br>部屋の問題を EQ で補償すると悪化します"
      },
      {
        title: "モノが真実",
        body: "ステレオでは、位相とマスキングの問題を隠すことができます<br>モノでは、すべてが明らかになります<br>ボーカルがモノで消える場合 — 位相の問題があります<br><br>ほとんどの電話とクラブはモノで再生します<br>15-20 分ごとにモノに切り替えてください<br>ステレオエフェクトとパンニングを確認することが特に重要です",
        visual: `<div class="mono-pill">MONO</div>`,
        question: "なぜミックスをモノで確認するのですか？",
        options: ["電話との互換性", "バッテリー節約", "必要ない"],
        correct: 0,
        solution: "要素がモノで消える場合 — 位相を確認<br>ステレオエフェクトの幅を減らすか、パンニングを変更<br>モノ互換性は基本的なプロ要件"
      },
      {
        title: "聴覚キャリブレーション",
        body: "ミキシング前に、同じジャンルのプロフェッショナルなリファレンスをオンにします<br>正しいバランスに脳をキャリブレーションするために 1-2 分間聞いてください<br>これなしでは、自分のエラーと比較することになります<br><br>レベルマッチ比較（Metric AB）を使用<br>特定の要素を比較：ボーカル、ベース、幅<br>観察を記録 — これがあなたのロードマップです",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "ミキシング前に最初に何をすべきですか？",
        options: ["EQ をいじる", "リファレンスを聞く", "コンプレッサーを追加"],
        correct: 1,
        solution: "同じジャンルとムードのリファレンスを選択<br>比較前に音量を合わせる<br>観察をノートに記録"
      },
      {
        title: "ダイナミックレンジ",
        body: "トラック内の最も静かな音と最も大きい音の差<br>ミキシングはこのレンジを管理する芸術です<br>大きすぎるレンジは騒がしい環境で不便です<br><br>小さすぎるレンジ（「レンガ」）は音楽から生命を奪います<br>意識的にコンプレッションを使用<br>パラレルコンプレッションは、ダイナミクスを破壊せずに密度を追加します",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">広い</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">圧縮</div></div></div>`,
        question: "ダイナミクスを減らすと何が起こりますか？",
        options: ["より自然に聞こえる", "より大きくなるが生命を失う", "高域が消える"],
        correct: 1,
        solution: "スローアタックはトランジェントを保持<br>コンプレッサー前のクリップゲインは単語レベルを均一化<br>常に少しのダイナミクスを残す — フラットな信号は疲れる"
      },
      {
        title: "位相：基本",
        body: "2 つの波がピークで一致するとき — それらは強化されます<br>ピークが谷（180°）に当たるとき — それらは互いに打ち消します<br>完全な逆位相は絶対的な静寂を与えます<br><br>部分的な逆位相は周波数損失を引き起こします<br>これは録音の最も厄介な問題の 1 つです<br>2 つのマイクで録音するときは常に位相を確認してください",
        visual: `<div class="phase-wrap"><div class="phase-row"><span class="phase-label">位相一致</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#34C759" fill="none" stroke-width="2"/></svg></div></div><div class="phase-row"><span class="phase-label">逆位相</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#8E8E93" fill="none" stroke-width="2" opacity="0.3"/><path d="M0 15 Q25 30, 50 15 Q75 0, 100 15 Q125 30, 150 15 Q175 0, 200 15" stroke="#FF3B30" fill="none" stroke-width="2"/></svg></div></div></div>`,
        question: "2 つの波を足し合わせ、1 つが 180° 反転した場合、何が起こりますか？",
        options: ["より大きくなる", "音が消える", "エコーが現れる"],
        correct: 1,
        solution: "invert phase ボタンを押し、ベースが大きいバージョンを選択<br>相関メーターを使用：値は +1 に近いべき<br>修正するには、Little Labs IBP またはサンプルシフトを使用"
      },
      {
        title: "デジタルサイレンス",
        body: "アナログでは完全な静寂はありません（テープノイズ、ハム）<br>デジタルでは、サイレンスは数学的ゼロです<br>これにより、完全にクリーンなポーズとシャープなスタートが可能になります<br><br>これを芸術的テクニックとして使用<br>クリアなポーズのためにリバーブテールをカット<br>サイレンスとサウンドのコントラストは強力なドラマチックツールです",
        visual: `<div class="silence-wrap"><div class="silence-line"></div><div class="silence-cut"></div><div class="silence-flat"></div></div>`,
        question: "デジタルサイレンスの利点は何ですか？",
        options: ["より温かく聞こえる", "ポーズ中の絶対的なクリーンさ", "少ないスペース"],
        correct: 1,
        solution: "ノイズゲートを慎重に適用 — 攻撃的な設定はカットを作成<br>温かさを望む場合 — マスターに軽いサチュレーションを使用<br>サイレンスとサウンドのコントラストは強力なツール"
      }
    ]
  },
  ko: {
    moduleName: "모듈 01",
    moduleTitle: "소리의 물리학, 청각 및 음향학",
    completeTitle: "모듈 완료",
    completeText: "수고하셨습니다! 코스 맵으로 돌아가세요.",
    backText: "코스 맵으로 돌아가기",
    nextBtn: "다음",
    solutionLabel: "해설",
    cards: [
      {
        title: "0 dBFS가 한계",
        body: "디지털 환경(DAW)에서 0 dBFS는 절대적인 기술적 최대값입니다<br>이 임계값을 초과하는 신호는 하드 알고리즘에 의해 클리핑됩니다<br>이로 인해 디지털 클리핑이 발생하여 거친 노이즈와 고조파 왜곡이 생깁니다<br><br>아날로그 장비에서는 오버로드가 부드럽고 음악적으로 들릴 수 있습니다<br>디지털 오버로드는 항상 파괴적입니다<br>0 dBFS를 조금만 초과해도 녹음은 돌이킬 수 없이 손상됩니다",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill"></div></div><div class="meter-markers"><span class="top">0 dB CLIP</span><span class="mid">-18 dB</span><span>-60 dB</span></div></div>`,
        question: "0 dBFS를 초과하면 어떻게 됩니까?",
        options: ["소리가 따뜻해짐", "디지털 클리핑 발생", "DAW가 볼륨을 낮춤"],
        correct: 1,
        solution: "0 dBFS를 초과하는 피크를 절대 허용하지 않음<br>각 트랙에 게인 플러그인 또는 트림 사용<br>클리핑이 이미 발생한 경우 — 소스를 재녹음하거나 디클리퍼(iZotope RX De-clip) 사용"
      },
      {
        title: "-18 dBFS 및 헤드룸",
        body: "-18 dBFS는 아날로그 미터의 0 VU 마크에 해당합니다<br>이것은 에뮬레이션의 올바른 작동을 위한 캘리브레이션 진입점입니다<br>헤드룸이라는 개념도 있습니다 — 0 dBFS까지의 마진<br><br>마스터링 엔지니어는 믹스의 피크를 -6 dBFS에 남기라고 요청합니다<br>이 공간은 최종 단계에서 EQ와 컴프레션에 필요합니다<br>디지털 클리핑 위험 없이",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:70%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-18 dBFS</span><span class="mid">캘리브레이션</span><span></span></div></div>`,
        question: "천장까지 -6 dBFS 헤드룸이 왜 필요합니까?",
        options: ["플러그인이 더 크게 작동하도록", "마스터링 단계에서 처리를 위해", "스트리밍 요구사항"],
        correct: 1,
        solution: "각 트랙에 게인 플러그인을 사용하여 피크가 -6 dBFS를 초과하지 않도록<br>-18 dBFS 캘리브레이션과 혼동하지 마십시오: 전자는 마스터링용 헤드룸, 후자는 플러그인의 작업 지점"
      },
      {
        title: "LUFS 대 dBFS",
        body: "dBFS는 순간적인 신호 피크를 보여줍니다<br>LUFS는 시간당 평균 지각 볼륨을 측정합니다<br>스트리밍 플랫폼은 특히 LUFS에 의해 트랙을 정규화합니다<br><br>피크는 클리핑 방지에만 중요합니다<br>그러나 주관적인 볼륨은 평균값에 의해 결정됩니다<br>따라서 최종 확인 시 LUFS에 집중하십시오",
        visual: `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:80px;background:#FFD700;"></div><div class="g-bar" style="height:30px;background:#FFD700;opacity:0.5;"></div></div><div class="graph-name">dBFS</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:40px;background:#34C759;"></div><div class="g-bar" style="height:40px;background:#34C759;"></div></div><div class="graph-name">LUFS</div></div></div>`,
        question: "Spotify에 더 중요한 매개변수는 무엇입니까?",
        options: ["피크 레벨(dBFS)", "평균 볼륨(LUFS)", "샘플링 레이트"],
        correct: 1,
        solution: "라우드니스 분석기(Youlean Loudness Meter) 사용<br>팝 음악은 -14 LUFS integrated를 목표<br>피크는 -1 dBTP true peak 이하로 유지"
      },
      {
        title: "스트리밍 표준",
        body: "Spotify와 YouTube는 콘텐츠를 -14 LUFS로 정규화합니다<br>Apple Music은 -16 LUFS 표준을 사용합니다<br>이러한 값은 가이드라인이며 하드 리미트가 아닙니다<br><br>트랙이 더 큰 경우(-10 LUFS), 플랫폼은 강제로 더 조용하게 만듭니다<br>다이내믹 레인지는 복원되지 않습니다<br>트랙은 단순히 더 조용해지지만 컴프레션 아티팩트는 유지됩니다",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">-14</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">-16</div><div class="plat-bar" style="height:60px;background:#FA243C;"></div><div class="plat-name">Apple</div></div></div>`,
        question: "Spotify는 -10 LUFS 트랙을 어떻게 합니까?",
        options: ["그대로 둠", "-14 LUFS로 낮춤", "트랙 삭제"],
        correct: 1,
        solution: "믹싱 단계에서 최대 볼륨을 추구하지 않음<br>다이내믹 레인지 헤드룸을 가지고 믹스<br>최종 볼륨은 마스터링 엔지니어에게 맡김"
      },
      {
        title: "청각 피로",
        body: "청각 수용체는 2시간 연속 작업 후 피로해집니다<br>고주파 세포가 먼저 감도를 잃습니다<br>뇌는 손실을 보상하고 EQ로 밝기를 추가합니다<br><br>결과: 아침에 믹스가 거칠고 불쾌하게 들림<br>이것은 믹싱의 나쁜 결정의 가장 일반적인 원인입니다<br>항상 휴식을 취하십시오",
        visual: `<div class="timer-badge">2:00 시간</div>`,
        question: "청각 피로에 어떻게 대처합니까?",
        options: ["모니터를 더 크게", "1시간마다 10-15분 휴식", "커피 마시기"],
        correct: 1,
        solution: "타이머 설정: 50분 작업, 10분 정적<br>적당한 볼륨(75-80 dB SPL)으로 작업<br>4시간 이상 연속으로 믹스하지 않음"
      },
      {
        title: "정재파",
        body: "처리되지 않은 방에서 저주파는 벽에서 반사됩니다<br>베이스는 항상 모서리에서 더 크고 울립니다<br>이것은 방의 물리적 특성이지 믹스가 아닙니다<br><br>이 때문에 베이스를 자르기 시작하면 다른 방에서는 얇아짐<br>베이스 지각보다 레퍼런스를 더 신뢰<br>다른 시스템에서 믹스 확인",
        visual: `<div class="room-wrap"><div class="room-box"></div><div class="corner-glow tl"></div><div class="corner-glow tr"></div><div class="corner-glow bl"></div><div class="corner-glow br"></div></div>`,
        question: "베이스가 가장 왜곡되어 들리는 곳은 어디입니까?",
        options: ["중앙", "모서리", "문 근처"],
        correct: 1,
        solution: "방 모서리에서 베이스 결정을 내리지 않음<br>뒷벽에서 최소 1미터 떨어짐<br>최선의 해결책: 헤드폰과 차에서 베이스 확인"
      },
      {
        title: "룸 모드",
        body: "간섭으로 인해 일부 주파수가 사라지거나 증폭될 수 있습니다<br>방이 숨기기 때문에 실수로 200 Hz를 자를 수 있습니다<br>다른 방에서는 이 200 Hz가 정상적으로 들림<br><br>원인이 아닌 증상을 치료함<br>시각 분석기를 사용하여 주파수 응답 확인<br>룸 딥 주파수에서 EQ를 만지지 않음",
        visual: `<div class="mode-graph"><div class="mode-line"></div><div class="mode-dip"></div><div class="mode-label">200 Hz 딥</div></div>`,
        question: "왜 듣는 모든 것을 신뢰할 수 없습니까?",
        options: ["나쁜 스피커", "룸 모드", "청각 피로"],
        correct: 1,
        solution: "핑크 노이즈와 스펙트럼 분석기(SPAN) 사용<br>지속적인 딥이 보이면 해당 주파수에서 EQ를 만지지 않음<br>처리되지 않은 방에서 시각 정보 신뢰"
      },
      {
        title: "레퍼런스로서의 핑크 노이즈",
        body: "핑크 노이즈는 옥타브당 동일한 에너지를 가집니다<br>이것은 방의 주파수 응답을 평가하기 위한 이상적인 테스트 신호입니다<br>모니터를 통해 재생하고 스펙트럼 분석기를 보십시오<br><br>돌출된 피크 — 증강 모드<br>딥 — 상쇄 모드<br>마스터에서 EQ로 보상하려고 하지 않음",
        visual: `<div class="pink-noise"><div class="noise-fill"></div><div class="noise-label">핑크 노이즈</div></div>`,
        question: "주파수 응답 확인에 어떤 신호가 더 적합합니까?",
        options: ["1 kHz 사인", "핑크 노이즈", "화이트 노이즈"],
        correct: 1,
        solution: "Voxengo SPAN 또는 DAW 내장 분석기 사용<br>스펙트럼을 이상적인 기울어진 선과 비교<br>방 문제를 EQ로 보상하면 악화됨"
      },
      {
        title: "모노가 진실",
        body: "스테레오에서는 위상과 마스킹 문제를 숨길 수 있습니다<br>모노에서는 모든 것이 명확해짐<br>보컬이 모노에서 사라지면 — 위상 문제가 있음<br><br>대부분의 전화와 클럽은 모노로 재생<br>15-20분마다 모노로 전환<br>스테레오 이펙트와 패닝 확인이 특히 중요",
        visual: `<div class="mono-pill">MONO</div>`,
        question: "왜 믹스를 모노로 확인합니까?",
        options: ["전화 호환성", "배터리 절약", "필요 없음"],
        correct: 0,
        solution: "요소가 모노에서 사라지면 — 위상 확인<br>스테레오 이펙트의 너비를 줄이거나 패닝 변경<br>모노 호환성은 기본 전문가 요구사항"
      },
      {
        title: "청각 캘리브레이션",
        body: "믹싱 전에 같은 장르의 전문 레퍼런스를 켭니다<br>올바른 균형에 뇌를 캘리브레이션하기 위해 1-2분간 들음<br>이 없으면 자신의 오류와 비교하게 됨<br><br>레벨 매칭 비교(Metric AB) 사용<br>특정 요소 비교: 보컬, 베이스, 너비<br>관찰 기록 — 이것이 로드맵",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "믹싱 전에 먼저 무엇을 해야 합니까?",
        options: ["EQ 만지기", "레퍼런스 듣기", "컴프레서 추가"],
        correct: 1,
        solution: "같은 장르와 무드의 레퍼런스 선택<br>비교 전 볼륨 맞추기<br>관찰을 노트에 기록"
      },
      {
        title: "다이내믹 레인지",
        body: "트랙에서 가장 조용한 소리와 가장 큰 소리의 차이<br>믹싱은 이 레인지를 관리하는 예술입니다<br>너무 큰 레인지는 시끄러운 환경에서 불편<br><br>너무 작은 레인지(\"벽돌\")는 음악에서 생명을 빼앗음<br>의식적으로 컴프레션 사용<br>패럴렐 컴프레션은 다이내믹스를 파괴하지 않고 밀도 추가",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">넓음</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">압축</div></div></div>`,
        question: "다이내믹스를 줄이면 어떻게 됩니까?",
        options: ["더 자연스럽게 들림", "더 커지지만 생명을 잃음", "고역이 사라짐"],
        correct: 1,
        solution: "느린 어택은 트랜지언트 유지<br>컴프레서 전의 클립 게인은 단어 레벨을 균일화<br>항상 약간의 다이내믹스를 남김 — 평평한 신호는 피곤함"
      },
      {
        title: "위상: 기본",
        body: "두 파동이 피크에서 일치할 때 — 서로 강화됨<br>피크가 골(180°)에 닿을 때 — 서로 상쇄됨<br>완전한 역위상은 절대적 정적을 줌<br><br>부분적 역위상은 주파수 손실을 유발<br>이것은 녹음의 가장 교활한 문제 중 하나<br>두 마이크로 녹음할 때 항상 위상 확인",
        visual: `<div class="phase-wrap"><div class="phase-row"><span class="phase-label">위상 일치</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#34C759" fill="none" stroke-width="2"/></svg></div></div><div class="phase-row"><span class="phase-label">역위상</span><div class="phase-sine"><svg viewBox="0 0 200 30"><path d="M0 15 Q25 0, 50 15 Q75 30, 100 15 Q125 0, 150 15 Q175 30, 200 15" stroke="#8E8E93" fill="none" stroke-width="2" opacity="0.3"/><path d="M0 15 Q25 30, 50 15 Q75 0, 100 15 Q125 30, 150 15 Q175 0, 200 15" stroke="#FF3B30" fill="none" stroke-width="2"/></svg></div></div></div>`,
        question: "두 파동을 더하고 하나가 180° 뒤집히면 어떻게 됩니까?",
        options: ["더 커짐", "소리가 사라짐", "에코가 나타남"],
        correct: 1,
        solution: "invert phase 버튼을 누르고 베이스가 더 큰 버전 선택<br>상관 미터 사용: 값은 +1에 가까워야 함<br>수정하려면 Little Labs IBP 또는 샘플 시프트 사용"
      },
      {
        title: "디지털 정적",
        body: "아날로그에서는 완전한 정적이 없음(테이프 노이즈, 험)<br>디지털에서 정적은 수학적 영입니다<br>이로 인해 완벽하게 깨끗한 일시 정지와 날카로운 시작이 가능<br><br>이것을 예술적 기법으로 사용<br>명확한 일시 정지를 위해 리버브 테일 자르기<br>정적과 소리 사이의 대비는 강력한 극적 도구",
        visual: `<div class="silence-wrap"><div class="silence-line"></div><div class="silence-cut"></div><div class="silence-flat"></div></div>`,
        question: "디지털 정적의 장점은 무엇입니까?",
        options: ["더 따뜻하게 들림", "일시 정지 중 절대적 깨끗함", "더 적은 공간"],
        correct: 1,
        solution: "노이즈 게이트를 신중하게 적용 — 공격적인 설정은 컷 생성<br>따뜻함을 원하면 — 마스터에 가벼운 새추레이션 사용<br>정적과 소리의 대비는 강력한 도구"
      }
    ]
  }
};

// ============================================
// ФУНКЦИЯ ПОЛУЧЕНИЯ КАРТОЧЕК С РАНДОМИЗАЦИЕЙ
// ============================================

function getModule01Cards(lang) {
  const data = MODULE01_DATA[lang] || MODULE01_DATA.ru;
  
  return data.cards.map(card => {
    // Создаём копию массива ответов с индексами
    const indexedOptions = card.options.map((opt, idx) => ({
      text: opt,
      isCorrect: idx === card.correct
    }));
    
    // Перемешиваем ответы (алгоритм Фишера-Йетса)
    for (let i = indexedOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
    }
    
    // Находим новый индекс правильного ответа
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

function getModule01Meta(lang) {
  return MODULE01_DATA[lang] || MODULE01_DATA.ru;
}
