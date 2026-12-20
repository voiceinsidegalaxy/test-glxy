// ============================================
// МОДУЛЬ 09: РАБОТА С ИСПОЛНИТЕЛЕМ
// Файл: modules/module09/data.js
// Языки: ru / en / ja
// ============================================

const M09_CHK = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

const M09_VISUALS = [
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Performance</div></div><div class="dyn-block"><div class="dyn-bar" style="height:35px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Gear</div></div></div>`,

  `<div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Key &amp; tempo sent</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Lyrics &amp; structure</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Delivery reference</div></div></div>`,

  `<div class="platform-row"><div class="plat-item"><div class="plat-val">-2</div><div class="plat-bar" style="height:78px;background:#34C759;"></div><div class="plat-name">Easier</div></div><div class="plat-item"><div class="plat-val">0</div><div class="plat-bar" style="height:58px;background:#FFD700;"></div><div class="plat-name">Original</div></div><div class="plat-item"><div class="plat-val">+2</div><div class="plat-bar" style="height:38px;background:#FF3B30;"></div><div class="plat-name">Harder</div></div></div>`,

  `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div><div class="g-bar" style="height:11px;background:#34C759;"></div></div><div class="graph-name">Comfort<br>bold takes</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#FF3B30;"></div><div class="g-bar" style="height:11px;background:#FF3B30;"></div></div><div class="graph-name">Pressure<br>safe takes</div></div></div>`,

  `<div class="timer-badge">10-15 min</div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">"You're flat"</div></div><div class="dyn-block"><div class="dyn-bar" style="height:74px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">"One more take"</div></div></div>`,

  `<div class="phase-wrap"><div class="phase-row"><div class="phase-label">Tense</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 L 10 4 L 18 26 L 27 8 L 36 22 L 45 3 L 54 27 L 63 10 L 72 20 L 81 5 L 90 25 L 99 9 L 108 23 L 117 4 L 126 26 L 135 11 L 144 19 L 153 6 L 162 24 L 171 8 L 180 22 L 189 5 L 200 15" fill="none" stroke="#FF3B30" stroke-width="2"/></svg></div></div><div class="phase-row"><div class="phase-label">Free</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 Q 12.5 1 25 15 T 50 15 T 75 15 T 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#FFD700" stroke-width="2"/></svg></div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:80px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Emotion<br>not fixable</div></div><div class="dyn-block"><div class="dyn-bar" style="height:45px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Pitch<br>fixable</div></div></div>`,

  `<div class="ref-play"><div class="ref-ring"></div></div>`,

  `<div class="platform-row"><div class="plat-item"><div class="plat-val">1</div><div class="plat-bar" style="height:50px;background:#007AFF;"></div><div class="plat-name">Warm</div></div><div class="plat-item"><div class="plat-val">2</div><div class="plat-bar" style="height:88px;background:#FFD700;"></div><div class="plat-name">Peak</div></div><div class="plat-item"><div class="plat-val">3</div><div class="plat-bar" style="height:58px;background:#FF9500;"></div><div class="plat-name">Fade</div></div><div class="plat-item"><div class="plat-val">4</div><div class="plat-bar" style="height:26px;background:#FF3B30;"></div><div class="plat-name">Stop</div></div></div>`,

  `<div class="mono-pill">STOP</div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Prep</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Comfort</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Breaks</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Wrong key</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Public<br>critique</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">20 choruses<br>in a row</div></div></div>`
];

