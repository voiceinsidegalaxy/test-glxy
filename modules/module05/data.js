// ============================================
// МОДУЛЬ 05: GAIN STAGING
// Файл: modules/module05/data.js
// ============================================

const M05_CHK = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

const M05_VISUALS = [
  `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:60%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dB</span><span class="mid">-12 dB</span><span>-Inf</span></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">0 dBFS<br>(Clip)</div></div><div class="dyn-arrow">↓</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">-6 dB<br>(Safe)</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot<br>Distortion</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">-18 dBFS<br>Sweet Spot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Too Low<br>Noise</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Track</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>(Input)</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Fader<br>(Output)</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Signal</div></div><div class="dyn-block"><div class="dyn-bar" style="height:10px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Noise</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Good SNR</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Clean</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">CLIP!</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">+</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">BUS</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">In<br>-18</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">EQ<br>+2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>-2</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Saturation</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Input</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>No Clip</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Headroom</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Low</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No Trim</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Start</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Pro</div></div></div>`
];

const MODULE05_DATA = {
  ru: {
    moduleName: "Модуль 05",
    moduleTitle: "Gain Staging",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Что такое Gain Staging",
        body: "Gain Staging — это управление уровнем сигнала на каждом этапе цепи<br>Цель: оптимальный сигнал без клиппинга и без лишнего шума<br>Правильный гейн стейджинг даёт чистый, прозрачный микс<br><br>Слишком тихо = шум плагинов и преампов<br>Слишком громко = искажения и потеря динамики<br>Баланс — ключ к профессиональному звуку",
        question: "Какова цель Gain Staging?",
        options: ["Максимальная громкость", "Оптимальный уровень без искажений и шума", "Минимальный уровень"],
        correct: 1,
        solution: "Цель — оптимальный сигнал для каждого устройства в цепи<br>Избегай клиппинга (слишком громко) и шума (слишком тихо)<br>Это фундамент чистого микса"
      },
      {
        title: "Headroom",
        body: "Headroom — это запас по громкости до 0 dBFS (клиппинга)<br>Оставляй минимум -6 dBFS пикового запаса на мастер-шине<br>Это нужно для суммирования треков и финального лимитера<br><br>Без headroom мастеринг невозможен<br>Лимитер будет работать агрессивно и убьёт динамику<br>Профессионалы всегда оставляют место сверху",
        question: "Сколько headroom оставлять на мастере?",
        options: ["0 dB (максимум)", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Оставляй -6 dBFS пикового запаса на мастере<br>Это нужно для суммирования и работы лимитера<br>Никогда не упираться в 0 dBFS на стадии сведения"
      },
      {
        title: "Уровни плагинов",
        body: "Большинство аналоговых эмуляторов калиброваны под -18 dBFS = 0 VU<br>Если подать на вход плагина -3 dBFS, он будет искажать<br>Если подать -30 dBFS, он будет звучать тускло и шумно<br><br>Держи средний уровень (RMS) около -18...-12 dBFS<br>Пики могут быть выше, но средняя мощность важна<br>Читай мануалы к плагинам — у некоторых свои требования",
        question: "Какой уровень идеален для аналоговых эмуляторов?",
        options: ["Близко к 0 dBFS", "Около -18 dBFS", "Как можно тише"],
        correct: 1,
        solution: "Аналоговые эмуляторы любят -18 dBFS (0 VU)<br>При более высоком уровне они искажают<br>При более низком — теряют характер и добавляют шум"
      },
      {
        title: "Trim перед плагином",
        body: "Используй trim/gain плагин перед каждым важным процессором<br>Если сигнал слишком горячий — урежь его до -18 dBFS<br>Если слишком тихий — подними<br><br>Это называется 'gain staging внутри цепи'<br>Так ты гарантируешь, что каждый плагин работает корректно<br>Не полагайся только на фейдер — он меняет уровень после плагинов",
        question: "Зачем нужен Trim перед плагином?",
        options: ["Для красоты", "Чтобы подать на плагин оптимальный уровень", "Чтобы сделать тише"],
        correct: 1,
        solution: "Trim корректирует уровень ДО входа в плагин<br>Это гарантирует корректную работу процессора<br>Фейдер меняет уровень ПОСЛЕ, что не помогает плагину"
      },
      {
        title: "Fader vs Trim",
        body: "Fader меняет громкость выхода канала<br>Trim меняет громкость входа в плагин или шину<br>Используй Trim для настройки цепочки обработки<br>Используй Fader для баланса микса<br><br>Не путай их: если поднять фейдер, плагин всё равно получит старый уровень<br>Если поднять trim, плагин получит более мощный сигнал<br>Правильное использование экономит время",
        question: "Что влияет на уровень входа в плагин?",
        options: ["Fader", "Trim", "Master Volume"],
        correct: 1,
        solution: "Trim находится ДО плагина и влияет на его вход<br>Fader находится ПОСЛЕ плагина и влияет на выход<br>Используй Trim для настройки процессора"
      },
      {
        title: "Шумовая полка",
        body: "Каждое устройство добавляет немного шума<br>Если сигнал слишком тихий, шум становится слышен<br>Если сигнал оптимальный, шум скрыт под полезным сигналом<br><br>Gain Staging поднимает полезный сигнал над шумом<br>Это улучшает отношение сигнал/шум (SNR)<br>Особенно важно при записи через много плагинов",
        question: "Как Gain Staging борется с шумом?",
        options: ["Убирает шум полностью", "Поднимает сигнал над шумом", "Делает шум громче"],
        correct: 1,
        solution: "Оптимальный уровень скрывает шум под полезным сигналом<br>Это улучшает отношение сигнал/шум (SNR)<br>Шум никогда не исчезает полностью, но становится незаметным"
      },
      {
        title: "Клиппинг цифрового тракта",
        body: "В цифре 0 dBFS — это жёсткий потолок<br>Превышение вызывает квадратные волны (клиппинг)<br>Это звучит резко и неприятно<br><br>Аналоговые консоли могли перегружаться мягко<br>Цифра режет без предупреждения<br>Следи за индикаторами клиппинга на каждом этапе",
        question: "Что происходит при превышении 0 dBFS?",
        options: ["Мягкая сатурация", "Жёсткий клиппинг", "Ничего"],
        correct: 1,
        solution: "Цифровой клиппинг — это жёсткое ограничение<br>Звук становится резким и грязным<br>Избегай красного цвета на метрах DAW"
      },
      {
        title: "Суммирование шин",
        body: "Когда ты складываешь 10 треков по -12 dBFS, сумма будет громче<br>10 log10(10) ≈ +10 dB теоретически, но на практике +6-8 dB<br>Если каждый трек близок к 0, шина сразу заклинит<br><br>Поэтому важен headroom на отдельных треках<br>Групповые шины тоже нужно контролировать<br>Мастер-шина должна оставаться в зелёной зоне",
        question: "Почему сумма треков громче отдельных?",
        options: ["Магия DAW", "Физика сложения сигналов", "Ошибка мониторов"],
        correct: 1,
        solution: "Сигналы суммируются, увеличивая общую амплитуду<br>10 треков по -12 dBFS дадут около -4...-6 dBFS на шине<br>Оставляй headroom на каждом треке"
      },
      {
        title: "Практика: Вокальная цепь",
        body: "Пример правильной цепи вокала:<br>1. Вход: -18 dBFS (средний)<br>2. Тюнер: получает -18 dBFS, выдаёт -18 dBFS<br>3. EQ: получает -18 dBFS, может добавить +2 dB<br>4. Trim после EQ: урежь обратно до -18 dBFS<br>5. Компрессор: получает -18 dBFS<br><br>Так каждый этап работает в своей зоне комфорта",
        question: "Что делать, если EQ добавил громкости?",
        options: ["Оставить как есть", "Урезать Trim'ом после EQ", "Поднять фейдер"],
        correct: 1,
        solution: "Если EQ добавил громкость, урежь её Trim'ом после него<br>Это вернёт сигнал к оптимальному уровню для следующего плагина<br>Сохраняет единый уровень по всей цепи"
      },
      {
        title: "Цветные плагины",
        body: "Некоторые плагины специально искажают звук (сатурация, дисторшн)<br>Им часто нужен горячий сигнал для работы<br>Но даже им нужен контроль: не дай им клипповать выход<br><br>Используй Output Gain на самом плагине<br>Или Trim после него, чтобы вернуть уровень в норму<br>Творческое искажение ≠ неконтролируемый клиппинг",
        question: "Нужен ли Trim после сатуратора?",
        options: ["Нет, пусть будет громко", "Да, чтобы компенсировать добавленную громкость", "Только если клиппует"],
        correct: 1,
        solution: "Сатураторы часто добавляют громкость<br>Trim после них возвращает баланс<br>Это позволяет сравнивать 'до' и 'после' честно"
      },
      {
        title: "Чек-лист Gain Staging",
        body: `Перед началом сведения проверь цепь<br>${M05_CHK}Входные уровни около -18 dBFS<br>${M05_CHK}Нет клиппинга на треках<br>${M05_CHK}Headroom на мастере -6 dBFS<br>${M05_CHK}Trims настроены между плагинами<br><br>Это занимает 10 минут, спасает микс`,
        question: "Какой headroom должен быть на мастере?",
        options: ["0 dBFS", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Оставляй -6 dBFS на мастере<br>Проверь отсутствие клиппинга на треках<br>Настрой Trims между плагинами"
      },
      {
        title: "Распространённые ошибки",
        body: "Ошибка №1: запись слишком тихо (боязнь клиппа)<br>Ошибка №2: запись слишком громко (в красный цвет)<br>Ошибка №3: игнорирование уровней между плагинами<br><br>Ошибка №4: подъём фейдера вместо Trim<br>Ошибка №5: клиппинг на групповых шинах<br>Ошибка №6: отсутствие headroom на мастере",
        question: "Какая ошибка самая частая?",
        options: ["Запись в красный цвет", "Игнорирование уровней между плагинами", "Слишком тихая запись"],
        correct: 1,
        solution: "Чаще всего забывают про уровни МЕЖДУ плагинами<br>Это приводит к накоплению громкости и искажениям<br>Используй Trim после каждого этапа"
      },
      {
        title: "Итог",
        body: "Gain Staging — это дисциплина, а не магия<br>Она требует внимания, но окупается чистотой звука<br>Начни с малого: настрой входные уровни<br><br>Потом добавь Trims между плагинами<br>Следи за headroom на мастере<br>Твой микс станет прозрачнее и мощнее",
        question: "Что главное в Gain Staging?",
        options: ["Сложные плагины", "Дисциплина и внимание", "Дорогое оборудование"],
        correct: 1,
        solution: "Главное — дисциплина контроля уровней<br>Начни с входных уровней и Trims<br>Результат будет заметен сразу"
      }
    ]
  },
  en: {
    moduleName: "Module 05",
    moduleTitle: "Gain Staging",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "What is Gain Staging",
        body: "Gain Staging is managing signal level at every stage of the chain<br>Goal: optimal signal without clipping or excess noise<br>Proper gain staging gives a clean, transparent mix<br><br>Too quiet = plugin and preamp noise<br>Too loud = distortion and loss of dynamics<br>Balance is the key to professional sound",
        question: "What is the goal of Gain Staging?",
        options: ["Maximum volume", "Optimal level without distortion and noise", "Minimum level"],
        correct: 1,
        solution: "The goal is optimal signal for every device in the chain<br>Avoid clipping (too loud) and noise (too quiet)<br>This is the foundation of a clean mix"
      },
      {
        title: "Headroom",
        body: "Headroom is the volume margin before 0 dBFS (clipping)<br>Leave at least -6 dBFS peak headroom on the master bus<br>This is needed for track summing and final limiter<br><br>Without headroom, mastering is impossible<br>The limiter will work aggressively and kill dynamics<br>Professionals always leave space at the top",
        question: "How much headroom to leave on master?",
        options: ["0 dB (maximum)", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Leave -6 dBFS peak headroom on master<br>This is needed for summing and limiter work<br>Never hit 0 dBFS during mixing"
      },
      {
        title: "Plugin Levels",
        body: "Most analog emulators are calibrated for -18 dBFS = 0 VU<br>If you feed -3 dBFS into a plugin, it will distort<br>If you feed -30 dBFS, it will sound dull and noisy<br><br>Keep average level (RMS) around -18...-12 dBFS<br>Peaks can be higher, but average power matters<br>Read plugin manuals — some have specific requirements",
        question: "What level is ideal for analog emulators?",
        options: ["Close to 0 dBFS", "Around -18 dBFS", "As quiet as possible"],
        correct: 1,
        solution: "Analog emulators love -18 dBFS (0 VU)<br>At higher levels they distort<br>At lower levels they lose character and add noise"
      },
      {
        title: "Trim Before Plugin",
        body: "Use a trim/gain plugin before every important processor<br>If signal is too hot, cut it to -18 dBFS<br>If too quiet, boost it<br><br>This is called 'gain staging within the chain'<br>It ensures every plugin works correctly<br>Don't rely only on fader — it changes level after plugins",
        question: "Why use Trim before a plugin?",
        options: ["For looks", "To feed optimal level to plugin", "To make it quieter"],
        correct: 1,
        solution: "Trim corrects level BEFORE entering the plugin<br>This ensures correct processor operation<br>Fader changes level AFTER, which doesn't help the plugin"
      },
      {
        title: "Fader vs Trim",
        body: "Fader changes channel output volume<br>Trim changes input volume to plugin or bus<br>Use Trim to adjust processing chain<br>Use Fader for mix balance<br><br>Don't confuse them: raising fader doesn't change plugin input<br>Raising trim sends stronger signal to plugin<br>Correct usage saves time",
        question: "What affects plugin input level?",
        options: ["Fader", "Trim", "Master Volume"],
        correct: 1,
        solution: "Trim is BEFORE plugin and affects its input<br>Fader is AFTER plugin and affects output<br>Use Trim to adjust processor"
      },
      {
        title: "Noise Floor",
        body: "Every device adds some noise<br>If signal is too quiet, noise becomes audible<br>If signal is optimal, noise is hidden under useful signal<br><br>Gain Staging raises useful signal above noise<br>This improves Signal-to-Noise Ratio (SNR)<br>Especially important when recording through many plugins",
        question: "How does Gain Staging fight noise?",
        options: ["Removes noise completely", "Raises signal above noise", "Makes noise louder"],
        correct: 1,
        solution: "Optimal level hides noise under useful signal<br>This improves Signal-to-Noise Ratio (SNR)<br>Noise never disappears completely but becomes unnoticeable"
      },
      {
        title: "Digital Clipping",
        body: "In digital, 0 dBFS is a hard ceiling<br>Exceeding it causes square waves (clipping)<br>It sounds harsh and unpleasant<br><br>Analog consoles could overload softly<br>Digital cuts without warning<br>Watch clipping indicators at every stage",
        question: "What happens when exceeding 0 dBFS?",
        options: ["Soft saturation", "Hard clipping", "Nothing"],
        correct: 1,
        solution: "Digital clipping is hard limiting<br>Sound becomes harsh and dirty<br>Avoid red color on DAW meters"
      },
      {
        title: "Bus Summing",
        body: "When you sum 10 tracks at -12 dBFS, the sum will be louder<br>10 log10(10) ≈ +10 dB theoretically, but practically +6-8 dB<br>If each track is close to 0, the bus will clip immediately<br><br>That's why headroom on individual tracks is important<br>Group buses also need control<br>Master bus should stay in green zone",
        question: "Why is sum of tracks louder than individual?",
        options: ["DAW magic", "Physics of signal addition", "Monitor error"],
        correct: 1,
        solution: "Signals sum up, increasing total amplitude<br>10 tracks at -12 dBFS will give about -4...-6 dBFS on bus<br>Leave headroom on each track"
      },
      {
        title: "Practice: Vocal Chain",
        body: "Example of proper vocal chain:<br>1. Input: -18 dBFS (average)<br>2. Tuner: receives -18 dBFS, outputs -18 dBFS<br>3. EQ: receives -18 dBFS, may add +2 dB<br>4. Trim after EQ: cut back to -18 dBFS<br>5. Compressor: receives -18 dBFS<br><br>Thus every stage works in its comfort zone",
        question: "What to do if EQ added volume?",
        options: ["Leave it", "Cut with Trim after EQ", "Raise fader"],
        correct: 1,
        solution: "If EQ added gain, cut it with Trim after<br>This returns signal to optimal level for next plugin<br>Keeps uniform level throughout the chain"
      },
      {
        title: "Colored Plugins",
        body: "Some plugins intentionally distort sound (saturation, distortion)<br>They often need hot signal to work<br>But even they need control: don't let them clip output<br><br>Use Output Gain on the plugin itself<br>Or Trim after it to return level to normal<br>Creative distortion ≠ uncontrolled clipping",
        question: "Is Trim needed after saturator?",
        options: ["No, let it be loud", "Yes, to compensate added volume", "Only if clipping"],
        correct: 1,
        solution: "Saturators often add volume<br>Trim after them restores balance<br>This allows honest 'before/after' comparison"
      },
      {
        title: "Gain Staging Checklist",
        body: `Before mixing, check the chain<br>${M05_CHK}Input levels around -18 dBFS<br>${M05_CHK}No clipping on tracks<br>${M05_CHK}Headroom on master -6 dBFS<br>${M05_CHK}Trims adjusted between plugins<br><br>This takes 10 minutes, saves the mix`,
        question: "What headroom should be on master?",
        options: ["0 dBFS", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Leave -6 dBFS on master<br>Check no clipping on tracks<br>Adjust Trims between plugins"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: recording too quietly (fear of clipping)<br>Mistake #2: recording too loudly (into red)<br>Mistake #3: ignoring levels between plugins<br><br>Mistake #4: raising fader instead of Trim<br>Mistake #5: clipping on group buses<br>Mistake #6: no headroom on master",
        question: "What is the most common mistake?",
        options: ["Recording into red", "Ignoring levels between plugins", "Recording too quietly"],
        correct: 1,
        solution: "Most often people forget levels BETWEEN plugins<br>This leads to accumulated volume and distortion<br>Use Trim after every stage"
      },
      {
        title: "Conclusion",
        body: "Gain Staging is discipline, not magic<br>It requires attention but pays off with sound clarity<br>Start small: adjust input levels<br><br>Then add Trims between plugins<br>Watch headroom on master<br>Your mix will become clearer and more powerful",
        question: "What is main thing in Gain Staging?",
        options: ["Complex plugins", "Discipline and attention", "Expensive gear"],
        correct: 1,
        solution: "Main thing is discipline of level control<br>Start with input levels and Trims<br>Result will be noticeable immediately"
      }
    ]
  },
  ja: {
    moduleName: "モジュール 05",
    moduleTitle: "ゲインステージング",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "ゲインステージングとは",
        body: "ゲインステージングは、チェーンの各段階で信号レベルを管理することです<br>目標：クリッピングや過剰なノイズのない最適な信号<br>適切なゲインステージングは、クリーンで透明なミックスを与えます<br><br>低すぎると＝プラグインとプリアンプのノイズ<br>高すぎると＝歪みとダイナミクスの損失<br>バランスがプロフェッショナルなサウンドの鍵です",
        question: "ゲインステージングの目標は？",
        options: ["最大音量", "歪みとノイズのない最適レベル", "最小レベル"],
        correct: 1,
        solution: "目標はチェーン内のすべてのデバイスに最適な信号です<br>クリッピング（高すぎる）とノイズ（低すぎる）を避けます<br>これがクリーンなミックスの基礎です"
      },
      {
        title: "ヘッドルーム",
        body: "ヘッドルームは0 dBFS（クリッピング）前の音量マージンです<br>マスターバスに少なくとも-6 dBFSのピークヘッドルームを残してください<br>これはトラックの合計と最終リミッターに必要です<br><br>ヘッドルームなしではマスタリングは不可能です<br>リミッターは攻撃的に働き、ダイナミクスを殺します<br>プロは常に上部にスペースを残します",
        question: "マスターにどのくらいのヘッドルームを残す？",
        options: ["0 dB (最大)", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "マスターに-6 dBFSのピークヘッドルームを残してください<br>これは合計とリミッターの作業に必要です<br>ミキシング中に0 dBFSに到達しないでください"
      },
      {
        title: "プラグインレベル",
        body: "ほとんどのアナログエミュレーターは-18 dBFS = 0 VU用に調整されています<br>プラグインに-3 dBFSを入力すると歪みます<br>-30 dBFSを入力すると、鈍くノイジーに聞こえます<br><br>平均レベル（RMS）を-18...-12 dBFS前後に保ってください<br>ピークは高くても構いませんが、平均電力が重要です<br>プラグインのマニュアルを読んでください — 一部には特定の要件があります",
        question: "アナログエミュレーターに理想的なレベルは？",
        options: ["0 dBFSに近い", "約-18 dBFS", "できるだけ静かに"],
        correct: 1,
        solution: "アナログエミュレーターは-18 dBFS (0 VU) を好みます<br>それより高いレベルでは歪みます<br>それより低いレベルではキャラクターを失い、ノイズを追加します"
      },
      {
        title: "プラグイン前のTrim",
        body: "重要なプロセッサーの前にtrim/gainプラグインを使用してください<br>信号が熱すぎる場合は、-18 dBFSにカットしてください<br>低すぎる場合は、ブーストしてください<br><br>これは「チェーン内のゲインステージング」と呼ばれます<br>すべてのプラグインが正しく動作することを保証します<br>フェーダーだけに頼らないでください — プラグイン後にレベルを変更します",
        question: "プラグイン前にTrimを使う理由は？",
        options: ["見栄えのため", "プラグインに最適レベルを与えるため", "静かにするため"],
        correct: 1,
        solution: "Trimはプラグインに入る前にレベルを補正します<br>これによりプロセッサーの正しい動作を保証します<br>フェーダーは後でレベルを変更し、プラグインには役立ちません"
      },
      {
        title: "Fader vs Trim",
        body: "Faderはチャンネル出力音量を変更します<br>Trimはプラグインまたはバスへの入力音量を変更します<br>処理チェーンを調整するにはTrimを使用してください<br>ミックスバランスにはFaderを使用してください<br><br>混同しないでください：フェーダーを上げてもプラグイン入力は変わりません<br>Trimを上げると、プラグインにより強い信号が送られます<br>正しい使用法は時間を節約します",
        question: "プラグイン入力レベルに影響するのは？",
        options: ["Fader", "Trim", "Master Volume"],
        correct: 1,
        solution: "Trimはプラグインの前にあり、その入力に影響します<br>Faderはプラグインの後にあり、出力に影響します<br>プロセッサーを調整するにはTrimを使用してください"
      },
      {
        title: "ノイズフロア",
        body: "すべてのデバイスは多少のノイズを追加します<br>信号が低すぎると、ノイズが聞こえるようになります<br>信号が最適だと、ノイズは有用な信号の下に隠れます<br><br>ゲインステージングは有用な信号をノイズの上に持ち上げます<br>これにより信号対雑音比（SNR）が改善されます<br>多くのプラグインを通じて録音する際に特に重要です",
        question: "ゲインステージングはノイズとどう戦う？",
        options: ["ノイズを完全に取り除く", "信号をノイズの上に持ち上げる", "ノイズを大きくする"],
        correct: 1,
        solution: "最適レベルは有用な信号の下にノイズを隠します<br>これにより信号対雑音比（SNR）が改善されます<br>ノイズは完全になくなりませんが、目立たなくなります"
      },
      {
        title: "デジタルクリッピング",
        body: "デジタルでは、0 dBFSは硬い天井です<br>超えると方形波（クリッピング）が発生します<br>鋭く不快に聞こえます<br><br>アナログコンソールは柔らかくオーバーロードできました<br>デジタルは警告なくカットします<br>各段階でクリッピングインジケーターを確認してください",
        question: "0 dBFSを超えると何が起こる？",
        options: ["ソフトサチュレーション", "ハードクリッピング", "何も起こらない"],
        correct: 1,
        solution: "デジタルクリッピングはハードリミティングです<br>音が鋭く汚くなります<br>DAWメーターの赤色を避けてください"
      },
      {
        title: "バス合計",
        body: "-12 dBFSの10トラックを合計すると、合計はより大きくなります<br>10 log10(10) ≈ 理論的には+10 dB、実際には+6-8 dB<br>各トラックが0に近い場合、バスはすぐにクリップします<br><br>そのため、個別トラックでのヘッドルームが重要です<br>グループバスも制御が必要です<br>マスターバスはグリーンゾーンにとどまるべきです",
        question: "なぜトラックの合計は個別より大きい？",
        options: ["DAWの魔法", "信号加算の物理", "モニターエラー"],
        correct: 1,
        solution: "信号は合計され、総振幅を増加させます<br>-12 dBFSの10トラックはバスで約-4...-6 dBFSになります<br>各トラックにヘッドルームを残してください"
      },
      {
        title: "実践：ボーカルチェーン",
        body: "適切なボーカルチェーンの例：<br>1. 入力：-18 dBFS（平均）<br>2. チューナー：-18 dBFSを受け取り、-18 dBFSを出力<br>3. EQ：-18 dBFSを受け取り、+2 dBを追加可能<br>4. EQ後のTrim：再び-18 dBFSにカット<br>5. コンプレッサー：-18 dBFSを受け取る<br><br>こうして各段階が快適ゾーンで動作します",
        question: "EQが音量を追加したらどうする？",
        options: ["そのままにする", "EQ後にTrimでカット", "フェーダーを上げる"],
        correct: 1,
        solution: "EQがゲインを追加した場合、その後Trimでカットしてください<br>これにより信号を次のプラグインの最適レベルに戻します<br>チェーン全体で均一なレベルを維持します"
      },
      {
        title: "カラープラグイン",
        body: "一部のプラグインは意図的に音を歪めます（サチュレーション、ディストーション）<br>動作にはしばしばホット信号が必要です<br>しかし、それらにも制御が必要です：出力をクリップさせないでください<br><br>プラグイン自体のOutput Gainを使用してください<br>またはその後Trimを使用してレベルを正常に戻してください<br>創造的な歪み ≠ 制御されていないクリッピング",
        question: "サチュレーターの後にTrimが必要？",
        options: ["いいえ、大きくしましょう", "はい、追加された音量を補償するため", "クリップする場合のみ"],
        correct: 1,
        solution: "サチュレーターはしばしば音量を追加します<br>それらの後のTrimはバランスを回復します<br>これにより「前/後」の正直な比較が可能になります"
      },
      {
        title: "ゲインステージングチェックリスト",
        body: `ミキシング前にチェーンを確認<br>${M05_CHK}入力レベルは約-18 dBFS<br>${M05_CHK}トラックにクリッピングなし<br>${M05_CHK}マスターのヘッドルーム -6 dBFS<br>${M05_CHK}プラグイン間のTrim調整<br><br>これで10分かかりますが、ミックスを救います`,
        question: "マスターにどのくらいのヘッドルームが必要？",
        options: ["0 dBFS", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "マスターに-6 dBFSを残してください<br>トラックにクリッピングがないか確認<br>プラグイン間でTrimを調整"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：あまりにも静かに録音（クリッピングへの恐怖）<br>間違い#2：あまりにも大きく録音（赤色へ）<br>間違い#3：プラグイン間のレベルを無視<br><br>間違い#4：Trimではなくフェーダーを上げる<br>間違い#5：グループバスでのクリッピング<br>間違い#6：マスターにヘッドルームなし",
        question: "最もよくある間違いは？",
        options: ["赤色で録音", "プラグイン間のレベルを無視", "あまりにも静かに録音"],
        correct: 1,
        solution: "最もよくあるのはプラグイン間のレベルを忘れることです<br>これは音量の蓄積と歪みを引き起こします<br>各段階の後にTrimを使用してください"
      },
      {
        title: "まとめ",
        body: "ゲインステージングは規律であり、魔法ではありません<br>注意が必要ですが、音の透明性で報われます<br>小さく始めましょう：入力レベルを調整<br><br>次にプラグイン間のTrimを追加<br>マスターのヘッドルームを監視<br>ミックスはより透明でパワフルになります",
        question: "ゲインステージングで最も重要なのは？",
        options: ["複雑なプラグイン", "規律と注意", "高価な機材"],
        correct: 1,
        solution: "最も重要なのはレベルの管理の規律です<br>入力レベルとTrimから始めましょう<br>結果はすぐにわかります"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ ДЛЯ УНИВЕРСАЛЬНОГО ШАБЛОНА
// ============================================

function getModule05Meta(lang) {
  return MODULE05_DATA[lang] || MODULE05_DATA.ru;
}

function getModule05Cards(lang) {
  const data = MODULE05_DATA[lang] || MODULE05_DATA.ru;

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
      visual: M05_VISUALS[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}
