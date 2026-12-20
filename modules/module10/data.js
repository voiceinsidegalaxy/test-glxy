// ============================================
// МОДУЛЬ 10: VOCAL HEALTH
// Файл: modules/module10/data.js
// Языки: ru / en / ja
// ============================================

const M10_CHK = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

const M10_VISUALS = [
  `<div class="mono-pill">LIVE TISSUE</div>`,

  `<div class="platform-row"><div class="plat-item"><div class="plat-val">2 L</div><div class="plat-bar" style="height:80px;background:#007AFF;"></div><div class="plat-name">Water</div></div><div class="plat-item"><div class="plat-val">40-60%</div><div class="plat-bar" style="height:62px;background:#34C759;"></div><div class="plat-name">Humidity</div></div><div class="plat-item"><div class="plat-val">30 min</div><div class="plat-bar" style="height:46px;background:#FFD700;"></div><div class="plat-name">Absorb</div></div></div>`,

  `<div class="timer-badge">7-9 h</div>`,

  `<div class="phase-wrap"><div class="phase-row"><div class="phase-label">Warm-up</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 Q 12 11 25 15 Q 37 8 50 15 Q 62 5 75 15 Q 87 2 100 15 Q 112 1 125 15 Q 137 1 150 15 Q 162 1 175 15 Q 187 1 200 15" fill="none" stroke="#FFD700" stroke-width="2"/></svg></div></div><div class="phase-row"><div class="phase-label">Cool-down</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 Q 12 1 25 15 Q 37 2 50 15 Q 62 5 75 15 Q 87 8 100 15 Q 112 11 125 15 Q 137 13 150 15 Q 162 14 175 15 Q 187 15 200 15" fill="none" stroke="#007AFF" stroke-width="2"/></svg></div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Hoarse</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Cracks</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">No top<br>end</div></div></div>`,

  `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div></div><div class="graph-name">Whisper<br>high strain</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div></div><div class="graph-name">Soft voice<br>low strain</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Smoke</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Alcohol</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Dry air</div></div></div>`,

  `<div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Water + light meal 3 h before</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FF9500"/><path d="M12 7v6" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle cx="12" cy="17" r="1.4" fill="#fff"/></svg><div class="check-text">Dairy — thicker mucus feel</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FF3B30"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg><div class="check-text">Late fatty meal — reflux risk</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Swollen<br>folds</div></div><div class="dyn-block"><div class="dyn-bar" style="height:74px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Rested<br>voice</div></div></div>`,

  `<div class="timer-badge">30 / 10</div>`,

  `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:88%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">Too loud</span><span class="mid">Comfort</span><span>-Inf</span></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Water</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Sleep</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Warm-up</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Whiskey<br>"warms"</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Whisper<br>"rests"</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Sing<br>through pain</div></div></div>`
];

