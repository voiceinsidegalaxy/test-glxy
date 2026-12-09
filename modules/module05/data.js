// ============================================
// МОДУЛЬ 05: GAIN STAGING
// Файл: modules/module05/data.js
// ============================================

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
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:60%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dB</span><span class="mid">-12 dB</span><span>-Inf</span></div></div>`,
        question: "Какова цель Gain Staging?",
        options: ["Максимальная громкость", "Оптимальный уровень без искажений и шума", "Минимальный уровень"],
        correct: 1,
        solution: "Цель — оптимальный сигнал для каждого устройства в цепи<br>Избегай клиппинга (слишком громко) и шума (слишком тихо)<br>Это фундамент чистого микса"
      },
      {
        title: "Headroom",
        body: "Headroom — это запас по громкости до 0 dBFS (клиппинга)<br>Оставляй минимум -6 dBFS пикового запаса на мастер-шине<br>Это нужно для суммирования треков и финального лимитера<br><br>Без headroom мастеринг невозможен<br>Лимитер будет работать агрессивно и убьёт динамику<br>Профессионалы всегда оставляют место сверху",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">0 dBFS<br>(Clip)</div></div><div class="dyn-arrow">↓</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">-6 dB<br>(Safe)</div></div></div>`,
        question: "Сколько headroom оставлять на мастере?",
        options: ["0 dB (максимум)", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Оставляй -6 dBFS пикового запаса на мастере<br>Это нужно для суммирования и работы лимитера<br>Никогда не упираться в 0 dBFS на стадии сведения"
      },
      {
        title: "Уровни плагинов",
        body: "Большинство аналоговых эмуляторов калиброваны под -18 dBFS = 0 VU<br>Если подать на вход плагина -3 dBFS, он будет искажать<br>Если подать -30 dBFS, он будет звучать тускло и шумно<br><br>Держи средний уровень (RMS) около -18...-12 dBFS<br>Пики могут быть выше, но средняя мощность важна<br>Читай мануалы к плагинам — у некоторых свои требования",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot<br>Distortion</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">-18 dBFS<br>Sweet Spot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Too Low<br>Noise</div></div></div>`,
        question: "Какой уровень идеален для аналоговых эмуляторов?",
        options: ["Близко к 0 dBFS", "Около -18 dBFS", "Как можно тише"],
        correct: 1,
        solution: "Аналоговые эмуляторы любят -18 dBFS (0 VU)<br>При более высоком уровне они искажают<br>При более низком — теряют характер и добавляют шум"
      },
      {
        title: "Trim перед плагином",
        body: "Используй trim/gain плагин перед каждым важным процессором<br>Если сигнал слишком горячий — урежь его до -18 dBFS<br>Если слишком тихий — подними<br><br>Это называется 'gain staging внутри цепи'<br>Так ты гарантируешь, что каждый плагин работает корректно<br>Не полагайся только на фейдер — он меняет уровень после плагинов",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Track</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div></div>`,
        question: "Зачем нужен Trim перед плагином?",
        options: ["Для красоты", "Чтобы подать на плагин оптимальный уровень", "Чтобы сделать тише"],
        correct: 1,
        solution: "Trim корректирует уровень ДО входа в плагин<br>Это гарантирует корректную работу процессора<br>Фейдер меняет уровень ПОСЛЕ, что не помогает плагину"
      },
      {
        title: "Fader vs Trim",
        body: "Fader меняет громкость выхода канала<br>Trim меняет громкость входа в плагин или шину<br>Используй Trim для настройки цепочки обработки<br>Используй Fader для баланса микса<br><br>Не путай их: если поднять фейдер, плагин всё равно получит старый уровень<br>Если поднять trim, плагин получит более мощный сигнал<br>Правильное использование экономит время",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>(Input)</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Fader<br>(Output)</div></div></div>`,
        question: "Что влияет на уровень входа в плагин?",
        options: ["Fader", "Trim", "Master Volume"],
        correct: 1,
        solution: "Trim находится ДО плагина и влияет на его вход<br>Fader находится ПОСЛЕ плагина и влияет на выход<br>Используй Trim для настройки процессора"
      },
      {
        title: "Шумовая полка",
        body: "Каждое устройство добавляет немного шума<br>Если сигнал слишком тихий, шум становится слышен<br>Если сигнал оптимальный, шум скрыт под полезным сигналом<br><br>Gain Staging поднимает полезный сигнал над шумом<br>Это улучшает отношение сигнал/шум (SNR)<br>Особенно важно при записи через много плагинов",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Signal</div></div><div class="dyn-block"><div class="dyn-bar" style="height:10px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Noise</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Good SNR</div></div></div>`,
        question: "Как Gain Staging борется с шумом?",
        options: ["Убирает шум полностью", "Поднимает сигнал над шумом", "Делает шум громче"],
        correct: 1,
        solution: "Оптимальный уровень скрывает шум под полезным сигналом<br>Это улучшает отношение сигнал/шум (SNR)<br>Шум никогда не исчезает полностью, но становится незаметным"
      },
      {
        title: "Клиппинг цифрового тракта",
        body: "В цифре 0 dBFS — это жёсткий потолок<br>Превышение вызывает квадратные волны (клиппинг)<br>Это звучит резко и неприятно<br><br>Аналоговые консоли могли перегружаться мягко<br>Цифра режет без предупреждения<br>Следи за индикаторами клиппинга на каждом этапе",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Clean</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">CLIP!</div></div></div>`,
        question: "Что происходит при превышении 0 dBFS?",
        options: ["Мягкая сатурация", "Жёсткий клиппинг", "Ничего"],
        correct: 1,
        solution: "Цифровой клиппинг — это жёсткое ограничение<br>Звук становится резким и грязным<br>Избегай красного цвета на метрах DAW"
      },
      {
        title: "Суммирование шин",
        body: "Когда ты складываешь 10 треков по -12 dBFS, сумма будет громче<br>10 log10(10) ≈ +10 dB теоретически, но на практике +6-8 dB<br>Если каждый трек близок к 0, шина сразу заклинит<br><br>Поэтому важен headroom на отдельных треках<br>Групповые шины тоже нужно контролировать<br>Мастер-шина должна оставаться в зелёной зоне",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">+</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">BUS</div></div></div>`,
        question: "Почему сумма треков громче отдельных?",
        options: ["Магия DAW", "Физика сложения сигналов", "Ошибка мониторов"],
        correct: 1,
        solution: "Сигналы суммируются, увеличивая общую амплитуду<br>10 треков по -12 dBFS дадут около -4...-6 dBFS на шине<br>Оставляй headroom на каждом треке"
      },
      {
        title: "Практика: Вокальная цепь",
        body: "Пример правильной цепи вокала:<br>1. Вход: -18 dBFS (средний)<br>2. Тюнер: получает -18 dBFS, выдаёт -18 dBFS<br>3. EQ: получает -18 dBFS, может добавить +2 dB<br>4. Trim после EQ: урежь обратно до -18 dBFS<br>5. Компрессор: получает -18 dBFS<br><br>Так каждый этап работает в своей зоне комфорта",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">In<br>-18</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">EQ<br>+2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>-2</div></div></div>`,
        question: "Что делать, если EQ добавил громкости?",
        options: ["Оставить как есть", "Урезать Trim'ом после EQ", "Поднять фейдер"],
        correct: 1,
        solution: "Если EQ добавил增益, урни её Trim'ом после него<br>Это вернёт сигнал к оптимальному уровню для следующего плагина<br>Сохраняет единый уровень по всей цепи"
      },
      {
        title: "Цветные плагины",
        body: "Некоторые плагины специально искажают звук (сатурация, дисторшн)<br>Им часто нужен горячий сигнал для работы<br>Но даже им нужен контроль: не дай им клипповать выход<br><br>Используй Output Gain на самом плагине<br>Или Trim после него, чтобы вернуть уровень в норму<br>Творческое искажение ≠ неконтролируемый клиппинг",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Saturation</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div></div>`,
        question: "Нужен ли Trim после сатуратора?",
        options: ["Нет, пусть будет громко", "Да, чтобы компенсировать добавленную громкость", "Только если клиппует"],
        correct: 1,
        solution: "Сатураторы часто добавляют громкость<br>Trim после них возвращает баланс<br>Это позволяет сравнивать 'до' и 'после' честно"
      },
      {
        title: "Чек-лист Gain Staging",
        body: `Перед началом сведения проверь цепь<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Входные уровни около -18 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Нет клиппинга на треках<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Headroom на мастере -6 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Trims настроены между плагинами<br><br>Это занимает 10 минут, спасает микс`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Input</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>No Clip</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Headroom</div></div></div>`,
        question: "Какой headroom должен быть на мастере?",
        options: ["0 dBFS", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Оставляй -6 dBFS на мастере<br>Проверь отсутствие клиппинга на треках<br>Настрой Trims между плагинами"
      },
      {
        title: "Распространённые ошибки",
        body: "Ошибка №1: запись слишком тихо (боязнь клиппа)<br>Ошибка №2: запись слишком громко (в красный цвет)<br>Ошибка №3: игнорирование уровней между плагинами<br><br>Ошибка №4: подъём фейдера вместо Trim<br>Ошибка №5: клиппинг на групповых шинах<br>Ошибка №6: отсутствие headroom на мастере",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Low</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No Trim</div></div></div>`,
        question: "Какая ошибка самая частая?",
        options: ["Запись в красный цвет", "Игнорирование уровней между плагинами", "Слишком тихая запись"],
        correct: 1,
        solution: "Чаще всего забывают про уровни МЕЖДУ плагинами<br>Это приводит к накоплению громкости и искажениям<br>Используй Trim после каждого этапа"
      },
      {
        title: "Итог",
        body: "Gain Staging — это дисциплина, а не магия<br>Она требует внимания, но окупается чистотой звука<br>Начни с малого: настрой входные уровни<br><br>Потом добавь Trims между плагинами<br>Следи за headroom на мастере<br>Твой микс станет прозрачнее и мощнее",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Start</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Pro</div></div></div>`,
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
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:60%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dB</span><span class="mid">-12 dB</span><span>-Inf</span></div></div>`,
        question: "What is the goal of Gain Staging?",
        options: ["Maximum volume", "Optimal level without distortion and noise", "Minimum level"],
        correct: 1,
        solution: "The goal is optimal signal for every device in the chain<br>Avoid clipping (too loud) and noise (too quiet)<br>This is the foundation of a clean mix"
      },
      {
        title: "Headroom",
        body: "Headroom is the volume margin before 0 dBFS (clipping)<br>Leave at least -6 dBFS peak headroom on the master bus<br>This is needed for track summing and final limiter<br><br>Without headroom, mastering is impossible<br>The limiter will work aggressively and kill dynamics<br>Professionals always leave space at the top",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">0 dBFS<br>(Clip)</div></div><div class="dyn-arrow">↓</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">-6 dB<br>(Safe)</div></div></div>`,
        question: "How much headroom to leave on master?",
        options: ["0 dB (maximum)", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Leave -6 dBFS peak headroom on master<br>This is needed for summing and limiter work<br>Never hit 0 dBFS during mixing"
      },
      {
        title: "Plugin Levels",
        body: "Most analog emulators are calibrated for -18 dBFS = 0 VU<br>If you feed -3 dBFS into a plugin, it will distort<br>If you feed -30 dBFS, it will sound dull and noisy<br><br>Keep average level (RMS) around -18...-12 dBFS<br>Peaks can be higher, but average power matters<br>Read plugin manuals — some have specific requirements",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot<br>Distortion</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">-18 dBFS<br>Sweet Spot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Too Low<br>Noise</div></div></div>`,
        question: "What level is ideal for analog emulators?",
        options: ["Close to 0 dBFS", "Around -18 dBFS", "As quiet as possible"],
        correct: 1,
        solution: "Analog emulators love -18 dBFS (0 VU)<br>At higher levels they distort<br>At lower levels they lose character and add noise"
      },
      {
        title: "Trim Before Plugin",
        body: "Use a trim/gain plugin before every important processor<br>If signal is too hot, cut it to -18 dBFS<br>If too quiet, boost it<br><br>This is called 'gain staging within the chain'<br>It ensures every plugin works correctly<br>Don't rely only on fader — it changes level after plugins",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Track</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div></div>`,
        question: "Why use Trim before a plugin?",
        options: ["For looks", "To feed optimal level to plugin", "To make it quieter"],
        correct: 1,
        solution: "Trim corrects level BEFORE entering the plugin<br>This ensures correct processor operation<br>Fader changes level AFTER, which doesn't help the plugin"
      },
      {
        title: "Fader vs Trim",
        body: "Fader changes channel output volume<br>Trim changes input volume to plugin or bus<br>Use Trim to adjust processing chain<br>Use Fader for mix balance<br><br>Don't confuse them: raising fader doesn't change plugin input<br>Raising trim sends stronger signal to plugin<br>Correct usage saves time",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>(Input)</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Fader<br>(Output)</div></div></div>`,
        question: "What affects plugin input level?",
        options: ["Fader", "Trim", "Master Volume"],
        correct: 1,
        solution: "Trim is BEFORE plugin and affects its input<br>Fader is AFTER plugin and affects output<br>Use Trim to adjust processor"
      },
      {
        title: "Noise Floor",
        body: "Every device adds some noise<br>If signal is too quiet, noise becomes audible<br>If signal is optimal, noise is hidden under useful signal<br><br>Gain Staging raises useful signal above noise<br>This improves Signal-to-Noise Ratio (SNR)<br>Especially important when recording through many plugins",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Signal</div></div><div class="dyn-block"><div class="dyn-bar" style="height:10px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Noise</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Good SNR</div></div></div>`,
        question: "How does Gain Staging fight noise?",
        options: ["Removes noise completely", "Raises signal above noise", "Makes noise louder"],
        correct: 1,
        solution: "Optimal level hides noise under useful signal<br>This improves Signal-to-Noise Ratio (SNR)<br>Noise never disappears completely but becomes unnoticeable"
      },
      {
        title: "Digital Clipping",
        body: "In digital, 0 dBFS is a hard ceiling<br>Exceeding it causes square waves (clipping)<br>It sounds harsh and unpleasant<br><br>Analog consoles could overload softly<br>Digital cuts without warning<br>Watch clipping indicators at every stage",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Clean</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">CLIP!</div></div></div>`,
        question: "What happens when exceeding 0 dBFS?",
        options: ["Soft saturation", "Hard clipping", "Nothing"],
        correct: 1,
        solution: "Digital clipping is hard limiting<br>Sound becomes harsh and dirty<br>Avoid red color on DAW meters"
      },
      {
        title: "Bus Summing",
        body: "When you sum 10 tracks at -12 dBFS, the sum will be louder<br>10 log10(10) ≈ +10 dB theoretically, but practically +6-8 dB<br>If each track is close to 0, the bus will clip immediately<br><br>That's why headroom on individual tracks is important<br>Group buses also need control<br>Master bus should stay in green zone",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">+</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">BUS</div></div></div>`,
        question: "Why is sum of tracks louder than individual?",
        options: ["DAW magic", "Physics of signal addition", "Monitor error"],
        correct: 1,
        solution: "Signals sum up, increasing total amplitude<br>10 tracks at -12 dBFS will give about -4...-6 dBFS on bus<br>Leave headroom on each track"
      },
      {
        title: "Practice: Vocal Chain",
        body: "Example of proper vocal chain:<br>1. Input: -18 dBFS (average)<br>2. Tuner: receives -18 dBFS, outputs -18 dBFS<br>3. EQ: receives -18 dBFS, may add +2 dB<br>4. Trim after EQ: cut back to -18 dBFS<br>5. Compressor: receives -18 dBFS<br><br>Thus every stage works in its comfort zone",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">In<br>-18</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">EQ<br>+2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>-2</div></div></div>`,
        question: "What to do if EQ added volume?",
        options: ["Leave it", "Cut with Trim after EQ", "Raise fader"],
        correct: 1,
        solution: "If EQ added gain, cut it with Trim after<br>This returns signal to optimal level for next plugin<br>Keeps uniform level throughout the chain"
      },
      {
        title: "Colored Plugins",
        body: "Some plugins intentionally distort sound (saturation, distortion)<br>They often need hot signal to work<br>But even they need control: don't let them clip output<br><br>Use Output Gain on the plugin itself<br>Or Trim after it to return level to normal<br>Creative distortion ≠ uncontrolled clipping",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Saturation</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div></div>`,
        question: "Is Trim needed after saturator?",
        options: ["No, let it be loud", "Yes, to compensate added volume", "Only if clipping"],
        correct: 1,
        solution: "Saturators often add volume<br>Trim after them restores balance<br>This allows honest 'before/after' comparison"
      },
      {
        title: "Gain Staging Checklist",
        body: `Before mixing, check the chain<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Input levels around -18 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>No clipping on tracks<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Headroom on master -6 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Trims adjusted between plugins<br><br>This takes 10 minutes, saves the mix`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Input</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>No Clip</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Headroom</div></div></div>`,
        question: "What headroom should be on master?",
        options: ["0 dBFS", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Leave -6 dBFS on master<br>Check no clipping on tracks<br>Adjust Trims between plugins"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: recording too quietly (fear of clipping)<br>Mistake #2: recording too loudly (into red)<br>Mistake #3: ignoring levels between plugins<br><br>Mistake #4: raising fader instead of Trim<br>Mistake #5: clipping on group buses<br>Mistake #6: no headroom on master",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Low</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No Trim</div></div></div>`,
        question: "What is the most common mistake?",
        options: ["Recording into red", "Ignoring levels between plugins", "Recording too quietly"],
        correct: 1,
        solution: "Most often people forget levels BETWEEN plugins<br>This leads to accumulated volume and distortion<br>Use Trim after every stage"
      },
      {
        title: "Conclusion",
        body: "Gain Staging is discipline, not magic<br>It requires attention but pays off with sound clarity<br>Start small: adjust input levels<br><br>Then add Trims between plugins<br>Watch headroom on master<br>Your mix will become clearer and more powerful",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Start</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Pro</div></div></div>`,
        question: "What is main thing in Gain Staging?",
        options: ["Complex plugins", "Discipline and attention", "Expensive gear"],
        correct: 1,
        solution: "Main thing is discipline of level control<br>Start with input levels and Trims<br>Result will be noticeable immediately"
      }
    ]
  },
  es: {
    moduleName: "Módulo 05",
    moduleTitle: "Gain Staging",
    completeTitle: "Módulo completado",
    completeText: "¡Buen trabajo! Vuelve al mapa del curso.",
    backText: "Volver al mapa del curso",
    nextBtn: "Siguiente",
    solutionLabel: "Solución",
    cards: [
      {
        title: "¿Qué es Gain Staging?",
        body: "Gain Staging es gestionar el nivel de señal en cada etapa de la cadena<br>Objetivo: señal óptima sin clipping ni ruido excesivo<br>Un buen gain staging da una mezcla limpia y transparente<br><br>Demasiado bajo = ruido de plugins y preamps<br>Demasiado alto = distorsión y pérdida de dinámica<br>El equilibrio es la clave del sonido profesional",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:60%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dB</span><span class="mid">-12 dB</span><span>-Inf</span></div></div>`,
        question: "¿Cuál es el objetivo del Gain Staging?",
        options: ["Volumen máximo", "Nivel óptimo sin distorsión ni ruido", "Nivel mínimo"],
        correct: 1,
        solution: "El objetivo es la señal óptima para cada dispositivo en la cadena<br>Evita el clipping (demasiado alto) y el ruido (demasiado bajo)<br>Esta es la base de una mezcla limpia"
      },
      {
        title: "Headroom",
        body: "Headroom es el margen de volumen antes de 0 dBFS (clipping)<br>Deja al menos -6 dBFS de margen pico en el bus maestro<br>Esto es necesario para la suma de pistas y el limitador final<br><br>Sin headroom, el mastering es imposible<br>El limitador trabajará agresivamente y matará la dinámica<br>Los profesionales siempre dejan espacio arriba",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">0 dBFS<br>(Clip)</div></div><div class="dyn-arrow">↓</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">-6 dB<br>(Safe)</div></div></div>`,
        question: "¿Cuánto headroom dejar en el master?",
        options: ["0 dB (máximo)", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Deja -6 dBFS de margen pico en el master<br>Esto es necesario para la suma y el trabajo del limitador<br>Nunca llegues a 0 dBFS durante la mezcla"
      },
      {
        title: "Niveles de plugins",
        body: "La mayoría de emuladores analógicos están calibrados para -18 dBFS = 0 VU<br>Si alimentas un plugin con -3 dBFS, distorsionará<br>Si alimentas con -30 dBFS, sonará apagado y ruidoso<br><br>Mantén el nivel promedio (RMS) alrededor de -18...-12 dBFS<br>Los picos pueden ser más altos, pero la potencia promedio importa<br>Lee los manuales de los plugins — algunos tienen requisitos específicos",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot<br>Distorsión</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">-18 dBFS<br>Punto ideal</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Too Low<br>Ruido</div></div></div>`,
        question: "¿Qué nivel es ideal para emuladores analógicos?",
        options: ["Cerca de 0 dBFS", "Alrededor de -18 dBFS", "Lo más bajo posible"],
        correct: 1,
        solution: "Los emuladores analógicos aman -18 dBFS (0 VU)<br>A niveles más altos distorsionan<br>A niveles más bajos pierden carácter y añaden ruido"
      },
      {
        title: "Trim antes del plugin",
        body: "Usa un plugin trim/gain antes de cada procesador importante<br>Si la señal es demasiado fuerte, córtala a -18 dBFS<br>Si es demasiado baja, súbela<br><br>Esto se llama 'gain staging dentro de la cadena'<br>Garantiza que cada plugin funcione correctamente<br>No confíes solo en el fader — cambia el nivel después de los plugins",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Track</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div></div>`,
        question: "¿Por qué usar Trim antes de un plugin?",
        options: ["Por estética", "Para alimentar nivel óptimo al plugin", "Para hacerlo más bajo"],
        correct: 1,
        solution: "Trim corrige el nivel ANTES de entrar al plugin<br>Esto asegura el correcto funcionamiento del procesador<br>El fader cambia el nivel DESPUÉS, lo que no ayuda al plugin"
      },
      {
        title: "Fader vs Trim",
        body: "El fader cambia el volumen de salida del canal<br>Trim cambia el volumen de entrada al plugin o bus<br>Usa Trim para ajustar la cadena de procesamiento<br>Usa Fader para el balance de la mezcla<br><br>No los confundas: subir el fader no cambia la entrada del plugin<br>Subir el trim envía señal más fuerte al plugin<br>El uso correcto ahorra tiempo",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>(Entrada)</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Fader<br>(Salida)</div></div></div>`,
        question: "¿Qué afecta el nivel de entrada del plugin?",
        options: ["Fader", "Trim", "Volumen Master"],
        correct: 1,
        solution: "Trim está ANTES del plugin y afecta su entrada<br>Fader está DESPUÉS del plugin y afecta la salida<br>Usa Trim para ajustar el procesador"
      },
      {
        title: "Piso de ruido",
        body: "Cada dispositivo añade algo de ruido<br>Si la señal es demasiado baja, el ruido se vuelve audible<br>Si la señal es óptima, el ruido se oculta bajo la señal útil<br><br>Gain Staging eleva la señal útil sobre el ruido<br>Esto mejora la Relación Señal/Ruido (SNR)<br>Especialmente importante al grabar a través de muchos plugins",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Señal</div></div><div class="dyn-block"><div class="dyn-bar" style="height:10px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Ruido</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Buena SNR</div></div></div>`,
        question: "¿Cómo combate el Gain Staging el ruido?",
        options: ["Elimina el ruido completamente", "Eleva la señal sobre el ruido", "Hace el ruido más fuerte"],
        correct: 1,
        solution: "El nivel óptimo oculta el ruido bajo la señal útil<br>Esto mejora la Relación Señal/Ruido (SNR)<br>El ruido nunca desaparece completamente pero se vuelve imperceptible"
      },
      {
        title: "Clipping digital",
        body: "En digital, 0 dBFS es un techo rígido<br>Superarlo causa ondas cuadradas (clipping)<br>Suena áspero y desagradable<br><br>Las consolas analógicas podían sobrecargarse suavemente<br>El digital corta sin aviso<br>Vigila los indicadores de clipping en cada etapa",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Limpio</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">CLIP!</div></div></div>`,
        question: "¿Qué pasa al superar 0 dBFS?",
        options: ["Saturación suave", "Clipping duro", "Nada"],
        correct: 1,
        solution: "El clipping digital es limitación dura<br>El sonido se vuelve áspero y sucio<br>Evita el color rojo en los medidores del DAW"
      },
      {
        title: "Suma de buses",
        body: "Cuando sumas 10 pistas a -12 dBFS, la suma será más fuerte<br>10 log10(10) ≈ +10 dB teóricamente, pero prácticamente +6-8 dB<br>Si cada pista está cerca de 0, el bus clipará inmediatamente<br><br>Por eso es importante el headroom en pistas individuales<br>Los buses de grupo también necesitan control<br>El bus maestro debe permanecer en zona verde",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">+</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">BUS</div></div></div>`,
        question: "¿Por qué la suma de pistas es más fuerte?",
        options: ["Magia del DAW", "Física de adición de señales", "Error de monitores"],
        correct: 1,
        solution: "Las señales se suman, aumentando la amplitud total<br>10 pistas a -12 dBFS darán unos -4...-6 dBFS en el bus<br>Deja headroom en cada pista"
      },
      {
        title: "Práctica: Cadena vocal",
        body: "Ejemplo de cadena vocal correcta:<br>1. Entrada: -18 dBFS (promedio)<br>2. Afinador: recibe -18 dBFS, entrega -18 dBFS<br>3. EQ: recibe -18 dBFS, puede añadir +2 dB<br>4. Trim después del EQ: corta de nuevo a -18 dBFS<br>5. Compresor: recibe -18 dBFS<br><br>Así cada etapa trabaja en su zona de confort",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">In<br>-18</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">EQ<br>+2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>-2</div></div></div>`,
        question: "¿Qué hacer si el EQ añadió volumen?",
        options: ["Dejarlo así", "Cortar con Trim después del EQ", "Subir el fader"],
        correct: 1,
        solution: "Si el EQ añadió ganancia, córtala con Trim después<br>Esto devuelve la señal al nivel óptimo para el siguiente plugin<br>Mantiene nivel uniforme en toda la cadena"
      },
      {
        title: "Plugins con color",
        body: "Algunos plugins distorsionan intencionadamente el sonido (saturación, distorsión)<br>A menudo necesitan señal fuerte para funcionar<br>Pero incluso ellos necesitan control: no dejes que clipen la salida<br><br>Usa Output Gain en el propio plugin<br>O Trim después para devolver el nivel a la normalidad<br>Distorsión creativa ≠ clipping incontrolado",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Saturación</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div></div>`,
        question: "¿Se necesita Trim después de un saturador?",
        options: ["No, déjalo fuerte", "Sí, para compensar el volumen añadido", "Solo si clipa"],
        correct: 1,
        solution: "Los saturadores a menudo añaden volumen<br>El Trim después restaura el equilibrio<br>Esto permite comparar 'antes/después' honestamente"
      },
      {
        title: "Lista de verificación Gain Staging",
        body: `Antes de mezclar, verifica la cadena<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Niveles de entrada alrededor de -18 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Sin clipping en pistas<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Headroom en master -6 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>Trims ajustados entre plugins<br><br>Esto toma 10 minutos, salva la mezcla`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Entrada</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>No Clip</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Headroom</div></div></div>`,
        question: "¿Qué headroom debe haber en el master?",
        options: ["0 dBFS", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "Deja -6 dBFS en el master<br>Verifica que no haya clipping en pistas<br>Ajusta Trims entre plugins"
      },
      {
        title: "Errores comunes",
        body: "Error #1: grabar demasiado bajo (miedo al clipping)<br>Error #2: grabar demasiado alto (en rojo)<br>Error #3: ignorar niveles entre plugins<br><br>Error #4: subir fader en lugar de Trim<br>Error #5: clipping en buses de grupo<br>Error #6: sin headroom en master",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Low</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No Trim</div></div></div>`,
        question: "¿Cuál es el error más común?",
        options: ["Grabar en rojo", "Ignorar niveles entre plugins", "Grabar demasiado bajo"],
        correct: 1,
        solution: "Lo más común es olvidar niveles ENTRE plugins<br>Esto lleva a acumulación de volumen y distorsión<br>Usa Trim después de cada etapa"
      },
      {
        title: "Conclusión",
        body: "Gain Staging es disciplina, no magia<br>Requiere atención pero paga con claridad de sonido<br>Empieza pequeño: ajusta niveles de entrada<br><br>Luego añade Trims entre plugins<br>Vigila headroom en master<br>Tu mezcla será más clara y potente",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Inicio</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Pro</div></div></div>`,
        question: "¿Qué es lo principal en Gain Staging?",
        options: ["Plugins complejos", "Disciplina y atención", "Equipo caro"],
        correct: 1,
        solution: "Lo principal es la disciplina de control de niveles<br>Empieza con niveles de entrada y Trims<br>El resultado será notable inmediatamente"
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
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:60%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dB</span><span class="mid">-12 dB</span><span>-Inf</span></div></div>`,
        question: "ゲインステージングの目標は？",
        options: ["最大音量", "歪みとノイズのない最適レベル", "最小レベル"],
        correct: 1,
        solution: "目標はチェーン内のすべてのデバイスに最適な信号です<br>クリッピング（高すぎる）とノイズ（低すぎる）を避けます<br>これがクリーンなミックスの基礎です"
      },
      {
        title: "ヘッドルーム",
        body: "ヘッドルームは0 dBFS（クリッピング）前の音量マージンです<br>マスターバスに少なくとも-6 dBFSのピークヘッドルームを残してください<br>これはトラックの合計と最終リミッターに必要です<br><br>ヘッドルームなしではマスタリングは不可能です<br>リミッターは攻撃的に働き、ダイナミクスを殺します<br>プロは常に上部にスペースを残します",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">0 dBFS<br>(Clip)</div></div><div class="dyn-arrow">↓</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">-6 dB<br>(Safe)</div></div></div>`,
        question: "マスターにどのくらいのヘッドルームを残す？",
        options: ["0 dB (最大)", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "マスターに-6 dBFSのピークヘッドルームを残してください<br>これは合計とリミッターの作業に必要です<br>ミキシング中に0 dBFSに到達しないでください"
      },
      {
        title: "プラグインレベル",
        body: "ほとんどのアナログエミュレーターは-18 dBFS = 0 VU用に調整されています<br>プラグインに-3 dBFSを入力すると歪みます<br>-30 dBFSを入力すると、鈍くノイジーに聞こえます<br><br>平均レベル（RMS）を-18...-12 dBFS前後に保ってください<br>ピークは高くても構いませんが、平均電力が重要です<br>プラグインのマニュアルを読んでください — 一部には特定の要件があります",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot<br>Distortion</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">-18 dBFS<br>Sweet Spot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Too Low<br>Noise</div></div></div>`,
        question: "アナログエミュレーターに理想的なレベルは？",
        options: ["0 dBFSに近い", "約-18 dBFS", "できるだけ静かに"],
        correct: 1,
        solution: "アナログエミュレーターは-18 dBFS (0 VU) を好みます<br>それより高いレベルでは歪みます<br>それより低いレベルではキャラクターを失い、ノイズを追加します"
      },
      {
        title: "プラグイン前のTrim",
        body: "重要なプロセッサーの前にtrim/gainプラグインを使用してください<br>信号が熱すぎる場合は、-18 dBFSにカットしてください<br>低すぎる場合は、ブーストしてください<br><br>これは「チェーン内のゲインステージング」と呼ばれます<br>すべてのプラグインが正しく動作することを保証します<br>フェーダーだけに頼らないでください — プラグイン後にレベルを変更します",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Track</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div></div>`,
        question: "プラグイン前にTrimを使う理由は？",
        options: ["見栄えのため", "プラグインに最適レベルを与えるため", "静かくするため"],
        correct: 1,
        solution: "Trimはプラグインに入る前にレベルを補正します<br>これによりプロセッサーの正しい動作を保証します<br>フェーダーは後でレベルを変更し、プラグインには役立ちません"
      },
      {
        title: "Fader vs Trim",
        body: "Faderはチャンネル出力音量を変更します<br>Trimはプラグインまたはバスへの入力音量を変更します<br>処理チェーンを調整するにはTrimを使用してください<br>ミックスバランスにはFaderを使用してください<br><br>混同しないでください：フェーダーを上げてもプラグイン入力は変わりません<br>Trimを上げると、プラグインにより強い信号が送られます<br>正しい使用法は時間を節約します",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>(Input)</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Fader<br>(Output)</div></div></div>`,
        question: "プラグイン入力レベルに影響するのは？",
        options: ["Fader", "Trim", "Master Volume"],
        correct: 1,
        solution: "Trimはプラグインの前にあり、その入力に影響します<br>Faderはプラグインの後にあり、出力に影響します<br>プロセッサーを調整するにはTrimを使用してください"
      },
      {
        title: "ノイズフロア",
        body: "すべてのデバイスは多少のノイズを追加します<br>信号が低すぎると、ノイズが聞こえるようになります<br>信号が最適だと、ノイズは有用な信号の下に隠れます<br><br>ゲインステージングは有用な信号をノイズの上に持ち上げます<br>これにより信号対雑音比（SNR）が改善されます<br>多くのプラグインを通じて録音する際に特に重要です",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Signal</div></div><div class="dyn-block"><div class="dyn-bar" style="height:10px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Noise</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Good SNR</div></div></div>`,
        question: "ゲインステージングはノイズとどう戦う？",
        options: ["ノイズを完全に取り除く", "信号をノイズの上に持ち上げる", "ノイズを大きくする"],
        correct: 1,
        solution: "最適レベルは有用な信号の下にノイズを隠します<br>これにより信号対雑音比（SNR）が改善されます<br>ノイズは完全になくなりませんが、目立たなくなります"
      },
      {
        title: "デジタルクリッピング",
        body: "デジタルでは、0 dBFSは硬い天井です<br>超えると方形波（クリッピング）が発生します<br>鋭く不快に聞こえます<br><br>アナログコンソールは柔らかくオーバーロードできました<br>デジタルは警告なくカットします<br>各段階でクリッピングインジケーターを確認してください",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Clean</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">CLIP!</div></div></div>`,
        question: "0 dBFSを超えると何が起こる？",
        options: ["ソフトサチュレーション", "ハードクリッピング", "何も起こらない"],
        correct: 1,
        solution: "デジタルクリッピングはハードリミティングです<br>音が鋭く汚くなります<br>DAWメーターの赤色を避けてください"
      },
      {
        title: "バス合計",
        body: "-12 dBFSの10トラックを合計すると、合計はより大きくなります<br>10 log10(10) ≈ 理論的には+10 dB、実際には+6-8 dB<br>各トラックが0に近い場合、バスはすぐにクリップします<br><br>そのため、個別トラックでのヘッドルームが重要です<br>グループバスも制御が必要です<br>マスターバスはグリーンゾーンにとどまるべきです",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">+</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">BUS</div></div></div>`,
        question: "なぜトラックの合計は個別より大きい？",
        options: ["DAWの魔法", "信号加算の物理", "モニターエラー"],
        correct: 1,
        solution: "信号は合計され、総振幅を増加させます<br>-12 dBFSの10トラックはバスで約-4...-6 dBFSになります<br>各トラックにヘッドルームを残してください"
      },
      {
        title: "実践：ボーカルチェーン",
        body: "適切なボーカルチェーンの例：<br>1. 入力：-18 dBFS（平均）<br>2. チューナー：-18 dBFSを受け取り、-18 dBFSを出力<br>3. EQ：-18 dBFSを受け取り、+2 dBを追加可能<br>4. EQ後のTrim：再び-18 dBFSにカット<br>5. コンプレッサー：-18 dBFSを受け取る<br><br>こうして各段階が快適ゾーンで動作します",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">In<br>-18</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">EQ<br>+2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>-2</div></div></div>`,
        question: "EQが音量を追加したらどうする？",
        options: ["そのままにする", "EQ後にTrimでカット", "フェーダーを上げる"],
        correct: 1,
        solution: "EQがゲインを追加した場合、その後Trimでカットしてください<br>これにより信号を次のプラグインの最適レベルに戻します<br>チェーン全体で均一なレベルを維持します"
      },
      {
        title: "カラープラグイン",
        body: "一部のプラグインは意図的に音を歪めます（サチュレーション、ディストーション）<br>動作にはしばしばホット信号が必要です<br>しかし、それらにも制御が必要です：出力をクリップさせないでください<br><br>プラグイン自体のOutput Gainを使用してください<br>またはその後Trimを使用してレベルを正常に戻してください<br>創造的な歪み ≠ 制御されていないクリッピング",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Saturation</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div></div>`,
        question: "サチュレーターの後にTrimが必要？",
        options: ["いいえ、大きくしましょう", "はい、追加された音量を補償するため", "クリップする場合のみ"],
        correct: 1,
        solution: "サチュレーターはしばしば音量を追加します<br>それらの後のTrimはバランスを回復します<br>これにより「前/後」の正直な比較が可能になります"
      },
      {
        title: "ゲインステージングチェックリスト",
        body: `ミキシング前にチェーンを確認<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>入力レベルは約-18 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>トラックにクリッピングなし<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>マスターのヘッドルーム -6 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>プラグイン間のTrim調整<br><br>これで10分かかりますが、ミックスを救います`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Input</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>No Clip</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Headroom</div></div></div>`,
        question: "マスターにどのくらいのヘッドルームが必要？",
        options: ["0 dBFS", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "マスターに-6 dBFSを残してください<br>トラックにクリッピングがないか確認<br>プラグイン間でTrimを調整"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：あまりにも静かに録音（クリッピングへの恐怖）<br>間違い#2：あまりにも大きく録音（赤色へ）<br>間違い#3：プラグイン間のレベルを無視<br><br>間違い#4：Trimではなくフェーダーを上げる<br>間違い#5：グループバスでのクリッピング<br>間違い#6：マスターにヘッドルームなし",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Low</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No Trim</div></div></div>`,
        question: "最もよくある間違いは？",
        options: ["赤色で録音", "プラグイン間のレベルを無視", "あまりにも静かに録音"],
        correct: 1,
        solution: "最もよくあるのはプラグイン間のレベルを忘れることです<br>これにより音量の蓄積と歪みにつながります<br>各段階の後にTrimを使用してください"
      },
      {
        title: "結論",
        body: "ゲインステージングは魔法ではなく規律です<br>注意が必要ですが、音の明瞭さで報われます<br>小さく始めましょう：入力レベルを調整<br><br>次にプラグイン間にTrimを追加<br>マスターのヘッドルームを確認<br>あなたのミックスはよりクリアで強力になります",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Start</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Pro</div></div></div>`,
        question: "ゲインステージングで最も重要なのは？",
        options: ["複雑なプラグイン", "規律と注意", "高価な機器"],
        correct: 1,
        solution: "最も重要なのはレベル制御の規律です<br>入力レベルとTrimから始めてください<br>結果はすぐに気付きます"
      }
    ]
  },
  ko: {
    moduleName: "모듈 05",
    moduleTitle: "게인 스테이징",
    completeTitle: "모듈 완료",
    completeText: "수고하셨습니다! 코스 맵으로 돌아가세요.",
    backText: "코스 맵으로 돌아가기",
    nextBtn: "다음",
    solutionLabel: "해설",
    cards: [
      {
        title: "게인 스테이징이란?",
        body: "게인 스테이징은 체인의 각 단계에서 신호 레벨을 관리하는 것입니다<br>목표: 클리핑이나 과도한 노이즈 없는 최적 신호<br>적절한 게인 스테이징은 깨끗하고 투명한 믹스를 제공합니다<br><br>너무 낮음 = 플러그인 및 프리앰프 노이즈<br>너무 높음 = 왜곡과 다이내믹스 손실<br>균형이 프로페셔널 사운드의 핵심입니다",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:60%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dB</span><span class="mid">-12 dB</span><span>-Inf</span></div></div>`,
        question: "게인 스테이징의 목표는?",
        options: ["최대 볼륨", "왜곡과 노이즈 없는 최적 레벨", "최소 레벨"],
        correct: 1,
        solution: "목표는 체인의 모든 장치에 최적 신호를 제공하는 것입니다<br>클리핑(너무 높음)과 노이즈(너무 낮음)를 피하세요<br>이것이 깨끗한 믹스의 기초입니다"
      },
      {
        title: "헤드룸",
        body: "헤드룸은 0 dBFS(클리핑) 이전의 볼륨 마진입니다<br>마스터 버스에 최소 -6 dBFS 피크 헤드룸을 남기세요<br>이는 트랙 합산과 최종 리미터에 필요합니다<br><br>헤드룸 없이는 마스터링이 불가능합니다<br>리미터가 공격적으로 작동하여 다이내믹스를 죽입니다<br>프로는 항상 상단에 공간을 남깁니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">0 dBFS<br>(Clip)</div></div><div class="dyn-arrow">↓</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">-6 dB<br>(Safe)</div></div></div>`,
        question: "마스터에 얼마나 많은 헤드룸을 남겨야 하나요?",
        options: ["0 dB (최대)", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "마스터에 -6 dBFS 피크 헤드룸을 남기세요<br>이는 합산과 리미터 작업에 필요합니다<br>믹싱 중 0 dBFS에 도달하지 마세요"
      },
      {
        title: "플러그인 레벨",
        body: "대부분의 아날로그 에뮬레이터는 -18 dBFS = 0 VU로 보정됩니다<br>플러그인에 -3 dBFS를 입력하면 왜곡됩니다<br>-30 dBFS를 입력하면 둔하고 노이즈가 많습니다<br><br>평균 레벨(RMS)을 -18...-12 dBFS 정도로 유지하세요<br>피크는 더 높을 수 있지만 평균 전력이 중요합니다<br>플러그인 매뉴얼을 읽으세요 — 일부는 특정 요구사항이 있습니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot<br>Distortion</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">-18 dBFS<br>Sweet Spot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Too Low<br>Noise</div></div></div>`,
        question: "아날로그 에뮬레이터에 이상적인 레벨은?",
        options: ["0 dBFS 근처", "약 -18 dBFS", "가능한 한 조용하게"],
        correct: 1,
        solution: "아날로그 에뮬레이터는 -18 dBFS (0 VU)를 좋아합니다<br>더 높은 레벨에서는 왜곡됩니다<br>더 낮은 레벨에서는 캐릭터를 잃고 노이즈를 추가합니다"
      },
      {
        title: "플러그인 전 Trim",
        body: "각 중요한 프로세서 앞에 trim/gain 플러그인을 사용하세요<br>신호가 너무 뜨거우면 -18 dBFS로 자르세요<br>너무 낮으면 부스트하세요<br><br>이를 '체인 내 게인 스테이징'이라고 합니다<br>모든 플러그인이 올바르게 작동하도록 보장합니다<br>페이드에만 의존하지 마세요 — 플러그인 후에 레벨을 변경합니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Track</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div></div>`,
        question: "플러그인 전에 Trim을 사용하는 이유는?",
        options: ["보기 좋게", "플러그인에 최적 레벨을 공급하기 위해", "조용하게 만들기 위해"],
        correct: 1,
        solution: "Trim은 플러그인 진입 전 레벨을 보정합니다<br>이렇게 하면 프로세서의 올바른 작동을 보장합니다<br>페이드는 나중에 레벨을 변경하므로 플러그인에 도움이 되지 않습니다"
      },
      {
        title: "Fader vs Trim",
        body: "Fader는 채널 출력 볼륨을 변경합니다<br>Trim은 플러그인 또는 버스로의 입력 볼륨을 변경합니다<br>처리 체인을 조정하려면 Trim을 사용하세요<br>믹스 밸런스에는 Fader를 사용하세요<br><br>혼동하지 마세요: 페이드를 올려도 플러그인 입력은 변하지 않습니다<br>Trim을 올리면 플러그인에 더 강한 신호가 전송됩니다<br>올바른 사용법은 시간을 절약합니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>(Input)</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Plugin</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Fader<br>(Output)</div></div></div>`,
        question: "플러그인 입력 레벨에 영향을 미치는 것은?",
        options: ["Fader", "Trim", "Master Volume"],
        correct: 1,
        solution: "Trim은 플러그인 전에 있으며 입력에 영향을 줍니다<br>Fader는 플러그인 후에 있으며 출력에 영향을 줍니다<br>프로세서를 조정하려면 Trim을 사용하세요"
      },
      {
        title: "노이즈 플로어",
        body: "모든 장치는 약간의 노이즈를 추가합니다<br>신호가 너무 낮으면 노이즈가 들립니다<br>신호가 최적이면 노이즈는 유용한 신호 아래에 숨습니다<br><br>게인 스테이징은 유용한 신호를 노이즈 위로 올립니다<br>이렇게 하면 신호 대 잡음비(SNR)가 개선됩니다<br>많은 플러그인을 통해 녹음할 때 특히 중요합니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:20px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Signal</div></div><div class="dyn-block"><div class="dyn-bar" style="height:10px;background:#8E8E93;border-radius:8px;"></div><div class="dyn-bar-label">Noise</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Good SNR</div></div></div>`,
        question: "게인 스테이징은 노이즈와 어떻게 싸우나요?",
        options: ["노이즈를 완전히 제거", "신호를 노이즈 위로 올림", "노이즈를 크게 만듦"],
        correct: 1,
        solution: "최적 레벨은 유용한 신호 아래에 노이즈를 숨깁니다<br>이렇게 하면 신호 대 잡음비(SNR)가 개선됩니다<br>노이즈는 완전히 사라지지 않지만 눈에 띄지 않게 됩니다"
      },
      {
        title: "디지털 클리핑",
        body: "디지털에서 0 dBFS는 단단한 천장입니다<br>초과하면 구형파(클리핑)가 발생합니다<br>거칠고 불쾌하게 들립니다<br><br>아날로그 콘솔은 부드럽게 과부하될 수 있었습니다<br>디지털은 경고 없이 자릅니다<br>각 단계에서 클리핑 표시기를 확인하세요",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Clean</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">CLIP!</div></div></div>`,
        question: "0 dBFS를 초과하면 어떻게 되나요?",
        options: ["소프트 새추레이션", "하드 클리핑", "아무 일도 없음"],
        correct: 1,
        solution: "디지털 클리핑은 하드 리미팅입니다<br>소리가 거칠고 더러워집니다<br>DAW 미터의 빨간색을 피하세요"
      },
      {
        title: "버스 합산",
        body: "-12 dBFS의 10개 트랙을 합산하면 합계가 더 커집니다<br>10 log10(10) ≈ 이론적으로 +10 dB, 실제로는 +6-8 dB<br>각 트랙이 0에 가까우면 버스가 즉시 클립됩니다<br><br>그래서 개별 트랙의 헤드룸이 중요합니다<br>그룹 버스도 제어가 필요합니다<br>마스터 버스는 그린 존에 머물러야 합니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T1</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">T2</div></div><div class="dyn-arrow">+</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">BUS</div></div></div>`,
        question: "왜 트랙 합계가 개별보다 큰가요?",
        options: ["DAW 마법", "신호 덧셈의 물리", "모니터 오류"],
        correct: 1,
        solution: "신호가 합쳐져 총 진폭이 증가합니다<br>-12 dBFS의 10개 트랙은 버스에서 약 -4...-6 dBFS가 됩니다<br>각 트랙에 헤드룸을 남기세요"
      },
      {
        title: "실습: 보컬 체인",
        body: "적절한 보컬 체인의 예:<br>1. 입력: -18 dBFS (평균)<br>2. 튜너: -18 dBFS 수신, -18 dBFS 출력<br>3. EQ: -18 dBFS 수신, +2 dB 추가 가능<br>4. EQ 후 Trim: 다시 -18 dBFS로 컷<br>5. 컴프레서: -18 dBFS 수신<br><br>이렇게 각 단계가 편안 영역에서 작동합니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">In<br>-18</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">EQ<br>+2</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim<br>-2</div></div></div>`,
        question: "EQ가 볼륨을 추가하면 어떻게 하나요?",
        options: ["그대로 두기", "EQ 후 Trim으로 컷", "페이드 올리기"],
        correct: 1,
        solution: "EQ가 게인을 추가하면 이후 Trim으로 자르세요<br>이렇게 하면 신호를 다음 플러그인의 최적 레벨로 되돌립니다<br>체인 전체에서 균일한 레벨을 유지합니다"
      },
      {
        title: "컬러 플러그인",
        body: "일부 플러그인은 의도적으로 소리를 왜곡합니다(새추레이션, 디스토션)<br>작동하려면 종종 핫 신호가 필요합니다<br>하지만 이들도 제어가 필요합니다: 출력을 클립시키지 마세요<br><br>플러그인 자체의 Output Gain을 사용하세요<br>또는 이후 Trim을 사용하여 레벨을 정상으로 되돌리세요<br>창의적인 왜곡 ≠ 제어되지 않는 클리핑",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Saturation</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Trim</div></div></div>`,
        question: "새추레이터 후에 Trim이 필요한가요?",
        options: ["아니요, 크게 놔두세요", "예, 추가된 볼륨을 보상하기 위해", "클리핑되는 경우만"],
        correct: 1,
        solution: "새추레이터는 종종 볼륨을 추가합니다<br>이후 Trim은 균형을 회복합니다<br>이렇게 하면 '전/후' 정직한 비교가 가능합니다"
      },
      {
        title: "게인 스테이징 체크리스트",
        body: `믹싱 전에 체인을 확인하세요<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>입력 레벨 약 -18 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>트랙에 클리핑 없음<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>마스터 헤드룸 -6 dBFS<br><svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>플러그인 간 Trim 조정<br><br>이것은 10분 걸리지만 믹스를 구합니다`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Input</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>No Clip</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Headroom</div></div></div>`,
        question: "마스터에 얼마나 많은 헤드룸이 있어야 하나요?",
        options: ["0 dBFS", "-6 dBFS", "-20 dBFS"],
        correct: 1,
        solution: "마스터에 -6 dBFS를 남기세요<br>트랙에 클리핑이 없는지 확인하세요<br>플러그인 간 Trim을 조정하세요"
      },
      {
        title: "흔한 실수",
        body: "실수 #1: 너무 조용하게 녹음(클리핑 공포)<br>실수 #2: 너무 크게 녹음(빨간색으로)<br>실수 #3: 플러그인 간 레벨 무시<br><br>실수 #4: Trim 대신 페이드 올리기<br>실수 #5: 그룹 버스에서 클리핑<br>실수 #6: 마스터에 헤드룸 없음",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Low</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Hot</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No Trim</div></div></div>`,
        question: "가장 흔한 실수는?",
        options: ["빨간색으로 녹음", "플러그인 간 레벨 무시", "너무 조용하게 녹음"],
        correct: 1,
        solution: "가장 흔한 것은 플러그인 간 레벨을 잊는 것입니다<br>이로 인해 볼륨 축적과 왜곡이 발생합니다<br>각 단계 후에 Trim을 사용하세요"
      },
      {
        title: "결론",
        body: "게인 스테이징은 마법이 아닌 규율입니다<br>주의가 필요하지만 사운드 명료도로 보상받습니다<br>작게 시작하세요: 입력 레벨 조정<br><br>다음으로 플러그인 간 Trim 추가<br>마스터 헤드룸 확인<br>당신의 믹스는 더 명확하고 강력해질 것입니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Start</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Pro</div></div></div>`,
        question: "게인 스테이징에서 가장 중요한 것은?",
        options: ["복잡한 플러그인", "규율과 주의", "비싼 장비"],
        correct: 1,
        solution: "가장 중요한 것은 레벨 제어의 규율입니다<br>입력 레벨과 Trim부터 시작하세요<br>결과는 즉시 눈에 띕니다"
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