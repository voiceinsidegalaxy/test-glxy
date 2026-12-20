// ============================================
// МОДУЛЬ 08: ПРОЦЕСС ЗАПИСИ
// Файл: modules/module08/data.js
// Языки: ru / en / ja
// ============================================

const M08_CHK = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

const M08_VISUALS = [
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:55px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">48 kHz</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">24 bit</div></div><div class="dyn-block"><div class="dyn-bar" style="height:35px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">128 buf</div></div></div>`,

  `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:62%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">0 dBFS</span><span class="mid">-12 dBFS</span><span>-Inf</span></div></div>`,

  `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div><div class="g-bar" style="height:11px;background:#FFD700;"></div></div><div class="graph-name">Vocal<br>louder</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:11px;background:#007AFF;"></div><div class="g-bar" style="height:11px;background:#007AFF;"></div><div class="g-bar" style="height:11px;background:#007AFF;"></div></div><div class="graph-name">Music<br>support</div></div></div>`,

  `<div class="timer-badge">&lt; 10 ms</div>`,

  `<div class="mono-pill">15-20 cm</div>`,

  `<div class="room-wrap"><div class="room-box"></div><div class="corner-glow tl"></div><div class="corner-glow tr"></div><div class="corner-glow bl"></div><div class="corner-glow br"></div></div>`,

  `<div class="platform-row"><div class="plat-item"><div class="plat-val">8</div><div class="plat-bar" style="height:58px;background:#007AFF;"></div><div class="plat-name">Verse</div></div><div class="plat-item"><div class="plat-val">4</div><div class="plat-bar" style="height:40px;background:#AF52DE;"></div><div class="plat-name">Pre</div></div><div class="plat-item"><div class="plat-val">8</div><div class="plat-bar" style="height:86px;background:#FFD700;"></div><div class="plat-name">Chorus</div></div><div class="plat-item"><div class="plat-val">8</div><div class="plat-bar" style="height:50px;background:#FF9500;"></div><div class="plat-name">Bridge</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">3-5 full<br>takes</div></div><div class="dyn-block"><div class="dyn-bar" style="height:38px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">40 takes<br>fatigue</div></div></div>`,

  `<div class="phase-wrap"><div class="phase-row"><div class="phase-label">Take</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 Q 12.5 1 25 15 T 50 15 T 75 15 T 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#FFD700" stroke-width="2"/></svg></div></div><div class="phase-row"><div class="phase-label">Punch</div><div class="phase-sine"><svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 15 Q 12.5 1 25 15 T 50 15 T 75 15 T 100 15 T 125 15 T 150 15 T 175 15 T 200 15" fill="none" stroke="#007AFF" stroke-width="2"/><line x1="100" y1="0" x2="100" y2="30" stroke="#FF3B30" stroke-width="2"/></svg></div></div></div>`,

  `<div class="ab-switch"><div class="ab-btn a">L</div><div class="ab-arrow">⇄</div><div class="ab-btn b">R</div></div>`,

  `<div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Line 4 — best take</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><div class="check-text">Line 7 — keep energy</div></div><div class="check-row"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#FF9500"/><path d="M12 7v6" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle cx="12" cy="17" r="1.4" fill="#fff"/></svg><div class="check-text">Line 12 — punch later</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Setup</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Levels</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Takes</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Clipping</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">1024 buf<br>on tracking</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Copy-paste<br>doubles</div></div></div>`
];