const MODULE10_DATA = {
  ru: {
    moduleName: "Модуль 10",
    moduleTitle: "Vocal Health",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Голос — живой инструмент",
        body: "Голосовые складки — это ткань, которая смыкается сотни раз в секунду<br>Микрофон можно заменить, складки — нет<br>Усталость, отёк и узелки меняют звук раньше, чем ты это заметишь<br><br>Ни один плагин не восстановит сорванный голос<br>Здоровье — часть продакшена, а не отдельная тема<br>Ты работаешь с телом, а не с файлом",
        question: "Почему здоровье голоса — часть продакшена?",
        options: ["Это отдельная медицинская тема", "Складки нельзя заменить, а звук зависит от их состояния", "Плагины всё исправят"],
        correct: 1,
        solution: "Складки — живая ткань, её не заменишь<br>Отёк и усталость слышны в дубле<br>Сорванный голос не лечится обработкой"
      },
      {
        title: "Гидратация",
        body: "Складки увлажняются изнутри, а не тем, что ты проглотил<br>Вода работает системно: эффект приходит через 30 минут и часы<br>Пей регулярно в течение дня, а не литр перед дублем<br><br>Влажность в комнате 40-60% — сухая студия сушит складки<br>Пар или небулайзер с физраствором увлажняет поверхность<br>Ориентир: около 2 литров воды в день",
        question: "Как правильно увлажнять голос?",
        options: ["Выпить литр воды прямо перед дублем", "Пить регулярно весь день и держать влажность 40-60%", "Проглотить мёд, чтобы смазать складки"],
        correct: 1,
        solution: "Увлажнение системное, эффект через 30+ минут<br>Пей в течение дня, влажность 40-60%<br>Проглоченное не попадает на складки"
      },
      {
        title: "Сон и восстановление",
        body: "Сон — главный ремонт голосового аппарата<br>7-9 часов: без этого верха пропадают, а контроль падает<br>Недосып слышен в дубле раньше, чем в самочувствии<br><br>После голосовой нагрузки нужна тишина, а не разговоры до утра<br>Голос восстанавливается в покое, а не в работе<br>Планируй сессию на время, когда артист выспался",
        question: "Что важнее всего для восстановления голоса?",
        options: ["Витамины перед сессией", "7-9 часов сна и голосовой покой", "Кофе для бодрости"],
        correct: 1,
        solution: "Сон 7-9 часов — основной ремонт<br>Недосып убирает верха и контроль<br>После нагрузки нужна тишина"
      },
      {
        title: "Разогрев и остывание",
        body: "Разогрев 10-15 минут: мычание, губные трели, пение через трубочку<br>Полуперекрытый тракт снижает ударную нагрузку на складки<br>Остывание 3-5 минут тихого мычания после сессии<br><br>Не обрывай голос резко после громкого пения<br>Остывание снимает остаточное напряжение<br>Разогрев и остывание — рамка каждой сессии",
        question: "Что нужно после громкой сессии?",
        options: ["Сразу закончить и уйти", "3-5 минут тихого мычания для остывания", "Ещё час пения на максимуме"],
        correct: 1,
        solution: "Остывание 3-5 минут тихого мычания<br>Резкий обрыв оставляет напряжение<br>Разогрев и остывание — рамка сессии"
      },
      {
        title: "Признаки усталости",
        body: "Осиплость, задержка начала звука, пропавшие верха<br>Срывы на нотах, которые обычно даются легко<br>Нужно больше усилий на тот же результат — это красный флаг<br><br>Боль и жжение — стоп немедленно<br>Усталость накапливается тихо и выстреливает отказом<br>Лучший дубль не стоит травмы",
        question: "Какой признак требует немедленной остановки?",
        options: ["Артист просит паузу", "Боль, жжение и срывы на привычных нотах", "Слишком тихий монитор"],
        correct: 1,
        solution: "Боль и жжение — стоп немедленно<br>Осиплость и пропавшие верха — усталость<br>Дубль не стоит травмы голоса"
      },
      {
        title: "Шёпот, крик, прочистка горла",
        body: "Шёпот нагружает гортань сильнее тихой звучащей речи<br>Форсированный шёпот — это зажим, а не отдых<br>Прочистка горла резко смыкает складки: сотни микротравм за день<br><br>Вместо прочистки — глоток воды или мягкое сглатывание<br>Крик на концерте или в баре стоит дней восстановления<br>Голосовой покой — это тишина, а не шёпот",
        question: "Что действительно даёт голосу отдых?",
        options: ["Шёпот вместо речи", "Тишина и мягкая звучащая речь", "Прочистка горла перед фразой"],
        correct: 1,
        solution: "Покой — это тишина, не шёпот<br>Шёпот и прочистка травмируют складки<br>Вместо прочистки — глоток воды"
      },
      {
        title: "Что сушит и раздражает",
        body: "Курение сушит и воспаляет слизистую — эффект накопительный<br>Алкоголь обезвоживает и притупляет обратную связь: артист не слышит перегруз<br>Сухой воздух кондиционера работает против тебя всю сессию<br><br>Кофеин в больших дозах усиливает сухость<br>Пыль и ароматизаторы раздражают слизистую<br>Проветри студию и включи увлажнитель до приезда артиста",
        question: "Почему алкоголь перед сессией — плохая идея?",
        options: ["Он делает голос ниже", "Обезвоживает и притупляет контроль перегруза", "Он улучшает выносливость"],
        correct: 1,
        solution: "Алкоголь обезвоживает и снижает самоконтроль<br>Курение и сухой воздух сушат слизистую<br>Увлажнитель и проветривание — до сессии"
      },
      {
        title: "Рефлюкс и еда перед сессией",
        body: "Кислота из желудка раздражает складки — это частая скрытая причина осиплости<br>Поздняя жирная еда и лежание после неё провоцируют заброс<br>Не ешь плотно за 2-3 часа до пения и до сна<br><br>Молочка не создаёт слизь, но делает её гуще по ощущению<br>Мёд и чай успокаивают горло, но не касаются складок<br>Вода и лёгкая еда заранее — рабочая схема",
        question: "Когда есть перед сессией?",
        options: ["Плотно прямо перед записью", "Лёгкая еда за 2-3 часа, вода регулярно", "Ничего весь день"],
        correct: 1,
        solution: "Лёгкая еда за 2-3 часа до пения<br>Поздняя жирная еда провоцирует рефлюкс<br>Мёд и чай не попадают на складки"
      },
      {
        title: "Болезнь: не пиши",
        body: "При простуде складки отёчны и уязвимы<br>Пение на отёке — риск кровоизлияния и узелков<br>Голос в болезни звучит тускло, и всё равно придётся перезаписывать<br><br>Перенеси сессию, а не выжимай дубли<br>После болезни возвращайся постепенно, с разогревом<br>Один перенесённый день дешевле месяцев лечения",
        question: "Что делать при простуде у артиста?",
        options: ["Писать тише, но писать", "Перенести сессию и восстановиться", "Петь через боль, потом долечить"],
        correct: 1,
        solution: "Отёчные складки легко травмировать<br>Пение в болезни — риск узелков<br>Перенос дешевле лечения и перезаписи"
      },
      {
        title: "Лимиты нагрузки",
        body: "Реальное время пения важнее времени в студии<br>Блоки 30 минут пения и 10 минут тишины<br>Для нетренированного голоса 1-2 часа звучания в день — уже много<br><br>Голосовой сон: 10 минут полной тишины восстанавливает больше, чем разговор<br>Разговоры между дублями — тоже нагрузка<br>Считай минуты звучания, а не часы аренды студии",
        question: "Как строить нагрузку в сессии?",
        options: ["Петь без остановки до результата", "Блоки 30 минут пения и 10 минут тишины", "Петь 6 часов подряд"],
        correct: 1,
        solution: "30 минут пения / 10 минут тишины<br>Разговоры между дублями тоже нагружают<br>Считай минуты звучания, не часы студии"
      },
      {
        title: "Мониторинг вместо форсирования",
        body: "Если артист плохо себя слышит, он начинает давить<br>Давление — прямой путь к усталости и срывам<br>Сначала настрой наушники, потом проси громче петь<br><br>Слишком громкий монитор тоже вредит: артист перекрикивает его<br>Комфортный уровень и вокал впереди музыки решают проблему<br>Проблема подачи часто является проблемой мониторинга",
        question: "Артист поёт с натугой — что проверить первым?",
        options: ["Микрофон", "Баланс и громкость в наушниках", "Тональность минусовки"],
        correct: 1,
        solution: "Плохой мониторинг заставляет давить<br>Настрой наушники до требований петь громче<br>Комфортный уровень снимает натугу"
      },
      {
        title: "Чек-лист здоровья",
        body: `Проверь до и во время сессии<br>${M10_CHK}Артист выспался: 7-9 часов<br>${M10_CHK}Вода в течение дня, влажность 40-60%<br>${M10_CHK}Разогрев 10-15 минут проведён<br>${M10_CHK}Нет плотной еды за 2-3 часа<br>${M10_CHK}Блоки 30/10, разговоры минимальны<br>${M10_CHK}Стоп-сигналы отслеживаются, остывание в конце<br><br>Здоровый голос — лучшие дубли`,
        question: "Что входит в чек-лист здоровья голоса?",
        options: ["Только вода", "Сон, вода, влажность, разогрев, еда, блоки, стоп-сигналы", "Только цена микрофона"],
        correct: 1,
        solution: "Сон → вода и влажность → разогрев → еда → блоки → стоп<br>Остывание завершает сессию<br>Состояние голоса определяет дубли"
      },
      {
        title: "Мифы и ошибки",
        body: "Миф: виски согревает голос — на деле сушит и притупляет контроль<br>Миф: шёпот даёт отдых — на деле нагружает гортань<br>Миф: мёд смазывает складки — проглоченное идёт мимо них<br><br>Ошибка: петь через боль ради дубля<br>Ошибка: считать разговоры между дублями отдыхом<br>Ошибка: писать в болезни, чтобы не терять день",
        question: "Какой из этих приёмов реально вреден?",
        options: ["Тихое мычание после сессии", "Шёпот как отдых и пение через боль", "Вода в течение дня"],
        correct: 1,
        solution: "Шёпот нагружает, а не отдыхает<br>Пение через боль ведёт к травме<br>Мёд и виски не помогают складкам"
      }
    ]
  },

  en: {
    moduleName: "Module 10",
    moduleTitle: "Vocal Health",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "The Voice Is Living Tissue",
        body: "Vocal folds are tissue that closes hundreds of times per second<br>You can replace a microphone, you cannot replace folds<br>Fatigue, swelling and nodules change the sound before you notice<br><br>No plugin restores a blown voice<br>Health is part of production, not a separate topic<br>You are working with a body, not a file",
        question: "Why is vocal health part of production?",
        options: ["It is a separate medical topic", "Folds cannot be replaced and the sound depends on their state", "Plugins will fix anything"],
        correct: 1,
        solution: "Folds are living tissue and cannot be replaced<br>Swelling and fatigue are audible in the take<br>A blown voice cannot be fixed with processing"
      },
      {
        title: "Hydration",
        body: "Folds are hydrated from the inside, not by what you swallow<br>Water works systemically: the effect arrives after 30 minutes and hours<br>Drink regularly through the day, not a litre right before a take<br><br>Room humidity of 40-60% matters, a dry studio dries the folds<br>Steam or a saline nebuliser hydrates the surface<br>A working target is about 2 litres of water per day",
        question: "How should the voice be hydrated?",
        options: ["Drink a litre right before the take", "Drink steadily all day and keep humidity at 40-60%", "Swallow honey to coat the folds"],
        correct: 1,
        solution: "Hydration is systemic, the effect takes 30+ minutes<br>Drink through the day, humidity 40-60%<br>What you swallow never touches the folds"
      },
      {
        title: "Sleep and Recovery",
        body: "Sleep is the main repair cycle for the vocal mechanism<br>7-9 hours: without it the top end disappears and control drops<br>Sleep debt is audible in a take before it is felt<br><br>After vocal load you need silence, not talking until morning<br>The voice recovers in rest, not in work<br>Schedule the session for when the artist has slept",
        question: "What matters most for vocal recovery?",
        options: ["Vitamins before the session", "7-9 hours of sleep and vocal rest", "Coffee for alertness"],
        correct: 1,
        solution: "7-9 hours of sleep is the main repair<br>Sleep debt removes top end and control<br>After load, silence is required"
      },
      {
        title: "Warm-up and Cool-down",
        body: "Warm up for 10-15 minutes: humming, lip trills, straw phonation<br>A semi-occluded tract lowers the impact load on the folds<br>Cool down for 3-5 minutes of quiet humming after the session<br><br>Do not cut the voice off abruptly after loud singing<br>Cool-down removes residual tension<br>Warm-up and cool-down bookend every session",
        question: "What is needed after a loud session?",
        options: ["Finish immediately and leave", "3-5 minutes of quiet humming to cool down", "Another hour at full volume"],
        correct: 1,
        solution: "Cool down with 3-5 minutes of quiet humming<br>An abrupt stop leaves tension behind<br>Warm-up and cool-down bookend the session"
      },
      {
        title: "Signs of Fatigue",
        body: "Hoarseness, delayed onset of sound, missing top notes<br>Cracks on notes that usually come easily<br>Needing more effort for the same result is a red flag<br><br>Pain and burning mean stop immediately<br>Fatigue builds quietly and then fails all at once<br>No take is worth an injury",
        question: "Which sign demands an immediate stop?",
        options: ["The artist asks for a break", "Pain, burning and cracks on familiar notes", "The monitor is too quiet"],
        correct: 1,
        solution: "Pain and burning mean stop immediately<br>Hoarseness and lost top notes mean fatigue<br>A take is not worth a vocal injury"
      },
      {
        title: "Whispering, Shouting, Throat Clearing",
        body: "Whispering loads the larynx more than quiet voiced speech<br>Forced whisper is tension, not rest<br>Clearing the throat slams the folds together, hundreds of micro-traumas a day<br><br>Instead of clearing, sip water or swallow gently<br>Shouting at a show or in a bar costs days of recovery<br>Vocal rest means silence, not whispering",
        question: "What actually rests the voice?",
        options: ["Whispering instead of speaking", "Silence and soft voiced speech", "Clearing the throat before a phrase"],
        correct: 1,
        solution: "Rest is silence, not whispering<br>Whispering and throat clearing traumatise the folds<br>Sip water instead of clearing"
      },
      {
        title: "What Dries and Irritates",
        body: "Smoking dries and inflames the mucosa, and the effect accumulates<br>Alcohol dehydrates and dulls feedback, so the artist cannot feel the overload<br>Air-conditioned dry air works against you all session<br><br>High caffeine intake increases dryness<br>Dust and fragrances irritate the mucosa<br>Air the studio and run a humidifier before the artist arrives",
        question: "Why is alcohol before a session a bad idea?",
        options: ["It makes the voice lower", "It dehydrates and dulls the sense of overload", "It improves stamina"],
        correct: 1,
        solution: "Alcohol dehydrates and reduces self-monitoring<br>Smoking and dry air dry the mucosa<br>Humidifier and fresh air before the session"
      },
      {
        title: "Reflux and Food Before Singing",
        body: "Stomach acid irritates the folds, a common hidden cause of hoarseness<br>A late fatty meal and lying down afterwards provoke reflux<br>Do not eat heavily within 2-3 hours of singing or sleeping<br><br>Dairy does not create mucus but makes it feel thicker<br>Honey and tea soothe the throat but never reach the folds<br>Water and a light meal in advance is the working plan",
        question: "When should the artist eat before a session?",
        options: ["A heavy meal right before recording", "A light meal 2-3 hours before, water regularly", "Nothing all day"],
        correct: 1,
        solution: "A light meal 2-3 hours before singing<br>Late fatty food provokes reflux<br>Honey and tea never reach the folds"
      },
      {
        title: "Illness: Do Not Record",
        body: "During a cold the folds are swollen and vulnerable<br>Singing on swelling risks haemorrhage and nodules<br>The voice sounds dull anyway and you will re-record it later<br><br>Postpone the session instead of squeezing out takes<br>Return gradually after illness, with a warm-up<br>One postponed day is cheaper than months of treatment",
        question: "What should you do when the artist has a cold?",
        options: ["Record quieter, but record", "Postpone the session and recover", "Sing through the pain and treat it later"],
        correct: 1,
        solution: "Swollen folds are easily injured<br>Singing while ill risks nodules<br>Postponing is cheaper than treatment and re-recording"
      },
      {
        title: "Load Limits",
        body: "Actual singing time matters more than time in the studio<br>Blocks of 30 minutes singing and 10 minutes silence<br>For an untrained voice, 1-2 hours of phonation a day is already a lot<br><br>A vocal nap: 10 minutes of total silence restores more than conversation<br>Talking between takes is also load<br>Count minutes of sound, not hours of studio rent",
        question: "How should session load be structured?",
        options: ["Sing non-stop until it is right", "Blocks of 30 minutes singing and 10 minutes silence", "Sing six hours straight"],
        correct: 1,
        solution: "30 minutes singing / 10 minutes silence<br>Talking between takes also loads the voice<br>Count minutes of sound, not studio hours"
      },
      {
        title: "Monitoring Instead of Pushing",
        body: "If the artist cannot hear themselves, they start to push<br>Pushing is a direct path to fatigue and cracks<br>Set the headphones first, then ask for more volume<br><br>A monitor that is too loud also hurts, the artist shouts over it<br>A comfortable level with the vocal ahead of the music solves it<br>A delivery problem is often a monitoring problem",
        question: "The artist sings with strain — what do you check first?",
        options: ["The microphone", "Headphone balance and level", "The key of the instrumental"],
        correct: 1,
        solution: "Poor monitoring makes the artist push<br>Fix headphones before asking for more volume<br>A comfortable level removes the strain"
      },
      {
        title: "Health Checklist",
        body: `Check before and during the session<br>${M10_CHK}Artist slept 7-9 hours<br>${M10_CHK}Water through the day, humidity 40-60%<br>${M10_CHK}10-15 minute warm-up done<br>${M10_CHK}No heavy meal within 2-3 hours<br>${M10_CHK}30/10 blocks, minimal talking<br>${M10_CHK}Stop signals watched, cool-down at the end<br><br>A healthy voice gives the best takes`,
        question: "What belongs on the vocal health checklist?",
        options: ["Only water", "Sleep, water, humidity, warm-up, food, blocks, stop signals", "Only the microphone price"],
        correct: 1,
        solution: "Sleep, water and humidity, warm-up, food, blocks, stop<br>Cool-down closes the session<br>The state of the voice determines the takes"
      },
      {
        title: "Myths and Mistakes",
        body: "Myth: whiskey warms the voice — it dries it and dulls control<br>Myth: whispering rests the voice — it loads the larynx<br>Myth: honey coats the folds — anything swallowed bypasses them<br><br>Mistake: singing through pain for a take<br>Mistake: treating conversation between takes as rest<br>Mistake: recording while ill to save a day",
        question: "Which of these habits is genuinely harmful?",
        options: ["Quiet humming after a session", "Whispering as rest and singing through pain", "Water through the day"],
        correct: 1,
        solution: "Whispering loads, it does not rest<br>Singing through pain leads to injury<br>Honey and whiskey do not help the folds"
      }
    ]
  },

  ja: {
    moduleName: "モジュール 10",
    moduleTitle: "ボーカルヘルス",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "声は生きた組織",
        body: "声帯は毎秒何百回も閉じる組織です<br>マイクは交換できますが、声帯は交換できません<br>疲労、腫れ、結節は気づく前に音を変えます<br><br>壊れた声はどのプラグインでも戻せません<br>健康は制作の一部であり、別テーマではありません<br>あなたが扱うのはファイルではなく身体です",
        question: "声の健康が制作の一部である理由は？",
        options: ["独立した医療テーマだから", "声帯は交換できず、音がその状態に依存するから", "プラグインが全部直せるから"],
        correct: 1,
        solution: "声帯は生きた組織で交換できません<br>腫れと疲労はテイクに聞こえます<br>壊れた声は処理では治りません"
      },
      {
        title: "水分補給",
        body: "声帯は飲み込んだものではなく、体の内側から潤います<br>水は全身経由で効き、効果は30分から数時間後に現れます<br>テイク直前に1リットルではなく、一日を通してこまめに飲んでください<br><br>室内湿度40-60%が重要です。乾いたスタジオは声帯を乾かします<br>蒸気や生理食塩水のネブライザーは表面を潤します<br>目安は1日約2リットルの水です",
        question: "正しい声の潤し方は？",
        options: ["テイク直前に1リットル飲む", "一日中こまめに飲み、湿度40-60%を保つ", "蜂蜜を飲んで声帯をコーティングする"],
        correct: 1,
        solution: "水分補給は全身経由、効果は30分以上後<br>一日中こまめに、湿度40-60%<br>飲み込んだものは声帯に触れません"
      },
      {
        title: "睡眠と回復",
        body: "睡眠は発声器官の主な修復時間です<br>7-9時間：足りないと高音が消え、コントロールが落ちます<br>睡眠不足は自覚より先にテイクに出ます<br><br>発声の負荷の後は朝までの会話ではなく静けさが必要です<br>声は作業中ではなく休息中に回復します<br>アーティストが眠れている時間にセッションを組んでください",
        question: "声の回復に最も重要なのは？",
        options: ["セッション前のビタミン", "7-9時間の睡眠と声の休息", "眠気覚ましのコーヒー"],
        correct: 1,
        solution: "7-9時間の睡眠が主な修復です<br>睡眠不足は高音と制御を奪います<br>負荷の後は静けさが必要です"
      },
      {
        title: "ウォームアップとクールダウン",
        body: "10-15分のウォームアップ：ハミング、リップトリル、ストロー発声<br>半閉鎖声道は声帯への衝撃負荷を下げます<br>セッション後は3-5分の静かなハミングでクールダウン<br><br>大きな声で歌った後に急に声を切らないでください<br>クールダウンは残った緊張を抜きます<br>ウォームアップとクールダウンはセッションの枠です",
        question: "大きな声のセッション後に必要なのは？",
        options: ["すぐ終えて帰る", "3-5分の静かなハミングでクールダウン", "もう1時間最大音量で歌う"],
        correct: 1,
        solution: "3-5分の静かなハミングでクールダウン<br>急な中断は緊張を残します<br>ウォームアップとクールダウンが枠です"
      },
      {
        title: "疲労のサイン",
        body: "掠れ、声の出だしの遅れ、消える高音<br>普段は楽な音での裏返り<br>同じ結果により多くの努力が必要なら危険信号です<br><br>痛みと灼熱感は直ちに停止<br>疲労は静かに積もり、突然機能しなくなります<br>どのテイクも怪我の価値はありません",
        question: "直ちに停止すべきサインは？",
        options: ["アーティストが休憩を求める", "痛み、灼熱感、慣れた音での裏返り", "モニターが静かすぎる"],
        correct: 1,
        solution: "痛みと灼熱感は直ちに停止<br>掠れと消える高音は疲労です<br>テイクは怪我に見合いません"
      },
      {
        title: "囁き声、叫び、咳払い",
        body: "囁き声は静かな発声より喉に負荷をかけます<br>無理な囁きは緊張であり、休息ではありません<br>咳払いは声帯を強く衝突させ、1日に何百もの微細な損傷を作ります<br><br>咳払いの代わりに水を一口、または優しく唾を飲んでください<br>ライブやバーでの叫びは数日の回復を要求します<br>声の休息は囁きではなく沈黙です",
        question: "本当に声を休めるのは？",
        options: ["話す代わりに囁く", "沈黙と柔らかい発声", "フレーズ前の咳払い"],
        correct: 1,
        solution: "休息は囁きではなく沈黙です<br>囁きと咳払いは声帯を傷めます<br>咳払いの代わりに水を一口"
      },
      {
        title: "乾かすもの、刺激するもの",
        body: "喫煙は粘膜を乾かし炎症させ、影響は蓄積します<br>アルコールは脱水し感覚を鈍らせ、アーティストは過負荷に気づけません<br>空調の乾いた空気はセッション中ずっと敵になります<br><br>カフェインの大量摂取は乾燥を強めます<br>埃や香料は粘膜を刺激します<br>アーティストが来る前に換気し、加湿器を動かしてください",
        question: "セッション前のアルコールが悪い理由は？",
        options: ["声が低くなるから", "脱水し、過負荷の感覚を鈍らせるから", "持久力が上がるから"],
        correct: 1,
        solution: "アルコールは脱水し自己監視を下げます<br>喫煙と乾燥は粘膜を乾かします<br>換気と加湿はセッション前に"
      },
      {
        title: "逆流と歌う前の食事",
        body: "胃酸は声帯を刺激し、掠れの隠れた原因としてよくあります<br>遅い時間の脂っこい食事と、その後の横になる姿勢が逆流を誘発します<br>歌う前と眠る前の2-3時間は重い食事を避けてください<br><br>乳製品は粘液を作りはしませんが、濃く感じさせます<br>蜂蜜や茶は喉を落ち着かせますが声帯には届きません<br>水と事前の軽い食事が実用的な計画です",
        question: "セッション前の食事はいつ？",
        options: ["録音直前にしっかり食べる", "2-3時間前に軽く、水はこまめに", "一日中何も食べない"],
        correct: 1,
        solution: "歌う2-3時間前に軽い食事<br>遅い脂っこい食事は逆流を誘発します<br>蜂蜜も茶も声帯には届きません"
      },
      {
        title: "病気なら録らない",
        body: "風邪のとき声帯は腫れて脆弱です<br>腫れた状態での発声は出血と結節のリスクがあります<br>どうせ音は曇り、後で録り直すことになります<br><br>テイクを絞り出すよりセッションを延期してください<br>病後はウォームアップ付きで徐々に戻ります<br>延期した1日は数ヶ月の治療より安くつきます",
        question: "アーティストが風邪のときは？",
        options: ["小さくても録る", "セッションを延期して回復する", "痛みを我慢して歌い後で治療する"],
        correct: 1,
        solution: "腫れた声帯は簡単に傷つきます<br>病気中の発声は結節のリスクです<br>延期は治療と録り直しより安いです"
      },
      {
        title: "負荷の上限",
        body: "実際の発声時間はスタジオ滞在時間より重要です<br>30分の発声と10分の沈黙をブロックにします<br>訓練のない声なら1日1-2時間の発声でもう多い方です<br><br>声の昼寝：10分の完全な沈黙は会話より回復します<br>テイク間の会話も負荷です<br>スタジオの時間ではなく発声の分数を数えてください",
        question: "セッションの負荷の組み方は？",
        options: ["結果が出るまで休みなく歌う", "30分の発声と10分の沈黙のブロック", "6時間連続で歌う"],
        correct: 1,
        solution: "30分の発声 / 10分の沈黙<br>テイク間の会話も負荷です<br>スタジオの時間ではなく発声の分数を数えます"
      },
      {
        title: "力みよりモニタリング",
        body: "自分の声が聞こえないとアーティストは押し始めます<br>押すことは疲労と裏返りへの直通路です<br>まずヘッドフォンを整え、その後に大きく歌うよう求めてください<br><br>モニターが大きすぎるのも有害で、アーティストは張り上げます<br>快適な音量と音楽より前のボーカルが解決します<br>表現の問題はしばしばモニタリングの問題です",
        question: "力んで歌っているとき最初に確認するのは？",
        options: ["マイク", "ヘッドフォンのバランスと音量", "カラオケのキー"],
        correct: 1,
        solution: "悪いモニターは押す原因になります<br>大きく歌わせる前にヘッドフォンを整えます<br>快適な音量が力みを取ります"
      },
      {
        title: "健康のチェックリスト",
        body: `セッション前と最中に確認<br>${M10_CHK}アーティストは7-9時間眠れた<br>${M10_CHK}一日中の水分、湿度40-60%<br>${M10_CHK}10-15分のウォームアップ済み<br>${M10_CHK}2-3時間前に重い食事をしない<br>${M10_CHK}30/10のブロック、会話は最小限<br>${M10_CHK}停止信号を監視、最後にクールダウン<br><br>健康な声が最良のテイクを生みます`,
        question: "声の健康チェックリストに含まれるのは？",
        options: ["水だけ", "睡眠、水分、湿度、ウォームアップ、食事、ブロック、停止信号", "マイクの価格だけ"],
        correct: 1,
        solution: "睡眠 → 水分と湿度 → ウォームアップ → 食事 → ブロック → 停止<br>クールダウンがセッションを閉じます<br>声の状態がテイクを決めます"
      },
      {
        title: "神話と間違い",
        body: "神話：ウイスキーが声を温める — 実際は乾かし制御を鈍らせます<br>神話：囁きは休息になる — 実際は喉に負荷をかけます<br>神話：蜂蜜が声帯をコーティングする — 飲み込んだものは声帯を通り過ぎます<br><br>間違い：テイクのために痛みを我慢して歌う<br>間違い：テイク間の会話を休息と考える<br>間違い：1日を惜しんで病気中に録る",
        question: "本当に有害な習慣はどれ？",
        options: ["セッション後の静かなハミング", "休息としての囁きと痛みを我慢して歌うこと", "一日中の水分"],
        correct: 1,
        solution: "囁きは休めず負荷をかけます<br>痛みを我慢して歌うと怪我になります<br>蜂蜜もウイスキーも声帯の助けになりません"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ
// ============================================

function getModule10Meta(lang) {
  return MODULE10_DATA[lang] || MODULE10_DATA.ru;
}

function getModule10Cards(lang) {
  const data = MODULE10_DATA[lang] || MODULE10_DATA.ru;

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
      visual: M10_VISUALS[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}
