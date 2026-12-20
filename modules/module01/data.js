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
        body: "デジタル環境（DAW）では、0 dBFS が絶対的な技術的最大値です<br>この閾値を超える信号は、ハードアルゴリズムによってクリップされます<br>これによりデジタルクリッピングが発生し、耳障りなノイズと高調波歪みが生じます<br><br>アナログ機器ではオーバーロードが柔らかく音楽的に聞こえることがあります<br>デジタルオーバーロードは常に破壊的です<br>0 dBFS を少しでも超えると、録音は不可逆的に損なわれます",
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
        body: "Spotify と YouTube はコンテンツを -14 LUFS に正規化します<br>Apple Music は -16 LUFS 標準を使用します<br>これらの値はガイドラインであり、ハードリミットではありません<br><br>トラックがより大きい場合（-10 LUFS）、プラットフォームは強制的にそれを静かにします<br>ダイナミックレンジは復元されません<br>トラックは単に静かになりますが、コンプレッションアーティファクトは保持されます",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">-14</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">-16</div><div class="plat-bar" style="height:60px;background:#FA243C;"></div><div class="plat-name">Apple</div></div></div>`,
        question: "Spotify は -10 LUFS のトラックをどうしますか？",
        options: ["そのままにする", "-14 LUFS に下げる", "トラックを削除する"],
        correct: 1,
        solution: "ミキシング段階で最大音量を追求しない<br>ダイナミックレンジのヘッドルームを持ってミックスする<br>最終音量はマスタリングエンジニアに任せる"
      },
      {
        title: "聴覚疲労",
        body: "聴覚受容体は 2 時間の連続作業後に疲れます<br>高周波細胞が最初に感度を失います<br>脳は損失を補償し、EQ で明るさを追加します<br><br>結果：朝にはミックスが耳障りで不快に聞こえます<br>これはミキシングの悪い決定の最も一般的な原因です<br>常に休憩を取ってください",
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
  }
};

// ============================================
// ФУНКЦИИ ДЛЯ УНИВЕРСАЛЬНОГО ШАБЛОНА
// ============================================

function getModule01Meta(lang) {
  return MODULE01_DATA[lang] || MODULE01_DATA.ru;
}

function getModule01Cards(lang) {
  const data = MODULE01_DATA[lang] || MODULE01_DATA.ru;
  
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