const MODULE08_DATA = {
  ru: {
    moduleName: "Модуль 08",
    moduleTitle: "Процесс записи",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Подготовка сессии",
        body: "Стандарт записи: 48 kHz / 24 bit, буфер 32-128 сэмплов<br>24 bit даёт огромный запас — писать горячо не нужно<br>Собери шаблон сессии заранее: дорожки, шины, наушники<br><br>Сними с мастера лимитер и lookahead-плагины<br>Они добавляют задержку и мешают певцу<br>Шаблон экономит 20 минут на каждой сессии",
        question: "Какой стандарт для записи вокала?",
        options: ["44.1 kHz / 16 bit", "48 kHz / 24 bit и низкий буфер", "96 kHz / 32 bit обязательно"],
        correct: 1,
        solution: "48 kHz / 24 bit — рабочий стандарт<br>Низкий буфер снижает задержку<br>Шаблон сессии экономит время"
      },
      {
        title: "Гейн на записи",
        body: "Пики около -12 dBFS, средний уровень ещё ниже<br>24 bit позволяет писать тихо без потери качества<br>Клиппинг на записи невосстановим — дубль идёт в брак<br><br>Проверяй самый громкий момент песни, а не средний<br>Певец разогревается и к концу поёт громче<br>Оставь 10-12 dB запаса на неожиданный пик",
        question: "Какие пики держать при записи вокала?",
        options: ["Около 0 dBFS", "Около -12 dBFS", "Около -40 dBFS"],
        correct: 1,
        solution: "Пики -12 dBFS оставляют запас<br>24 bit не требует горячей записи<br>Проверяй самый громкий момент, а не средний"
      },
      {
        title: "Мониторинг для певца",
        body: "В наушниках певца вокал должен быть громче музыки<br>Комфорт важнее правильного баланса<br>Реверба немного: он помогает петь, но маскирует интонацию<br><br>Наушники закрытые, громкость умеренная — иначе просочится в микрофон<br>Один наушник надет, второй снят — рабочий приём для интонации<br>Спроси певца, что ему нужно, а не решай за него",
        question: "Каким должен быть баланс в наушниках певца?",
        options: ["Как в финальном миксе", "Вокал громче музыки, комфорт важнее", "Только музыка без вокала"],
        correct: 1,
        solution: "Вокал громче музыки — так певец слышит себя<br>Немного реверба для комфорта<br>Закрытые наушники против просачивания в микрофон"
      },
      {
        title: "Латентность",
        body: "Латентность — задержка между пением и звуком в наушниках<br>Больше 10-12 ms уже сбивает тайминг и интонацию<br>Буфер 32-128 сэмплов на записи, 512-1024 на сведении<br><br>Direct monitoring пропускает сигнал мимо DAW — задержки почти нет<br>Lookahead и линейная фаза дают задержку даже на мастере<br>Если певец жалуется на эхо — виновата латентность",
        question: "Что делать при жалобе на задержку в наушниках?",
        options: ["Поднять буфер до 1024", "Снизить буфер или включить direct monitoring", "Добавить реверба"],
        correct: 1,
        solution: "Низкий буфер или direct monitoring<br>Убери lookahead и линейную фазу из цепи<br>Больше 10-12 ms сбивает тайминг"
      },
      {
        title: "Дистанция и позиция",
        body: "Рабочая дистанция 15-20 см, поп-фильтр в 5-8 см от микрофона<br>Пой в ось микрофона — уход с оси красит верх<br>Отметь позицию на полу скотчем: дубли должны совпадать<br><br>Близко — тепло и гул, далеко — больше комнаты<br>Не меняй дистанцию между дублями без причины<br>Постоянство позиции даёт склеиваемые дубли",
        question: "Зачем отмечать позицию певца на полу?",
        options: ["Для порядка в студии", "Чтобы дубли совпадали по тембру", "Чтобы не задеть кабель"],
        correct: 1,
        solution: "Одинаковая дистанция = одинаковый тембр<br>Дубли склеиваются без сюрпризов<br>Отмечай позицию скотчем"
      },
      {
        title: "Акустика вокруг певца",
        body: "Кардиоида смотрит на певца — значит слышит стену за его спиной<br>Гаси в первую очередь поверхность позади певца, а не за микрофоном<br>Reflection filter помогает, но не лечит гул комнаты<br><br>Одеяло или панель за спиной убирает ранние отражения<br>Не глуши комнату полностью: мёртвая акустика давит на певца<br>Небольшая живость помогает интонации",
        question: "Что гасить в первую очередь при кардиоиде?",
        options: ["Стену за микрофоном", "Поверхность за спиной певца", "Пол под микрофоном"],
        correct: 1,
        solution: "Кардиоида слышит то, что за певцом<br>Панель или одеяло за спиной убирает отражения<br>Не глуши комнату полностью"
      },
      {
        title: "Разметка песни",
        body: "Разметь секции до записи: куплет, предприпев, припев, бридж<br>Маркеры и понятные имена дорожек экономят часы на компинге<br>Пиши в одну дорожку с плейлистом дублей, а не в 20 разных<br><br>Секции задают энергию: припев требует больше подачи<br>Певец ориентируется по маркерам, а не по памяти<br>Порядок в сессии — порядок в голове",
        question: "Как организовать дубли в сессии?",
        options: ["20 отдельных дорожек", "Одна дорожка с плейлистом дублей и маркерами", "Как получится"],
        correct: 1,
        solution: "Плейлист дублей на одной дорожке<br>Маркеры секций и понятные имена<br>Это ускоряет компинг в разы"
      },
      {
        title: "Сколько дублей",
        body: "Сначала 3-5 полных проходов — они дают энергию и варианты<br>Потом точечные исправления, а не бесконечные полные дубли<br>40 дублей — это усталость голоса и слуха, а не качество<br><br>Лучший дубль часто первый или второй<br>После 10 проходов певец теряет свежесть<br>Делай паузы: вода, тишина, 5 минут отдыха",
        question: "Сколько полных проходов нужно обычно?",
        options: ["Один и сразу правки", "3-5 полных проходов, потом точечные правки", "40 подряд без пауз"],
        correct: 1,
        solution: "3-5 полных проходов дают выбор и энергию<br>Дальше точечные исправления<br>Паузы сохраняют голос и слух"
      },
      {
        title: "Punch-in и overdub",
        body: "Punch-in — перезапись только проблемной фразы<br>Пиши с запасом до и после фразы, чтобы склеить на дыхании<br>Совпади по дистанции, подаче и тембру — иначе шов слышен<br><br>Прослушай предыдущую фразу и войди вместе с ней<br>Кроссфейд ставь на паузе или согласной, не на гласной<br>Плохой шов выдаёт себя скачком тембра",
        question: "Где ставить кроссфейд при punch-in?",
        options: ["Посередине гласной", "На паузе или согласной", "Где угодно"],
        correct: 1,
        solution: "Склейка на паузе или согласной<br>Пиши с запасом и совпадай по подаче<br>Скачок тембра выдаёт шов"
      },
      {
        title: "Даблы",
        body: "Дабл — это повторное живое пение той же партии, а не копия<br>Копипаст даёт фазовые проблемы и нулевую ширину<br>Живой дабл отличается микродеталями — это и создаёт объём<br><br>Совпадай по согласным и окончаниям фраз, не по каждой ноте<br>Пой тем же тоном и на той же дистанции<br>Ширина приходит от разницы, а не от дублирования файла",
        question: "Что такое правильный дабл?",
        options: ["Копия основной дорожки", "Повторное живое пение той же партии", "Тот же файл с ревербом"],
        correct: 1,
        solution: "Дабл поётся заново живьём<br>Копипаст даёт фазу и не даёт ширины<br>Совпадай по согласным и окончаниям"
      },
      {
        title: "Заметки во время сессии",
        body: "Отмечай удачные строки сразу, пока помнишь<br>Маркер, цвет или комментарий — любой способ, но пиши<br>Через час ты не вспомнишь, где был лучший припев<br><br>Записывай и проблемы: здесь шум, тут мимо ноты<br>Эти заметки — план компинга на завтра<br>Сессия без заметок превращается в археологию",
        question: "Когда отмечать удачные строки?",
        options: ["Потом, при компинге", "Сразу во время сессии", "Отмечать не нужно"],
        correct: 1,
        solution: "Отмечай сразу, пока помнишь<br>Пиши и удачные строки, и проблемы<br>Заметки — готовый план компинга"
      },
      {
        title: "Чек-лист сессии",
        body: `Перед первым дублем проверь<br>${M08_CHK}48 kHz / 24 bit, буфер низкий<br>${M08_CHK}Пики около -12 dBFS на громком месте<br>${M08_CHK}Латентность в норме, мастер-плагины сняты<br>${M08_CHK}Наушники настроены под певца<br>${M08_CHK}Позиция отмечена, поп-фильтр на месте<br>${M08_CHK}Секции размечены, дубли в плейлисте<br><br>Десять минут, которые спасают сессию`,
        question: "Что проверяется до первого дубля?",
        options: ["Только микрофон", "Формат, уровни, латентность, наушники, позиция, разметка", "Ничего, потом разберёмся"],
        correct: 1,
        solution: "Формат и уровни → латентность → наушники → позиция → разметка<br>Пики -12 dBFS на самом громком месте<br>Порядок в сессии экономит часы"
      },
      {
        title: "Частые ошибки",
        body: "Ошибка №1: запись в клиппинг — дубль в брак<br>Ошибка №2: буфер 1024 на записи — певец слышит эхо<br>Ошибка №3: реверб на весь монитор-микс — интонация плывёт<br><br>Ошибка №4: 40 дублей без пауз — усталость вместо качества<br>Ошибка №5: дабл копипастом — фаза вместо ширины<br>Ошибка №6: ни одной заметки за сессию",
        question: "Самая частая ошибка на записи?",
        options: ["Слишком тихая запись", "Высокий буфер и горячие пики без запаса", "Слишком много маркеров"],
        correct: 1,
        solution: "Низкий буфер и пики -12 dBFS<br>Не пой в клиппинг и не топи монитор ревербом<br>Дабл пой заново, а не копируй"
      }
    ]
  },

  en: {
    moduleName: "Module 08",
    moduleTitle: "Recording Process",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "Session Preparation",
        body: "Recording standard: 48 kHz / 24 bit, buffer 32-128 samples<br>24 bit gives huge headroom, so there is no need to record hot<br>Build a session template in advance: tracks, buses, headphones<br><br>Take the limiter and lookahead plugins off the master<br>They add latency and get in the singer's way<br>A template saves 20 minutes on every session",
        question: "What is the standard for recording vocals?",
        options: ["44.1 kHz / 16 bit", "48 kHz / 24 bit with a low buffer", "96 kHz / 32 bit is mandatory"],
        correct: 1,
        solution: "48 kHz / 24 bit is the working standard<br>A low buffer reduces latency<br>A session template saves time"
      },
      {
        title: "Gain While Recording",
        body: "Peaks around -12 dBFS, with the average level lower still<br>24 bit lets you record quietly with no quality loss<br>Clipping during recording cannot be repaired, the take is scrap<br><br>Check the loudest moment of the song, not the average<br>The singer warms up and sings louder towards the end<br>Leave 10-12 dB of headroom for an unexpected peak",
        question: "What peak level should you keep when recording vocals?",
        options: ["Around 0 dBFS", "Around -12 dBFS", "Around -40 dBFS"],
        correct: 1,
        solution: "Peaks at -12 dBFS leave headroom<br>24 bit does not require hot recording<br>Check the loudest moment, not the average"
      },
      {
        title: "Monitoring for the Singer",
        body: "In the singer's headphones the vocal should be louder than the music<br>Comfort matters more than a correct balance<br>Keep reverb modest: it helps singing but masks pitch<br><br>Use closed-back headphones at moderate volume, or sound will leak into the mic<br>One cup on and one off is a working trick for pitch<br>Ask the singer what they need instead of deciding for them",
        question: "What should the headphone balance be?",
        options: ["The same as the final mix", "Vocal louder than music, comfort first", "Music only, no vocal"],
        correct: 1,
        solution: "Vocal louder than music so the singer hears themselves<br>A little reverb for comfort<br>Closed-back headphones prevent bleed into the mic"
      },
      {
        title: "Latency",
        body: "Latency is the delay between singing and hearing it in the headphones<br>Above 10-12 ms it already disrupts timing and pitch<br>Buffer 32-128 samples for tracking, 512-1024 for mixing<br><br>Direct monitoring routes the signal around the DAW, so delay is negligible<br>Lookahead and linear-phase plugins add delay even on the master<br>If the singer complains about echo, latency is the culprit",
        question: "What should you do when the singer reports a delay?",
        options: ["Raise the buffer to 1024", "Lower the buffer or enable direct monitoring", "Add more reverb"],
        correct: 1,
        solution: "A low buffer or direct monitoring<br>Remove lookahead and linear phase from the chain<br>Above 10-12 ms timing falls apart"
      },
      {
        title: "Distance and Position",
        body: "Working distance is 15-20 cm, pop filter 5-8 cm from the mic<br>Sing into the axis, because moving off axis colours the top end<br>Mark the spot on the floor with tape so takes match<br><br>Close means warmth and boom, far means more room<br>Do not change distance between takes without a reason<br>A consistent position gives takes that edit together",
        question: "Why mark the singer's position on the floor?",
        options: ["To keep the studio tidy", "So takes match in tone", "To avoid tripping over cables"],
        correct: 1,
        solution: "Same distance means same tone<br>Takes edit together without surprises<br>Mark the position with tape"
      },
      {
        title: "Acoustics Around the Singer",
        body: "A cardioid points at the singer, so it hears the wall behind their back<br>Treat the surface behind the singer first, not the one behind the mic<br>A reflection filter helps but does not cure room boom<br><br>A blanket or panel behind the back removes early reflections<br>Do not deaden the room completely, a dead room presses on the singer<br>A little liveliness helps pitch",
        question: "What should be treated first with a cardioid?",
        options: ["The wall behind the microphone", "The surface behind the singer", "The floor under the mic"],
        correct: 1,
        solution: "A cardioid hears what is behind the singer<br>A panel or blanket behind the back removes reflections<br>Do not deaden the room completely"
      },
      {
        title: "Mapping the Song",
        body: "Map the sections before recording: verse, pre-chorus, chorus, bridge<br>Markers and clear track names save hours during comping<br>Record into one track with a take playlist, not 20 separate tracks<br><br>Sections set the energy: the chorus needs more delivery<br>The singer navigates by markers rather than memory<br>Order in the session means order in your head",
        question: "How should takes be organised in the session?",
        options: ["20 separate tracks", "One track with a take playlist and markers", "Whatever happens"],
        correct: 1,
        solution: "A take playlist on one track<br>Section markers and clear names<br>This speeds up comping many times over"
      },
      {
        title: "How Many Takes",
        body: "Start with 3-5 full passes, they give energy and options<br>Then make targeted fixes rather than endless full takes<br>40 takes means vocal and ear fatigue, not quality<br><br>The best take is often the first or second<br>After 10 passes the singer loses freshness<br>Take breaks: water, silence, five minutes of rest",
        question: "How many full passes are usually needed?",
        options: ["One, then straight to fixes", "3-5 full passes, then targeted fixes", "40 in a row without breaks"],
        correct: 1,
        solution: "3-5 full passes give choice and energy<br>Targeted fixes come after<br>Breaks protect the voice and the ears"
      },
      {
        title: "Punch-in and Overdub",
        body: "A punch-in re-records only the problem phrase<br>Record handles before and after so you can edit on a breath<br>Match distance, delivery and tone, or the join will be audible<br><br>Listen to the previous phrase and enter along with it<br>Place the crossfade on a pause or a consonant, not on a vowel<br>A bad join gives itself away with a jump in tone",
        question: "Where should the crossfade go on a punch-in?",
        options: ["In the middle of a vowel", "On a pause or a consonant", "Anywhere"],
        correct: 1,
        solution: "Edit on a pause or a consonant<br>Record handles and match the delivery<br>A jump in tone reveals the join"
      },
      {
        title: "Doubles",
        body: "A double is the same part sung again live, not a copy<br>Copy-paste creates phase problems and zero width<br>A live double differs in micro-detail, and that is what creates size<br><br>Match consonants and phrase endings, not every single note<br>Sing with the same tone at the same distance<br>Width comes from difference, not from duplicating a file",
        question: "What is a proper double?",
        options: ["A copy of the main track", "The same part sung again live", "The same file with reverb"],
        correct: 1,
        solution: "A double is sung again live<br>Copy-paste gives phase, not width<br>Match consonants and endings"
      },
      {
        title: "Notes During the Session",
        body: "Mark the good lines immediately, while you still remember<br>A marker, a colour or a comment, any method, but write it down<br>In an hour you will not recall where the best chorus was<br><br>Note the problems too: noise here, off-pitch there<br>Those notes are tomorrow's comping plan<br>A session without notes turns into archaeology",
        question: "When should good lines be marked?",
        options: ["Later, during comping", "Immediately during the session", "There is no need to mark them"],
        correct: 1,
        solution: "Mark immediately while you remember<br>Note both the good lines and the problems<br>Notes are a ready-made comping plan"
      },
      {
        title: "Session Checklist",
        body: `Before the first take, verify<br>${M08_CHK}48 kHz / 24 bit, low buffer<br>${M08_CHK}Peaks near -12 dBFS at the loudest point<br>${M08_CHK}Latency in check, master plugins removed<br>${M08_CHK}Headphones set for the singer<br>${M08_CHK}Position marked, pop filter in place<br>${M08_CHK}Sections mapped, takes in a playlist<br><br>Ten minutes that save the session`,
        question: "What should be checked before the first take?",
        options: ["Only the microphone", "Format, levels, latency, headphones, position, mapping", "Nothing, we will sort it out later"],
        correct: 1,
        solution: "Format and levels, then latency, headphones, position, mapping<br>Peaks at -12 dBFS on the loudest moment<br>Order in the session saves hours"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: recording into clipping scraps the take<br>Mistake #2: a 1024 buffer while tracking makes the singer hear echo<br>Mistake #3: reverb over the whole monitor mix makes pitch drift<br><br>Mistake #4: 40 takes without breaks brings fatigue, not quality<br>Mistake #5: copy-paste doubles give phase instead of width<br>Mistake #6: not a single note taken all session",
        question: "What is the most common recording mistake?",
        options: ["Recording too quietly", "A high buffer and hot peaks with no headroom", "Too many markers"],
        correct: 1,
        solution: "A low buffer and peaks at -12 dBFS<br>Never sing into clipping or drown the monitor in reverb<br>Sing doubles again instead of copying"
      }
    ]
  },

  ja: {
    moduleName: "モジュール 08",
    moduleTitle: "録音のプロセス",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "セッションの準備",
        body: "録音の標準：48 kHz / 24 bit、バッファは32-128サンプル<br>24 bitは余裕が大きいので、大きなレベルで録る必要はありません<br>テンプレートを事前に用意：トラック、バス、ヘッドフォン<br><br>マスターのリミッターとlookaheadプラグインは外します<br>これらはレイテンシーを増やし、シンガーの邪魔になります<br>テンプレートは毎セッション20分を節約します",
        question: "ボーカル録音の標準は？",
        options: ["44.1 kHz / 16 bit", "48 kHz / 24 bit と低いバッファ", "96 kHz / 32 bit が必須"],
        correct: 1,
        solution: "48 kHz / 24 bitが実用標準です<br>低いバッファはレイテンシーを減らします<br>テンプレートは時間を節約します"
      },
      {
        title: "録音時のゲイン",
        body: "ピークは-12 dBFS前後、平均レベルはさらに低く<br>24 bitなら品質を落とさず小さく録れます<br>録音時のクリッピングは修復できず、そのテイクは廃棄です<br><br>平均ではなく曲の最も大きい箇所を確認してください<br>シンガーは温まるにつれて終盤で大きくなります<br>予期しないピークのために10-12 dBの余裕を残します",
        question: "ボーカル録音で保つピークは？",
        options: ["0 dBFS前後", "-12 dBFS前後", "-40 dBFS前後"],
        correct: 1,
        solution: "-12 dBFSのピークで余裕を残します<br>24 bitは大きなレベルを必要としません<br>平均ではなく最大箇所を確認します"
      },
      {
        title: "シンガーのモニタリング",
        body: "シンガーのヘッドフォンではボーカルを音楽より大きくします<br>正しいバランスより快適さが重要です<br>リバーブは控えめに：歌いやすいですが音程を覆い隠します<br><br>密閉型を適度な音量で使います。さもないとマイクに漏れます<br>片方だけ装着しもう片方を外すのは音程確認の実用テクです<br>勝手に決めず、シンガーに必要なものを聞いてください",
        question: "ヘッドフォンのバランスはどうすべき？",
        options: ["最終ミックスと同じ", "ボーカルを音楽より大きく、快適さ優先", "音楽だけでボーカルなし"],
        correct: 1,
        solution: "ボーカルを大きくして自分の声を聞こえるようにします<br>快適さのために少量のリバーブ<br>密閉型でマイクへの漏れを防ぎます"
      },
      {
        title: "レイテンシー",
        body: "レイテンシーは歌ってからヘッドフォンで聞こえるまでの遅延です<br>10-12 msを超えるとタイミングと音程が崩れます<br>録音時はバッファ32-128、ミキシング時は512-1024<br><br>ダイレクトモニタリングはDAWを迂回するので遅延はほぼありません<br>lookaheadとリニアフェイズはマスターでも遅延を生みます<br>シンガーがエコーを訴えたら原因はレイテンシーです",
        question: "ヘッドフォンの遅延を訴えられたら？",
        options: ["バッファを1024に上げる", "バッファを下げるかダイレクトモニタリングを使う", "リバーブを足す"],
        correct: 1,
        solution: "低いバッファかダイレクトモニタリング<br>lookaheadとリニアフェイズをチェーンから外します<br>10-12 ms超でタイミングが崩れます"
      },
      {
        title: "距離と位置",
        body: "実用的な距離は15-20 cm、ポップフィルターはマイクから5-8 cm<br>軸に向かって歌います。軸外れは高域を色付けします<br>床にテープで位置を印します。テイクを揃えるためです<br><br>近いと温かさとブーム、遠いと部屋が増えます<br>理由なくテイク間で距離を変えないでください<br>位置が一定なら編集でつながるテイクになります",
        question: "シンガーの位置を床に印す理由は？",
        options: ["スタジオを整理するため", "テイクの音色を揃えるため", "ケーブルに引っかからないため"],
        correct: 1,
        solution: "同じ距離は同じ音色です<br>テイクは不意打ちなくつながります<br>位置はテープで印します"
      },
      {
        title: "シンガー周りの音響",
        body: "単一指向性はシンガーを向くので、その背後の壁を拾います<br>まず処理するのはマイクの後ろではなくシンガーの背後です<br>リフレクションフィルターは助かりますが部屋のブームは治しません<br><br>背後の毛布やパネルが初期反射を除きます<br>部屋を完全にデッドにしないでください。死んだ音響はシンガーを圧迫します<br>適度なライブ感が音程を助けます",
        question: "単一指向性で最初に処理すべきは？",
        options: ["マイクの後ろの壁", "シンガーの背後の面", "マイクの下の床"],
        correct: 1,
        solution: "単一指向性はシンガーの背後を拾います<br>背後のパネルや毛布が反射を除きます<br>部屋を完全にデッドにしないこと"
      },
      {
        title: "曲の構成をマップする",
        body: "録音前にセクションを印します：ヴァース、プリコーラス、コーラス、ブリッジ<br>マーカーと明確なトラック名がコンピングで何時間も節約します<br>20本の別トラックではなく、1本にテイクのプレイリストで録ります<br><br>セクションはエネルギーを決めます：コーラスはより強い表現が必要です<br>シンガーは記憶ではなくマーカーで進みます<br>セッションの秩序は頭の整理です",
        question: "テイクはどう整理する？",
        options: ["20本の別トラック", "1本のトラックにプレイリストとマーカー", "成り行きで"],
        correct: 1,
        solution: "1本のトラックにテイクのプレイリスト<br>セクションのマーカーと明確な名前<br>コンピングが何倍も速くなります"
      },
      {
        title: "テイク数",
        body: "まず3-5回のフルパス：エネルギーと選択肢が得られます<br>その後は部分的な修正で、延々とフルテイクは録りません<br>40テイクは声と耳の疲労であり、品質ではありません<br><br>最良のテイクは1回目か2回目であることが多いです<br>10回を超えるとシンガーは新鮮さを失います<br>休憩を入れてください：水、静けさ、5分の休息",
        question: "通常必要なフルパスの数は？",
        options: ["1回ですぐ修正", "3-5回のフルパス、その後に部分修正", "休憩なしで40回"],
        correct: 1,
        solution: "3-5回のフルパスが選択肢とエネルギーを生みます<br>その後は部分的な修正です<br>休憩は声と耳を守ります"
      },
      {
        title: "パンチインとオーバーダブ",
        body: "パンチインは問題のフレーズだけを録り直します<br>息の位置で編集できるよう前後に余白を付けて録ります<br>距離、表現、音色を合わせないと継ぎ目が聞こえます<br><br>前のフレーズを聴いて、それと一緒に入ってください<br>クロスフェードは母音ではなく休符や子音に置きます<br>悪い継ぎ目は音色の跳躍でバレます",
        question: "パンチインのクロスフェード位置は？",
        options: ["母音の真ん中", "休符または子音", "どこでもよい"],
        correct: 1,
        solution: "休符か子音でつなぎます<br>余白を付けて録り、表現を合わせます<br>音色の跳躍が継ぎ目を露出させます"
      },
      {
        title: "ダブリング",
        body: "ダブルは同じパートをもう一度生で歌うことで、コピーではありません<br>コピペは位相問題を生み、広がりはゼロです<br>生のダブルは微細な違いがあり、それが厚みを作ります<br><br>すべての音ではなく子音とフレーズの語尾を合わせます<br>同じ声質、同じ距離で歌ってください<br>広がりは違いから生まれ、ファイルの複製からは生まれません",
        question: "正しいダブルとは？",
        options: ["メイントラックのコピー", "同じパートをもう一度生で歌う", "同じファイルにリバーブ"],
        correct: 1,
        solution: "ダブルはもう一度生で歌います<br>コピペは位相を生み広がりを生みません<br>子音と語尾を合わせます"
      },
      {
        title: "セッション中のメモ",
        body: "良いラインは覚えているうちにすぐ印します<br>マーカー、色、コメント、方法は何でもよいので書いてください<br>1時間後、最良のコーラスがどこだったか思い出せません<br><br>問題も記録します：ここにノイズ、ここは音程が外れた<br>そのメモが明日のコンピング計画です<br>メモのないセッションは考古学になります",
        question: "良いラインを印すタイミングは？",
        options: ["後でコンピング時に", "セッション中にすぐ", "印す必要はない"],
        correct: 1,
        solution: "覚えているうちにすぐ印します<br>良いラインと問題の両方を書きます<br>メモは既製のコンピング計画です"
      },
      {
        title: "セッションのチェックリスト",
        body: `最初のテイク前に確認<br>${M08_CHK}48 kHz / 24 bit、バッファは低く<br>${M08_CHK}最大箇所でピーク-12 dBFS前後<br>${M08_CHK}レイテンシー正常、マスタープラグイン外し<br>${M08_CHK}ヘッドフォンをシンガーに合わせて調整<br>${M08_CHK}位置を印し、ポップフィルター設置<br>${M08_CHK}セクションを印し、テイクはプレイリストへ<br><br>セッションを救う10分間です`,
        question: "最初のテイク前に確認するのは？",
        options: ["マイクだけ", "フォーマット、レベル、レイテンシー、ヘッドフォン、位置、構成", "何もない、後で考える"],
        correct: 1,
        solution: "フォーマットとレベル → レイテンシー → ヘッドフォン → 位置 → 構成<br>最大箇所でピーク-12 dBFS<br>セッションの秩序は何時間も節約します"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：クリッピングで録音 — テイクは廃棄<br>間違い#2：録音時にバッファ1024 — シンガーはエコーを聞きます<br>間違い#3：モニター全体にリバーブ — 音程が流れます<br><br>間違い#4：休憩なしで40テイク — 品質ではなく疲労<br>間違い#5：コピペのダブル — 広がりの代わりに位相<br>間違い#6：セッション中メモが一つもない",
        question: "録音で最も多い間違いは？",
        options: ["小さすぎる録音", "高いバッファと余裕のない大きなピーク", "マーカーが多すぎる"],
        correct: 1,
        solution: "低いバッファとピーク-12 dBFS<br>クリッピングに歌わず、モニターをリバーブで埋めない<br>ダブルはコピーせず歌い直します"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ
// ============================================

function getModule08Meta(lang) {
  return MODULE08_DATA[lang] || MODULE08_DATA.ru;
}

function getModule08Cards(lang) {
  const data = MODULE08_DATA[lang] || MODULE08_DATA.ru;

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
      visual: M08_VISUALS[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}