const MODULE09_DATA = {
  ru: {
    moduleName: "Модуль 09",
    moduleTitle: "Работа с исполнителем",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Роль продюсера вокала",
        body: "Твоя задача — не идеальные ноты, а убедительная подача<br>Инженер ловит ошибки, продюсер раскрывает исполнителя<br>Слушатель прощает шероховатость, но не прощает скуку<br><br>Ты отвечаешь за атмосферу, темп и доверие<br>Хорошая подача важнее дорогого микрофона<br>Тюнинг исправит ноту, но не добавит смысла",
        question: "Что главное в работе с вокалистом?",
        options: ["Идеальная точность нот", "Убедительная подача и доверие", "Дорогой микрофон"],
        correct: 1,
        solution: "Подача важнее технической точности<br>Ноту можно поправить, смысл — нет<br>Ты создаёшь условия, в которых артист раскрывается"
      },
      {
        title: "Подготовка до сессии",
        body: "Отправь заранее: минус, тональность, темп, текст, структуру<br>Договоритесь о референсах подачи, а не только о звуке<br>Артист должен прийти подготовленным, а не разучивать на месте<br><br>Спроси про удобную тональность до записи<br>Уточни, какие места для него сложные<br>Час подготовки экономит три часа сессии",
        question: "Что отправить артисту до сессии?",
        options: ["Только адрес студии", "Минус, тональность, темп, текст и референсы подачи", "Ничего, разберёмся на месте"],
        correct: 1,
        solution: "Минус, тональность, темп, текст, структура<br>Референсы подачи обсуждаются заранее<br>Подготовленный артист поёт свободнее"
      },
      {
        title: "Тональность под голос",
        body: "Тональность решает больше, чем любой плагин<br>Если припев на пределе — артист поёт зажато и быстро устанет<br>Опусти на 1-2 полутона: подача станет свободнее и теплее<br><br>Проверь крайние ноты до основной записи<br>Слишком низкая тональность тоже убивает энергию<br>Ищи зону, где голос звучит уверенно, а не выживает",
        question: "Что делать, если припев на пределе диапазона?",
        options: ["Заставить петь как есть", "Опустить тональность на 1-2 полутона", "Добавить компрессии"],
        correct: 1,
        solution: "Опусти тональность на 1-2 полутона<br>Свобода подачи важнее оригинальной высоты<br>Проверь крайние ноты до записи"
      },
      {
        title: "Атмосфера и комфорт",
        body: "Свет, температура, вода — это не мелочи, а рабочие условия<br>Лишние люди в студии зажимают артиста сильнее плохого микрофона<br>Убери зрителей, оставь только необходимых<br><br>Комфортный артист поёт смелее и пробует варианты<br>Напряжённый артист поёт безопасно и скучно<br>Твоя студия — мастерская, а не экзамен",
        question: "Что сильнее зажимает артиста?",
        options: ["Недорогой микрофон", "Лишние люди и атмосфера экзамена", "Отсутствие реверба"],
        correct: 1,
        solution: "Лишние люди и давление зажимают сильнее техники<br>Комфорт даёт смелые дубли<br>Студия — мастерская, а не экзамен"
      },
      {
        title: "Разогрев голоса",
        body: "10-15 минут разогрева перед основной записью<br>Холодный голос звучит тонко и срывается на верхах<br>Мычание, губные трели, лёгкие гаммы — без нагрузки<br><br>Не превращай разогрев в полноценную сессию<br>Артист не должен потратить силы до дублей<br>Первые 2-3 прохода считай рабочим разогревом",
        question: "Сколько времени нужно на разогрев?",
        options: ["Не нужен, сразу пишем", "10-15 минут лёгких упражнений", "Час полноценного пения"],
        correct: 1,
        solution: "10-15 минут лёгкого разогрева<br>Холодный голос тонкий и нестабильный<br>Не трать силы артиста до дублей"
      },
      {
        title: "Язык обратной связи",
        body: "Говори о результате, а не о вине: «давай ещё дубль», не «ты фальшивишь»<br>Критика личности закрывает артиста на всю сессию<br>Формулируй задачу конкретно: последнюю фразу мягче<br><br>Хвали конкретно, а не вежливо: вот эта строка — то что нужно<br>Слово «попробуем» вместо «неправильно» меняет всё<br>Ты режиссёр, а не судья",
        question: "Как давать обратную связь?",
        options: ["«Ты фальшивишь, переделай»", "«Давай ещё дубль, последнюю фразу мягче»", "Молчать и надеяться на лучшее"],
        correct: 1,
        solution: "Говори о задаче, не о личности<br>Конкретная правка вместо общей критики<br>«Попробуем» вместо «неправильно»"
      },
      {
        title: "Работа с зажимом",
        body: "Первые дубли почти всегда зажаты — это нормально<br>Скажи прямо: это черновик, никто его не услышит<br>Снижение ставок снимает страх ошибки<br><br>Дай спеть нарочито плохо или смешно — это разряжает<br>Запиши «на пробу», оставив запись включённой<br>Часто лучший дубль приходит, когда артист перестал стараться",
        question: "Как снять зажим у артиста?",
        options: ["Требовать точности строже", "Снизить ставки: это черновик, никто не услышит", "Сравнить с другим вокалистом"],
        correct: 1,
        solution: "Снизь ставки и назови дубль черновиком<br>Страх ошибки — главный источник зажима<br>Лучший дубль приходит после расслабления"
      },
      {
        title: "Эмоция против точности",
        body: "Идеальная нота без смысла не работает<br>Тюнинг исправит высоту, но не вернёт подачу<br>Выбирай дубль с эмоцией, даже если пара нот плывёт<br><br>Сначала характер, потом чистка<br>Стерильный вокал проигрывает живому с шероховатостью<br>Слушатель помнит чувство, а не герцы",
        question: "Какой дубль выбрать для компа?",
        options: ["Самый точный по нотам", "С эмоцией, даже если пара нот плывёт", "Самый громкий"],
        correct: 1,
        solution: "Эмоция важнее идеальной высоты<br>Ноты правятся тюнингом, подача — нет<br>Сначала характер, потом чистка"
      },
      {
        title: "Подача и референс",
        body: "Покажи референс подачи: не звук, а характер и энергию<br>«Спой как будто рассказываешь другу» работает лучше техтерминов<br>Спой сам плохим голосом — артист поймёт задачу быстрее<br><br>Описывай сцену и адресата, а не герцы и децибелы<br>Разная подача на куплет и припев создаёт драматургию<br>Один текст может звучать как жалоба или как вызов",
        question: "Как объяснить нужную подачу?",
        options: ["Техническими терминами", "Сценой, адресатом и референсом характера", "Показать эквалайзер"],
        correct: 1,
        solution: "Описывай сцену и адресата<br>Референс подачи — про характер, не про звук<br>Спой сам, даже плохо: это понятнее слов"
      },
      {
        title: "Управление энергией",
        body: "Энергия сессии не линейна: подъём, пик, спад<br>Самые сложные места пиши на пике, а не в конце<br>Каждые 30-40 минут — пауза, вода, тишина<br><br>Не пиши припев 20 раз подряд: голос сядет<br>Чередуй секции, чтобы не выжигать один участок<br>Следи за голосом, а не за таймером",
        question: "Когда писать самые сложные места?",
        options: ["В самом конце сессии", "На пике энергии, после разогрева", "Когда артист уже устал"],
        correct: 1,
        solution: "Сложное — на пике энергии<br>Пауза каждые 30-40 минут<br>Чередуй секции, не выжигай одну"
      },
      {
        title: "Когда остановиться",
        body: "Осиплость, срывы верхов, раздражение — стоп-сигналы<br>Дальше идёт не работа, а вред голосу<br>Усталый артист не споёт лучше, он споёт хуже и травмируется<br><br>Лучше вернуться завтра со свежим голосом<br>Сессию можно продолжить, голос нельзя купить<br>Остановить вовремя — тоже продюсерское решение",
        question: "Что делать при осиплости и срывах?",
        options: ["Продолжать до идеала", "Остановить сессию и вернуться позже", "Поднять громкость в наушниках"],
        correct: 1,
        solution: "Осиплость и срывы — стоп-сигналы<br>Усталость не лечится упорством<br>Остановить вовремя — профессиональное решение"
      },
      {
        title: "Чек-лист работы с артистом",
        body: `Проверь до сессии и во время<br>${M09_CHK}Материал и тональность отправлены заранее<br>${M09_CHK}Разогрев 10-15 минут проведён<br>${M09_CHK}В студии только нужные люди<br>${M09_CHK}Обратная связь про задачу, не про личность<br>${M09_CHK}Паузы каждые 30-40 минут<br>${M09_CHK}Стоп-сигналы голоса отслеживаются<br><br>Артист в порядке — дубли будут`,
        question: "Что входит в чек-лист работы с артистом?",
        options: ["Только техника", "Подготовка, разогрев, комфорт, язык, паузы, стоп-сигналы", "Только цена сессии"],
        correct: 1,
        solution: "Подготовка → разогрев → комфорт → язык → паузы → стоп<br>Состояние артиста определяет результат<br>Техника вторична"
      },
      {
        title: "Частые ошибки",
        body: "Ошибка №1: тональность не проверили — припев на пределе<br>Ошибка №2: «ты фальшивишь» при зрителях<br>Ошибка №3: 20 припевов подряд без паузы<br><br>Ошибка №4: писать холодным голосом без разогрева<br>Ошибка №5: выбрать точный дубль вместо живого<br>Ошибка №6: довести артиста до осиплости ради идеала",
        question: "Самая частая ошибка в работе с артистом?",
        options: ["Слишком дорогой микрофон", "Публичная критика и неверная тональность", "Слишком много пауз"],
        correct: 1,
        solution: "Проверь тональность и критикуй наедине<br>Не пой холодным голосом и не жги припев подряд<br>Живой дубль важнее точного"
      }
    ]
  },

  en: {
    moduleName: "Module 09",
    moduleTitle: "Working with Artist",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "The Vocal Producer's Role",
        body: "Your job is not perfect notes, it is a convincing delivery<br>An engineer catches mistakes, a producer unlocks the artist<br>Listeners forgive roughness but never boredom<br><br>You are responsible for atmosphere, pace and trust<br>A great delivery beats an expensive microphone<br>Tuning fixes a note but cannot add meaning",
        question: "What matters most when working with a vocalist?",
        options: ["Perfect pitch accuracy", "A convincing delivery and trust", "An expensive microphone"],
        correct: 1,
        solution: "Delivery matters more than technical accuracy<br>A note can be fixed, meaning cannot<br>You create the conditions where the artist opens up"
      },
      {
        title: "Preparation Before the Session",
        body: "Send in advance: instrumental, key, tempo, lyrics, structure<br>Agree on delivery references, not only on sound<br>The artist should arrive prepared, not learn the song on the spot<br><br>Ask about a comfortable key before recording<br>Find out which parts are difficult for them<br>An hour of preparation saves three hours of session",
        question: "What should you send the artist before the session?",
        options: ["Only the studio address", "Instrumental, key, tempo, lyrics and delivery references", "Nothing, we will figure it out there"],
        correct: 1,
        solution: "Instrumental, key, tempo, lyrics, structure<br>Delivery references are agreed in advance<br>A prepared artist sings more freely"
      },
      {
        title: "Key That Fits the Voice",
        body: "The key decides more than any plugin<br>If the chorus sits at the limit, the artist sings tense and tires fast<br>Drop it 1-2 semitones: delivery becomes freer and warmer<br><br>Test the extreme notes before the main recording<br>A key that is too low also kills energy<br>Find the zone where the voice sounds confident, not surviving",
        question: "What if the chorus sits at the top of the range?",
        options: ["Make them sing it as is", "Lower the key by 1-2 semitones", "Add more compression"],
        correct: 1,
        solution: "Lower the key by 1-2 semitones<br>Freedom of delivery beats the original pitch<br>Test the extreme notes before recording"
      },
      {
        title: "Atmosphere and Comfort",
        body: "Light, temperature and water are working conditions, not details<br>Extra people in the room tense an artist more than a bad microphone<br>Remove the audience, keep only those who are needed<br><br>A comfortable artist sings boldly and tries options<br>A tense artist sings safely and boringly<br>Your studio is a workshop, not an exam",
        question: "What tightens an artist up the most?",
        options: ["A cheap microphone", "Extra people and an exam atmosphere", "No reverb in the headphones"],
        correct: 1,
        solution: "Extra people and pressure tighten more than gear<br>Comfort produces bold takes<br>The studio is a workshop, not an exam"
      },
      {
        title: "Warming Up the Voice",
        body: "10-15 minutes of warm-up before the main recording<br>A cold voice sounds thin and cracks on top<br>Humming, lip trills and light scales, without strain<br><br>Do not turn the warm-up into a full session<br>The artist should not spend their strength before the takes<br>Treat the first 2-3 passes as a working warm-up",
        question: "How long should the warm-up be?",
        options: ["Not needed, start recording", "10-15 minutes of light exercises", "An hour of full singing"],
        correct: 1,
        solution: "10-15 minutes of light warm-up<br>A cold voice is thin and unstable<br>Do not spend the artist's strength before takes"
      },
      {
        title: "The Language of Feedback",
        body: "Talk about the result, not the blame: one more take, not you are flat<br>Criticising the person shuts the artist down for the whole session<br>Make the task specific: soften the last phrase<br><br>Praise specifically, not politely: that line is exactly it<br>The word \"try\" instead of \"wrong\" changes everything<br>You are a director, not a judge",
        question: "How should feedback be given?",
        options: ["You are flat, do it again", "One more take, soften the last phrase", "Stay silent and hope for the best"],
        correct: 1,
        solution: "Talk about the task, not the person<br>A specific fix instead of general criticism<br>Try instead of wrong"
      },
      {
        title: "Working with Tension",
        body: "The first takes are almost always tense, and that is normal<br>Say it plainly: this is a draft, nobody will hear it<br>Lowering the stakes removes the fear of failure<br><br>Let them sing deliberately badly or funny, it releases pressure<br>Record a test pass and simply leave recording running<br>The best take often arrives once the artist stops trying",
        question: "How do you release an artist's tension?",
        options: ["Demand accuracy more strictly", "Lower the stakes: this is a draft, nobody will hear it", "Compare them to another vocalist"],
        correct: 1,
        solution: "Lower the stakes and call the take a draft<br>Fear of failure is the main source of tension<br>The best take comes after relaxation"
      },
      {
        title: "Emotion Over Accuracy",
        body: "A perfect note with no meaning does not work<br>Tuning fixes pitch but cannot bring back delivery<br>Choose the take with emotion even if a couple of notes drift<br><br>Character first, cleanup second<br>Sterile vocals lose to a live take with rough edges<br>Listeners remember the feeling, not the hertz",
        question: "Which take should you pick for the comp?",
        options: ["The most pitch-accurate one", "The emotional one, even if a couple of notes drift", "The loudest one"],
        correct: 1,
        solution: "Emotion beats perfect pitch<br>Notes can be tuned, delivery cannot<br>Character first, cleanup second"
      },
      {
        title: "Delivery and Reference",
        body: "Show a delivery reference: character and energy, not sound<br>Sing it like you are telling a friend works better than technical terms<br>Sing it yourself badly, the artist will grasp the task faster<br><br>Describe the scene and who it is addressed to, not hertz and decibels<br>Different delivery on verse and chorus creates drama<br>The same lyric can sound like a complaint or a challenge",
        question: "How do you explain the delivery you want?",
        options: ["With technical terms", "With a scene, an addressee and a character reference", "By showing an equaliser"],
        correct: 1,
        solution: "Describe the scene and the addressee<br>A delivery reference is about character, not sound<br>Sing it yourself, even badly, it is clearer than words"
      },
      {
        title: "Managing Energy",
        body: "Session energy is not linear: rise, peak, decline<br>Record the hardest parts at the peak, not at the end<br>Every 30-40 minutes take a break, water, silence<br><br>Do not record the chorus 20 times in a row, the voice will sit down<br>Alternate sections so you do not burn out one area<br>Watch the voice, not the clock",
        question: "When should the hardest parts be recorded?",
        options: ["At the very end of the session", "At the energy peak, after warm-up", "When the artist is already tired"],
        correct: 1,
        solution: "The hard parts belong at the energy peak<br>A break every 30-40 minutes<br>Alternate sections, do not burn one out"
      },
      {
        title: "When to Stop",
        body: "Hoarseness, cracking top notes and irritation are stop signals<br>After that it is not work, it is damage to the voice<br>A tired artist will not sing better, they will sing worse and get hurt<br><br>It is better to come back tomorrow with a fresh voice<br>A session can be continued, a voice cannot be bought<br>Stopping in time is also a producer's decision",
        question: "What should you do at hoarseness and cracking?",
        options: ["Continue until it is perfect", "Stop the session and return later", "Turn the headphones up"],
        correct: 1,
        solution: "Hoarseness and cracks are stop signals<br>Persistence does not cure fatigue<br>Stopping in time is a professional decision"
      },
      {
        title: "Artist Workflow Checklist",
        body: `Check before and during the session<br>${M09_CHK}Material and key sent in advance<br>${M09_CHK}10-15 minute warm-up done<br>${M09_CHK}Only necessary people in the room<br>${M09_CHK}Feedback about the task, not the person<br>${M09_CHK}Breaks every 30-40 minutes<br>${M09_CHK}Vocal stop signals monitored<br><br>If the artist is fine, the takes will come`,
        question: "What belongs on the artist checklist?",
        options: ["Only the gear", "Preparation, warm-up, comfort, language, breaks, stop signals", "Only the session price"],
        correct: 1,
        solution: "Preparation, warm-up, comfort, language, breaks, stop<br>The artist's state determines the result<br>Gear is secondary"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: key never checked, chorus at the limit<br>Mistake #2: saying you are flat in front of an audience<br>Mistake #3: 20 choruses in a row without a break<br><br>Mistake #4: recording a cold voice with no warm-up<br>Mistake #5: choosing the accurate take over the live one<br>Mistake #6: driving the artist to hoarseness for perfection",
        question: "What is the most common mistake with artists?",
        options: ["A microphone that is too expensive", "Public criticism and the wrong key", "Too many breaks"],
        correct: 1,
        solution: "Check the key and give criticism privately<br>Never sing cold or burn the chorus in a row<br>A live take beats an accurate one"
      }
    ]
  },

  ja: {
    moduleName: "モジュール 09",
    moduleTitle: "アーティストとの仕事",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "ボーカルプロデューサーの役割",
        body: "仕事は正確な音程ではなく、説得力のある表現を引き出すことです<br>エンジニアはミスを見つけ、プロデューサーはアーティストを開きます<br>聴き手は粗さは許しますが、退屈は許しません<br><br>雰囲気、ペース、信頼に責任を持つのがあなたです<br>良い表現は高価なマイクに勝ります<br>ピッチ補正は音程を直せても、意味は足せません",
        question: "ボーカリストとの仕事で最も重要なのは？",
        options: ["完璧な音程の正確さ", "説得力のある表現と信頼", "高価なマイク"],
        correct: 1,
        solution: "表現は技術的な正確さより重要です<br>音程は直せても意味は直せません<br>アーティストが開く条件を作るのが仕事です"
      },
      {
        title: "セッション前の準備",
        body: "事前に送ります：カラオケ、キー、テンポ、歌詞、構成<br>音だけでなく表現のリファレンスも共有してください<br>アーティストは準備して来るべきで、その場で覚えるべきではありません<br><br>録音前に歌いやすいキーを聞いてください<br>どの箇所が難しいかも確認します<br>1時間の準備が3時間のセッションを節約します",
        question: "セッション前に送るものは？",
        options: ["スタジオの住所だけ", "カラオケ、キー、テンポ、歌詞、表現のリファレンス", "何も送らず現地で考える"],
        correct: 1,
        solution: "カラオケ、キー、テンポ、歌詞、構成<br>表現のリファレンスは事前に共有します<br>準備したアーティストは自由に歌えます"
      },
      {
        title: "声に合うキー",
        body: "キーはどんなプラグインよりも多くを決めます<br>コーラスが限界にあると、アーティストは緊張して早く疲れます<br>1-2半音下げると表現が自由で温かくなります<br><br>本録音の前に最高音と最低音を試しください<br>低すぎるキーもエネルギーを殺します<br>声が耐えるのではなく自信を持って鳴る帯域を探します",
        question: "コーラスが音域の限界にあるときは？",
        options: ["そのまま歌わせる", "キーを1-2半音下げる", "コンプレッションを足す"],
        correct: 1,
        solution: "キーを1-2半音下げます<br>表現の自由さは元の高さより重要です<br>録音前に極端な音を試します"
      },
      {
        title: "雰囲気と快適さ",
        body: "照明、温度、水は些細なことではなく作業条件です<br>スタジオの余計な人は、悪いマイク以上にアーティストを緊張させます<br>見学者を外し、必要な人だけ残してください<br><br>快適なアーティストは大胆に歌い、選択肢を試します<br>緊張したアーティストは安全で退屈に歌います<br>スタジオは試験場ではなく工房です",
        question: "アーティストを最も緊張させるのは？",
        options: ["安価なマイク", "余計な人と試験のような空気", "リバーブがないこと"],
        correct: 1,
        solution: "余計な人と圧力は機材以上に緊張させます<br>快適さは大胆なテイクを生みます<br>スタジオは工房であり試験場ではありません"
      },
      {
        title: "声のウォームアップ",
        body: "本録音の前に10-15分のウォームアップ<br>冷えた声は細く聞こえ、高音で裂けます<br>ハミング、リップトリル、軽い音階、負荷はかけません<br><br>ウォームアップを本番のセッションにしないでください<br>テイク前に力を使い切らせるべきではありません<br>最初の2-3パスは実用的なウォームアップと考えます",
        question: "ウォームアップの時間は？",
        options: ["不要、すぐ録る", "10-15分の軽いエクササイズ", "1時間の本格的な歌唱"],
        correct: 1,
        solution: "10-15分の軽いウォームアップ<br>冷えた声は細く不安定です<br>テイク前に力を消費させません"
      },
      {
        title: "フィードバックの言葉",
        body: "責任ではなく結果を語ります：「もう1テイク」であり「音程が外れている」ではない<br>人格への批判はそのセッション全体でアーティストを閉じさせます<br>課題を具体的に：最後のフレーズをもう少し柔らかく<br><br>褒めるのも具体的に：そのラインがまさに良い<br>「間違い」ではなく「試そう」という言葉がすべてを変えます<br>あなたは演出家であり、裁判官ではありません",
        question: "フィードバックの伝え方は？",
        options: ["「音程が外れている、やり直して」", "「もう1テイク、最後のフレーズを柔らかく」", "黙って最善を期待する"],
        correct: 1,
        solution: "人格ではなく課題を語ります<br>漠然とした批判より具体的な修正<br>「間違い」ではなく「試そう」"
      },
      {
        title: "緊張をほどく",
        body: "最初のテイクはほぼ常に緊張しています。それは普通です<br>はっきり伝えてください：これは下書きで、誰も聞きません<br>賭け金を下げることが失敗への恐れを取り除きます<br><br>わざと下手に、あるいは可笑しく歌わせると力が抜けます<br>試しにと録り、そのまま録音を回し続けます<br>最良のテイクは頑張るのをやめた後に来ることが多いです",
        question: "アーティストの緊張をほどく方法は？",
        options: ["より厳しく正確さを求める", "賭け金を下げる：下書きで誰も聞かない", "他のボーカリストと比較する"],
        correct: 1,
        solution: "賭け金を下げ、テイクを下書きと呼びます<br>失敗への恐れが緊張の主因です<br>最良のテイクはリラックスの後に来ます"
      },
      {
        title: "感情は正確さに勝る",
        body: "意味のない完璧な音程は機能しません<br>ピッチ補正は高さを直せても表現は戻しません<br>数音が揺れても、感情のあるテイクを選んでください<br><br>まず性格、その後に清掃<br>無菌のボーカルは粗さのある生のテイクに負けます<br>聴き手が覚えているのは感覚であり、ヘルツではありません",
        question: "コンピングで選ぶテイクは？",
        options: ["最も音程が正確なもの", "数音が揺れても感情のあるもの", "最も大きいもの"],
        correct: 1,
        solution: "感情は完璧な音程より重要です<br>音程は補正でき、表現はできません<br>まず性格、その後に清掃"
      },
      {
        title: "表現とリファレンス",
        body: "表現のリファレンスを示します：音ではなく性格とエネルギー<br>「友達に話すように歌って」は技術用語より効きます<br>自分で下手に歌って見せると、アーティストは早く理解します<br><br>ヘルツやデシベルではなく、場面と相手を描写してください<br>ヴァースとコーラスで表現を変えると物語が生まれます<br>同じ歌詞が愚痴にも挑戦状にもなります",
        question: "求める表現の伝え方は？",
        options: ["技術用語で", "場面、相手、性格のリファレンスで", "イコライザーを見せて"],
        correct: 1,
        solution: "場面と相手を描写します<br>表現のリファレンスは音ではなく性格です<br>下手でも自分で歌う方が言葉より伝わります"
      },
      {
        title: "エネルギーの管理",
        body: "セッションのエネルギーは直線ではありません：上昇、頂点、下降<br>最も難しい箇所は頂点で録り、最後に回しません<br>30-40分ごとに休憩、水、静けさ<br><br>コーラスを20回連続で録らないでください。声が座ります<br>セクションを交互にして一部を焼き切らないようにします<br>時計ではなく声を見てください",
        question: "最も難しい箇所を録るタイミングは？",
        options: ["セッションの最後", "ウォームアップ後のエネルギーの頂点", "アーティストが疲れてから"],
        correct: 1,
        solution: "難しい箇所はエネルギーの頂点で<br>30-40分ごとに休憩<br>セクションを交互にし、一部を焼き切らない"
      },
      {
        title: "止めるべきとき",
        body: "掠れ、高音の裂け、苛立ちは停止信号です<br>そこから先は仕事ではなく声へのダメージです<br>疲れたアーティストは上手くならず、悪くなり傷つきます<br><br>明日新鮮な声で戻る方が良いでしょう<br>セッションは続けられますが、声は買えません<br>時間内に止めることもプロデューサーの判断です",
        question: "掠れや裂けが出たらどうする？",
        options: ["完璧になるまで続ける", "セッションを止めて後日戻る", "ヘッドフォンの音量を上げる"],
        correct: 1,
        solution: "掠れと裂けは停止信号です<br>疲労は根性では治りません<br>時間内に止めるのは専門的な判断です"
      },
      {
        title: "アーティスト対応のチェックリスト",
        body: `セッション前と最中に確認<br>${M09_CHK}素材とキーを事前に送った<br>${M09_CHK}10-15分のウォームアップ済み<br>${M09_CHK}スタジオには必要な人だけ<br>${M09_CHK}フィードバックは課題に向け、人格に向けない<br>${M09_CHK}30-40分ごとの休憩<br>${M09_CHK}声の停止信号を監視<br><br>アーティストが良ければテイクは来ます`,
        question: "アーティストのチェックリストに含まれるのは？",
        options: ["機材だけ", "準備、ウォームアップ、快適さ、言葉、休憩、停止信号", "セッションの料金だけ"],
        correct: 1,
        solution: "準備 → ウォームアップ → 快適さ → 言葉 → 休憩 → 停止<br>アーティストの状態が結果を決めます<br>機材は二次的です"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：キーを確認せずコーラスが限界<br>間違い#2：人の前で「音程が外れている」<br>間違い#3：休憩なしでコーラス20回連続<br><br>間違い#4：ウォームアップなしで冷えた声を録る<br>間違い#5：生のテイクより正確なテイクを選ぶ<br>間違い#6：完璧のために掠れるまで追い込む",
        question: "アーティスト対応で最も多い間違いは？",
        options: ["高価すぎるマイク", "人前での批判と間違ったキー", "休憩が多すぎる"],
        correct: 1,
        solution: "キーを確認し、批判は個別に<br>冷えた声で歌わず、コーラスを連続で焼かない<br>生のテイクは正確なテイクに勝ります"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ
// ============================================

function getModule09Meta(lang) {
  return MODULE09_DATA[lang] || MODULE09_DATA.ru;
}

function getModule09Cards(lang) {
  const data = MODULE09_DATA[lang] || MODULE09_DATA.ru;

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
      visual: M09_VISUALS[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}
