// ============================================
// МОДУЛЬ 07: ТИПЫ МИКРОФОНОВ
// Файл: modules/module07/data.js
// Языки: ru / en / ja
// ============================================

const M07_CHK = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

const M07_VISUALS = [
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Dynamic</div></div><div class="dyn-block"><div class="dyn-bar" style="height:75px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Condenser</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Ribbon</div></div></div>`,

  `<div class="graph-dual"><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:12px;background:#007AFF;"></div><div class="g-bar" style="height:12px;background:#007AFF;"></div><div class="g-bar" style="height:12px;background:#007AFF;"></div></div><div class="graph-name">Dynamic<br>low output</div></div><div class="graph-col"><div class="graph-bars"><div class="g-bar" style="height:12px;background:#FFD700;"></div><div class="g-bar" style="height:12px;background:#FFD700;"></div><div class="g-bar" style="height:12px;background:#FFD700;"></div><div class="g-bar" style="height:12px;background:#FFD700;"></div><div class="g-bar" style="height:12px;background:#FFD700;"></div><div class="g-bar" style="height:12px;background:#FFD700;"></div></div><div class="graph-name">Condenser<br>high output</div></div></div>`,

  `<div class="timer-badge">+48V</div>`,

  `<svg viewBox="0 0 150 132" style="width:100%;max-width:150px;height:auto" role="img" aria-label="Figure-8 polar pattern"><line x1="12" y1="66" x2="138" y2="66" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><path d="M75 66 C 47 47 47 15 75 15 C 103 15 103 47 75 66 Z" fill="rgba(255,215,0,.18)" stroke="#FFD700" stroke-width="2"/><path d="M75 66 C 47 85 47 117 75 117 C 103 117 103 85 75 66 Z" fill="rgba(175,82,222,.18)" stroke="#AF52DE" stroke-width="2"/><circle cx="75" cy="66" r="3.5" fill="#FFD700"/><text x="75" y="10" fill="#FFD700" font-size="10" font-family="Inter,sans-serif" text-anchor="middle">+</text><text x="75" y="129" fill="#AF52DE" font-size="10" font-family="Inter,sans-serif" text-anchor="middle">−</text><text x="4" y="69" fill="#8E8E93" font-size="9" font-family="Inter,sans-serif">0</text><text x="141" y="69" fill="#8E8E93" font-size="9" font-family="Inter,sans-serif">0</text></svg>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:78px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">LDC<br>25-34 mm</div></div><div class="dyn-block"><div class="dyn-bar" style="height:34px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">SDC<br>~12 mm</div></div></div>`,

  `<svg viewBox="0 0 330 118" style="width:100%;max-width:330px;height:auto" role="img" aria-label="Omni, cardioid and figure-8 patterns"><circle cx="52" cy="52" r="30" fill="rgba(52,199,89,.16)" stroke="#34C759" stroke-width="2"/><circle cx="52" cy="52" r="3" fill="#34C759"/><text x="52" y="103" fill="#34C759" font-size="11" font-weight="600" font-family="Inter,sans-serif" text-anchor="middle">Omni</text><path d="M165 88 C 131 70 127 26 165 22 C 203 26 199 70 165 88 Z" fill="rgba(255,215,0,.16)" stroke="#FFD700" stroke-width="2"/><circle cx="165" cy="88" r="3" fill="#FFD700"/><text x="165" y="103" fill="#FFD700" font-size="11" font-weight="600" font-family="Inter,sans-serif" text-anchor="middle">Cardioid</text><path d="M278 52 C 260 40 260 20 278 20 C 296 20 296 40 278 52 Z" fill="rgba(175,82,222,.18)" stroke="#AF52DE" stroke-width="2"/><path d="M278 52 C 260 64 260 84 278 84 C 296 84 296 64 278 52 Z" fill="rgba(175,82,222,.18)" stroke="#AF52DE" stroke-width="2"/><circle cx="278" cy="52" r="3" fill="#AF52DE"/><text x="278" y="103" fill="#AF52DE" font-size="11" font-weight="600" font-family="Inter,sans-serif" text-anchor="middle">Figure-8</text></svg>`,

  `<svg viewBox="0 0 175 140" style="width:100%;max-width:175px;height:auto" role="img" aria-label="Cardioid pattern with rear null"><line x1="87" y1="20" x2="87" y2="120" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 3"/><path d="M87 110 C 47 92 43 30 87 26 C 131 30 127 92 87 110 Z" fill="rgba(255,215,0,.16)" stroke="#FFD700" stroke-width="2"/><circle cx="87" cy="110" r="4" fill="#FFD700"/><text x="87" y="16" fill="#FFD700" font-size="10" font-weight="600" font-family="Inter,sans-serif" text-anchor="middle">0° MAX</text><text x="87" y="134" fill="#FF3B30" font-size="10" font-weight="600" font-family="Inter,sans-serif" text-anchor="middle">180° NULL</text></svg>`,

  `<div class="spectrum-compare"><div class="spectrum-line ref" style="bottom:72px"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref" style="bottom:77px">5 cm</div><div class="spectrum-label mix">25 cm</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FF9500;border-radius:8px;"></div><div class="dyn-bar-label">Tube<br>harmonics</div></div><div class="dyn-block"><div class="dyn-bar" style="height:55px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">FET<br>clean</div></div></div>`,

  `<div class="platform-row"><div class="plat-item"><div class="plat-val">mid</div><div class="plat-bar" style="height:70px;background:#FFD700;"></div><div class="plat-name">U87</div></div><div class="plat-item"><div class="plat-val">flex</div><div class="plat-bar" style="height:60px;background:#007AFF;"></div><div class="plat-name">C414</div></div><div class="plat-item"><div class="plat-val">air</div><div class="plat-bar" style="height:88px;background:#AF52DE;"></div><div class="plat-name">C800G</div></div><div class="plat-item"><div class="plat-val">dense</div><div class="plat-bar" style="height:52px;background:#34C759;"></div><div class="plat-name">SM7B</div></div></div>`,

  `<div class="room-wrap"><div class="room-box"></div><div class="corner-glow tl"></div><div class="corner-glow tr"></div><div class="corner-glow bl"></div><div class="corner-glow br"></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Room</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Pattern</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Gain</div></div></div>`,

  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Omni<br>bad room</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Off-axis<br>singing</div></div><div class="dyn-block"><div class="dyn-bar" style="height:42px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Price<br>first</div></div></div>`
];

const MODULE07_DATA = {
  ru: {
    moduleName: "Модуль 07",
    moduleTitle: "Типы микрофонов",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Зачем знать типы микрофонов",
        body: "Микрофон — первый EQ в цепи: он решает, что вообще попадёт в запись<br>Динамика, конденсатор и лента звучат по-разному на одном голосе<br>Правильный выбор экономит часы обработки<br><br>Микрофон подбирают под голос, комнату и жанр<br>Дорогой не значит подходящий<br>Ошибку выбора не лечат плагинами",
        question: "Почему выбор микрофона важнее плагинов?",
        options: ["Микрофон дороже плагинов", "Он определяет, что попадёт в запись изначально", "Плагины не работают с вокалом"],
        correct: 1,
        solution: "Микрофон — первый фильтр в цепи<br>Незаписанное нельзя восстановить обработкой<br>Подбирай под голос, комнату и жанр"
      },
      {
        title: "Динамические микрофоны",
        body: "Динамический микрофон: катушка в магнитном поле, фантом не нужен<br>Держит огромное давление — до 150-180 dB SPL<br>Ниже чувствительность, меньше деталей верха<br><br>SM7B, SM58, RE20 — рабочая лошадка вокала<br>Прощает необработанную комнату и близкую подачу<br>Требует много чистого гейна: 55-65 dB на преампе",
        question: "Что верно для динамического микрофона?",
        options: ["Нужен фантом +48V", "Фантом не нужен, держит высокий SPL", "Ломается от громкого голоса"],
        correct: 1,
        solution: "Фантом не нужен, давление держит огромное<br>Меньше деталей верха и низкая отдача<br>Нужен преамп с большим чистым гейном"
      },
      {
        title: "Конденсаторные микрофоны",
        body: "Конденсаторный микрофон: заряженная мембрана, нужен +48V<br>Высокая чувствительность и детальный верх<br>Слышит комнату — а значит и её проблемы<br><br>Большая диафрагма — стандарт для студийного вокала<br>Требует акустической обработки и поп-фильтра<br>В плохой комнате конденсатор подчеркнёт всё лишнее",
        question: "Что нужно конденсаторному микрофону?",
        options: ["Ничего дополнительного", "Фантом +48V и обработанная комната", "Только поп-фильтр"],
        correct: 1,
        solution: "Питание +48V обязательно<br>Высокая чувствительность слышит комнату<br>Без обработки получишь мутный и гулкий вокал"
      },
      {
        title: "Ленточные микрофоны",
        body: "Ленточный микрофон: тонкая алюминиевая лента в магните<br>Родная диаграмма — восьмёрка, верх мягкий и шелковистый<br>Очень низкая отдача: нужен преамп с гейном 60-70 dB<br><br>Пассивную ленту можно повредить фантомом при плохой коммутации<br>Активные ленты требуют +48V — читай мануал<br>Боится потока воздуха: не дуй и не ставь на сквозняке",
        question: "Какая диаграмма у классической ленты?",
        options: ["Кардиоида", "Восьмёрка", "Круг"],
        correct: 1,
        solution: "Родная диаграмма — восьмёрка<br>Мягкий верх, низкая отдача, нужен большой гейн<br>Фантом и поток воздуха могут повредить ленту"
      },
      {
        title: "Большая и малая диафрагма",
        body: "Большая диафрагма (LDC, 25-34 мм): плотнее, окрашеннее, ближе<br>Меньше собственного шума, выражен проксимити-эффект<br>Малая диафрагма (SDC, около 12 мм): быстрее транзиенты, точнее верх<br><br>Для вокала почти всегда LDC<br>SDC — акустика, оверхеды, перкуссия<br>Размер меняет характер, а не класс качества",
        question: "Что обычно выбирают для студийного вокала?",
        options: ["Малую диафрагму SDC", "Большую диафрагму LDC", "Размер не влияет"],
        correct: 1,
        solution: "LDC даёт плотность и близость<br>SDC точнее на транзиентах — для инструментов<br>Размер — это характер, а не класс качества"
      },
      {
        title: "Диаграммы направленности",
        body: "Круг (omni): слышит всё, самая естественная, без проксимити<br>Кардиоида: фронт принимает, тыл отсекает<br>Супер и гиперкардиоида: уже фронт, но есть тыловой лепесток<br>Восьмёрка: фронт и тыл, боковые нули, сильный проксимити<br><br>Чем уже диаграмма, тем сильнее проксимити-эффект<br>В плохой комнате узкая диаграмма — твой друг",
        question: "У какой диаграммы нет проксимити-эффекта?",
        options: ["У кардиоиды", "У круга (omni)", "У восьмёрки"],
        correct: 1,
        solution: "Круг не даёт проксимити-эффекта<br>Чем уже диаграмма, тем сильнее подъём низа вблизи<br>Восьмёрка — самый сильный проксимити"
      },
      {
        title: "Кардиоида для вокала",
        body: "Кардиоида — рабочая диаграмма для вокала<br>Максимум на 0°, нуль на 180°: туда ставим монитор и шум ПК<br>Пой строго в ось — уход с оси красит верх сильнее любого EQ<br><br>Направь нуль диаграммы на источник шума<br>Поп-фильтр в 5-8 см, певец в 15-20 см<br>Отклонение от оси меняет тембр заметно",
        question: "Где у кардиоиды зона максимального отсечения?",
        options: ["Спереди на 0°", "Сзади на 180°", "По бокам на 90°"],
        correct: 1,
        solution: "Нуль кардиоиды — сзади, на 180°<br>Направь нуль на шум: монитор, ПК, окно<br>Пой в ось, уход с оси красит верх"
      },
      {
        title: "Проксимити-эффект",
        body: "Проксимити-эффект: подъём низа при близкой подаче<br>Заметен уже с 15 см, на 5 см даёт +6-10 dB ниже 200 Hz<br>Это инструмент: тепло и близость для интимного вокала<br><br>Не нужен низ — отойди на 20-25 см или включи HPF<br>HPF 80-120 Hz убирает гул, не трогая тело голоса<br>Держи дистанцию постоянной, иначе тембр плывёт",
        question: "Как убрать лишний низ от близкой подачи?",
        options: ["Поднять низ эквалайзером", "Отойти дальше или включить HPF 80-120 Hz", "Петь громче"],
        correct: 1,
        solution: "Отойди на 20-25 см или включи HPF<br>HPF 80-120 Hz снимает гул, оставляя тело<br>Постоянная дистанция = стабильный тембр"
      },
      {
        title: "Лампа против транзистора",
        body: "Ламповый: чётные гармоники, мягкое насыщение, дорогой верх<br>Нужен отдельный блок питания и прогрев 10-15 минут<br>Транзисторный (FET): чистый, быстрый, низкий шум, включил и пой<br><br>Лампа красит — это не всегда плюс<br>Для агрессивного попа часто чище FET<br>Для джаза и баллады лампа даёт объём",
        question: "Чем отличается ламповый микрофон?",
        options: ["Он всегда точнее", "Гармоники и окраска, нужен БП и прогрев", "Он не требует питания"],
        correct: 1,
        solution: "Лампа добавляет гармоники и окраску<br>Нужен блок питания и прогрев перед записью<br>FET чище и быстрее — тоже осознанный выбор"
      },
      {
        title: "Легендарные модели",
        body: "Neumann U87 — универсальная классика, середина и разборчивость<br>AKG C414 — много диаграмм, гибкость под любой голос<br>Sony C800G — воздух и блеск, звук современного попа<br>Shure SM7B — плотность, прощает комнату, нужен гейн<br><br>Neumann TLM103 — чистый современный LDC без лампы<br>Это ориентиры, а не обязательный список<br>Слушай свой голос в конкретном микрофоне",
        question: "Какой микрофон известен как динамический для необработанных комнат?",
        options: ["Sony C800G", "Shure SM7B", "Neumann U87"],
        correct: 1,
        solution: "SM7B — динамический, прощает комнату<br>U87 и C414 — конденсаторные универсалы<br>C800G — про воздух и блеск"
      },
      {
        title: "Что выбрать под задачу",
        body: "Комната без обработки → динамический кардиоидный, близко<br>Обработанная комната → LDC, дистанция 15-20 см<br>Резкий голос → лента или лампа, мягкий верх<br>Тёмный голос → яркий конденсатор, воздух сверху<br><br>Бюджет ограничен: сначала обработка, потом микрофон<br>Дорогой микрофон в гулкой комнате хуже дешёвого в тихой<br>Комната — часть микрофона",
        question: "Что брать при необработанной комнате?",
        options: ["Круговой конденсатор", "Динамический кардиоидный и близкая подача", "Ленту на расстоянии"],
        correct: 1,
        solution: "Необработанная комната → динамический кардиоидный<br>Близкая подача снижает долю комнаты<br>Сначала обработка, потом апгрейд микрофона"
      },
      {
        title: "Чек-лист выбора",
        body: `Перед записью проверь выбор<br>${M07_CHK}Комната оценена: гул, отражения, шум<br>${M07_CHK}Диаграмма направлена нулём на шум<br>${M07_CHK}Питание проверено по мануалу микрофона<br>${M07_CHK}Дистанция 15-20 см, поп-фильтр на месте<br>${M07_CHK}Гейн выставлен: пики около -12 dBFS<br><br>Пять минут, которые спасают дубль`,
        question: "Что проверяется до первого дубля?",
        options: ["Только цена микрофона", "Комната, диаграмма, питание, дистанция, гейн", "Ничего, всё решает обработка"],
        correct: 1,
        solution: "Комната → диаграмма → питание → дистанция → гейн<br>Пики около -12 dBFS оставляют запас<br>Ошибку записи не исправить плагином"
      },
      {
        title: "Частые ошибки",
        body: "Ошибка №1: круговая диаграмма (omni) в гулкой комнате — слышно всё<br>Ошибка №2: фантом на пассивную ленту через плохой патч<br>Ошибка №3: пение мимо оси — верх тускнеет<br><br>Ошибка №4: 5 см до микрофона без HPF — гул<br>Ошибка №5: выбор по цене, а не по голосу<br>Ошибка №6: апгрейд микрофона вместо обработки комнаты",
        question: "Самая частая ошибка выбора микрофона?",
        options: ["Слишком дешёвый микрофон", "Выбор по цене без учёта голоса и комнаты", "Слишком длинный кабель"],
        correct: 1,
        solution: "Подбирай под голос и комнату, а не по цене<br>Круговая диаграмма в гулкой комнате и пение мимо оси — типичные промахи<br>Обработка комнаты важнее апгрейда микрофона"
      }
    ]
  },

  en: {
    moduleName: "Module 07",
    moduleTitle: "Microphone Types",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "Why Microphone Types Matter",
        body: "The microphone is the first EQ in the chain: it decides what gets recorded at all<br>Dynamic, condenser and ribbon sound different on the same voice<br>The right choice saves hours of processing<br><br>Match the mic to the voice, the room and the genre<br>Expensive does not mean suitable<br>No plugin fixes a wrong choice",
        question: "Why does mic choice matter more than plugins?",
        options: ["Microphones cost more than plugins", "It decides what enters the recording in the first place", "Plugins do not work on vocals"],
        correct: 1,
        solution: "The mic is the first filter in the chain<br>What was never recorded cannot be restored<br>Match it to voice, room and genre"
      },
      {
        title: "Dynamic Microphones",
        body: "A dynamic mic is a coil in a magnetic field, no phantom needed<br>It handles enormous pressure, up to 150-180 dB SPL<br>Lower sensitivity and less high-end detail<br><br>SM7B, SM58, RE20 are vocal workhorses<br>They forgive untreated rooms and close delivery<br>They need a lot of clean gain: 55-65 dB at the preamp",
        question: "What is true about a dynamic microphone?",
        options: ["It needs +48V phantom", "No phantom needed, handles high SPL", "It breaks from loud singing"],
        correct: 1,
        solution: "No phantom required, very high SPL handling<br>Less high-end detail and low output<br>Needs a preamp with plenty of clean gain"
      },
      {
        title: "Condenser Microphones",
        body: "A condenser mic uses a charged diaphragm and needs +48V<br>High sensitivity and detailed top end<br>It hears the room, which means it hears the room's problems<br><br>A large diaphragm is the studio vocal standard<br>It requires acoustic treatment and a pop filter<br>In a bad room a condenser highlights everything unwanted",
        question: "What does a condenser microphone need?",
        options: ["Nothing extra", "+48V phantom and a treated room", "Only a pop filter"],
        correct: 1,
        solution: "+48V power is mandatory<br>High sensitivity hears the room<br>Without treatment you get muddy, boomy vocals"
      },
      {
        title: "Ribbon Microphones",
        body: "A ribbon mic uses a thin aluminium ribbon in a magnetic field<br>Its native pattern is figure-8, with smooth silky highs<br>Very low output: a preamp with 60-70 dB of gain is required<br><br>A passive ribbon can be damaged by phantom through bad patching<br>Active ribbons require +48V, so read the manual<br>It is sensitive to air blasts: never blow into it or leave it in a draft",
        question: "What is the native pattern of a classic ribbon?",
        options: ["Cardioid", "Figure-8", "Omni"],
        correct: 1,
        solution: "The native pattern is figure-8<br>Smooth highs, low output, lots of gain needed<br>Phantom and air blasts can damage the ribbon"
      },
      {
        title: "Large vs Small Diaphragm",
        body: "Large diaphragm (LDC, 25-34 mm): denser, more coloured, closer<br>Lower self-noise and a pronounced proximity effect<br>Small diaphragm (SDC, about 12 mm): faster transients, more accurate highs<br><br>For vocals it is almost always an LDC<br>SDC suits acoustic instruments, overheads and percussion<br>Size changes character, not quality class",
        question: "What is usually chosen for studio vocals?",
        options: ["A small diaphragm SDC", "A large diaphragm LDC", "Size makes no difference"],
        correct: 1,
        solution: "An LDC gives density and closeness<br>An SDC is more accurate on transients, for instruments<br>Size is character, not a quality tier"
      },
      {
        title: "Polar Patterns",
        body: "Omni hears everything, is the most natural, and has no proximity effect<br>Cardioid accepts the front and rejects the rear<br>Super and hypercardioid narrow the front but add a rear lobe<br>Figure-8 takes front and rear with side nulls and strong proximity<br><br>The tighter the pattern, the stronger the proximity effect<br>In a bad room a tight pattern is your friend",
        question: "Which pattern has no proximity effect?",
        options: ["Cardioid", "Omni", "Figure-8"],
        correct: 1,
        solution: "Omni has no proximity effect<br>The tighter the pattern, the stronger the low-end lift up close<br>Figure-8 has the strongest proximity effect"
      },
      {
        title: "Cardioid for Vocals",
        body: "Cardioid is the working pattern for vocals<br>Maximum at 0°, null at 180°: aim that null at monitors and computer noise<br>Sing straight into the axis, because off-axis colouration beats any EQ<br><br>Point the pattern's null at the noise source<br>Pop filter at 5-8 cm, singer at 15-20 cm<br>Moving off axis changes the tone noticeably",
        question: "Where does a cardioid reject the most?",
        options: ["At the front, 0°", "At the rear, 180°", "At the sides, 90°"],
        correct: 1,
        solution: "The cardioid null is at the rear, 180°<br>Aim it at noise: monitor, computer, window<br>Sing on axis, off-axis colours the top end"
      },
      {
        title: "Proximity Effect",
        body: "Proximity effect is a low-end lift when you sing close<br>Noticeable from 15 cm, and at 5 cm it adds +6-10 dB below 200 Hz<br>It is a tool: warmth and intimacy for close vocals<br><br>If you do not want the lows, back off to 20-25 cm or engage an HPF<br>An HPF at 80-120 Hz removes boom without touching the body of the voice<br>Keep the distance constant or the tone drifts",
        question: "How do you remove excess low end from close delivery?",
        options: ["Boost the lows with EQ", "Back off or engage an HPF at 80-120 Hz", "Sing louder"],
        correct: 1,
        solution: "Back off to 20-25 cm or engage an HPF<br>80-120 Hz removes boom and keeps the body<br>Constant distance means stable tone"
      },
      {
        title: "Tube vs FET",
        body: "Tube mics add even harmonics, soft saturation and an expensive top end<br>They need a separate power supply and 10-15 minutes of warm-up<br>FET mics are clean, fast and low-noise: switch on and sing<br><br>Tube colouration is not always a plus<br>For aggressive pop a FET is often cleaner<br>For jazz and ballads a tube gives dimension",
        question: "What characterises a tube microphone?",
        options: ["It is always more accurate", "Harmonics and colour, needs a PSU and warm-up", "It needs no power"],
        correct: 1,
        solution: "A tube adds harmonics and colour<br>It needs a power supply and warm-up before recording<br>A FET is cleaner and faster, also a deliberate choice"
      },
      {
        title: "Legendary Models",
        body: "Neumann U87 is the versatile classic, midrange and intelligibility<br>AKG C414 offers many patterns and flexibility for any voice<br>Sony C800G brings air and shine, the sound of modern pop<br>Shure SM7B is dense, forgives the room and needs gain<br><br>Neumann TLM103 is a clean modern LDC without a tube<br>These are reference points, not a required shopping list<br>Listen to your own voice through the specific mic",
        question: "Which mic is known as a dynamic for untreated rooms?",
        options: ["Sony C800G", "Shure SM7B", "Neumann U87"],
        correct: 1,
        solution: "The SM7B is dynamic and forgives the room<br>U87 and C414 are condenser all-rounders<br>The C800G is about air and shine"
      },
      {
        title: "Choosing for the Task",
        body: "Untreated room means a dynamic cardioid, up close<br>A treated room means an LDC at 15-20 cm<br>A harsh voice suits a ribbon or a tube for smoother highs<br>A dark voice suits a bright condenser for air on top<br><br>On a budget, treat the room before upgrading the mic<br>An expensive mic in a boomy room loses to a cheap mic in a quiet one<br>The room is part of the microphone",
        question: "What should you pick for an untreated room?",
        options: ["An omni condenser", "A dynamic cardioid with close delivery", "A ribbon at a distance"],
        correct: 1,
        solution: "Untreated room means a dynamic cardioid<br>Close delivery lowers the share of room sound<br>Treatment first, microphone upgrade after"
      },
      {
        title: "Selection Checklist",
        body: `Before recording, verify your choice<br>${M07_CHK}Room assessed: boom, reflections, noise<br>${M07_CHK}Pattern null aimed at the noise<br>${M07_CHK}Power checked against the mic manual<br>${M07_CHK}Distance 15-20 cm, pop filter in place<br>${M07_CHK}Gain set so peaks sit near -12 dBFS<br><br>Five minutes that save the take`,
        question: "What should be checked before the first take?",
        options: ["Only the price of the mic", "Room, pattern, power, distance, gain", "Nothing, processing handles it"],
        correct: 1,
        solution: "Room, then pattern, power, distance and gain<br>Peaks near -12 dBFS leave headroom<br>A recording mistake cannot be fixed with a plugin"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: omni in a boomy room hears everything<br>Mistake #2: phantom into a passive ribbon through bad patching<br>Mistake #3: singing off axis dulls the top end<br><br>Mistake #4: 5 cm from the mic with no HPF means boom<br>Mistake #5: choosing by price instead of by voice<br>Mistake #6: upgrading the mic instead of treating the room",
        question: "What is the most common microphone mistake?",
        options: ["A mic that is too cheap", "Choosing by price without considering voice and room", "A cable that is too long"],
        correct: 1,
        solution: "Match the voice and the room, not the price<br>Omni in a boomy room and off-axis singing are classic misses<br>Room treatment matters more than a mic upgrade"
      }
    ]
  },

  ja: {
    moduleName: "モジュール 07",
    moduleTitle: "マイクのタイプ",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "マイクのタイプを知る理由",
        body: "マイクはチェーン最初のEQです：何が録音に入るかを決めます<br>ダイナミック、コンデンサー、リボンは同じ声でも違う音になります<br>正しい選択は何時間もの処理を節約します<br><br>マイクは声、部屋、ジャンルに合わせて選びます<br>高価＝適切ではありません<br>選択の失敗はプラグインでは直せません",
        question: "マイクの選択がプラグインより重要な理由は？",
        options: ["マイクの方が高価だから", "録音に何が入るかを最初決めるから", "プラグインはボーカルに効かないから"],
        correct: 1,
        solution: "マイクはチェーン最初のフィルターです<br>録音されなかったものは処理で復元できません<br>声、部屋、ジャンルに合わせて選びます"
      },
      {
        title: "ダイナミックマイク",
        body: "ダイナミックマイクは磁界の中のコイルで、ファンタム電源は不要です<br>150-180 dB SPLという非常に高い音圧に耐えます<br>感度は低く、高域のディテールは少なめです<br><br>SM7B、SM58、RE20はボーカルの定番です<br>未処理の部屋と近接した歌い方を許容します<br>クリーンなゲインを多く必要とします：プリアンプで55-65 dB",
        question: "ダイナミックマイクについて正しいのは？",
        options: ["+48Vのファンタムが必要", "ファンタム不要で高いSPLに耐える", "大きな声で壊れる"],
        correct: 1,
        solution: "ファンタム不要、非常に高い音圧に耐えます<br>高域のディテールは少なく、出力は低いです<br>大きなクリーンゲインを持つプリアンプが必要です"
      },
      {
        title: "コンデンサーマイク",
        body: "コンデンサーマイクは帯電したダイヤフラムで動き、+48Vが必要です<br>感度が高く、高域のディテールが豊かです<br>部屋を拾います：つまり部屋の課題も拾います<br><br>大口径がスタジオボーカルの標準です<br>音響処理とポップフィルターが必要です<br>悪い部屋ではコンデンサーが不要な成分を強調します",
        question: "コンデンサーマイクに必要なものは？",
        options: ["追加のものは何も不要", "+48Vのファンタムと処理された部屋", "ポップフィルターだけ"],
        correct: 1,
        solution: "+48Vの電源が必須です<br>高い感度は部屋を拾います<br>処理がないと濁った共鳴の多いボーカルになります"
      },
      {
        title: "リボンマイク",
        body: "リボンマイクは磁界の中の薄いアルミリボンで動きます<br>本来の指向性は8の字で、高域は滑らかで絹のようです<br>出力が非常に低く、60-70 dBのゲインを持つプリアンプが必要です<br><br>パッシブリボンは配線不良があるとファンタムで破損する恐れがあります<br>アクティブリボンは+48Vが必要です：マニュアルを確認してください<br>風を嫌います：吹き込まない、風通しの良い場所に置かない",
        question: "古典的なリボンの本来の指向性は？",
        options: ["単一指向性", "8の字（双指向性）", "無指向性"],
        correct: 1,
        solution: "本来の指向性は8の字です<br>滑らかな高域、低い出力、大きなゲインが必要です<br>ファンタムと風はリボンを傷める可能性があります"
      },
      {
        title: "大口径と小口径",
        body: "大口径（LDC、25-34 mm）：密度が高く、色付けがあり、近接感があります<br>自己雑音が少なく、近接効果が明確です<br>小口径（SDC、約12 mm）：トランジェントが速く、高域が正確です<br><br>ボーカルではほぼ常にLDCです<br>SDCはアコースティック楽器、オーバーヘッド、パーカッション向けです<br>サイズは性格を変え、品質の階級を変えるわけではありません",
        question: "スタジオボーカルで通常選ばれるのは？",
        options: ["小口径のSDC", "大口径のLDC", "サイズは影響しない"],
        correct: 1,
        solution: "LDCは密度と近接感を与えます<br>SDCはトランジェントに正確で楽器向けです<br>サイズは性格であり、品質の階級ではありません"
      },
      {
        title: "指向性",
        body: "無指向性（omni）：すべてを拾い、最も自然で、近接効果がありません<br>単一指向性（cardioid）：正面を受け、背面を拒みます<br>スーパーカーディオイドとハイパーカーディオイド：正面は狭くなりますが背面のローブがあります<br>8の字：正面と背面を受け、側面にヌル、近接効果が強いです<br><br>指向性が狭いほど近接効果は強くなります<br>悪い部屋では狭い指向性が味方です",
        question: "近接効果がない指向性は？",
        options: ["単一指向性", "無指向性（omni）", "8の字"],
        correct: 1,
        solution: "無指向性には近接効果がありません<br>指向性が狭いほど近距離での低域の持ち上がりが強くなります<br>8の字が最も強い近接効果を持ちます"
      },
      {
        title: "ボーカルには単一指向性",
        body: "単一指向性はボーカルの実用指向性です<br>0°で最大、180°でヌル：そこにモニターやPCのノイズを置きます<br>軸に向かって正確に歌います：軸外れはEQ以上に高域を色付けします<br><br>指向性のヌルをノイズ源に向けてください<br>ポップフィルターは5-8 cm、シンガーは15-20 cm<br>軸から外れると音色が明確に変わります",
        question: "単一指向性が最も拒む方向は？",
        options: ["正面の0°", "背面の180°", "側面の90°"],
        correct: 1,
        solution: "単一指向性のヌルは背面180°です<br>モニター、PC、窓などのノイズに向けてください<br>軸で歌い、軸外れは高域を色付けします"
      },
      {
        title: "近接効果",
        body: "近接効果は近距離で歌うときの低域の持ち上がりです<br>15 cmから現れ、5 cmでは200 Hz以下が+6-10 dBになります<br>これは道具です：親密なボーカルに温かさと近さを与えます<br><br>低域が不要なら20-25 cm離れるかHPFを入れます<br>80-120 HzのHPFは声の芯を残してブームを除きます<br>距離を一定に保たないと音色が揺れます",
        question: "近距離由来の余分な低域を除く方法は？",
        options: ["EQで低域を上げる", "離れるか80-120 HzのHPFを入れる", "より大きく歌う"],
        correct: 1,
        solution: "20-25 cm離れるかHPFを入れます<br>80-120 Hzはブームを除き芯を残します<br>距離が一定なら音色も安定します"
      },
      {
        title: "真空管とFET",
        body: "真空管マイク：偶数次の倍音、柔らかい飽和、リッチな高域<br>専用の電源と10-15分のウォームアップが必要です<br>FETマイク：クリーン、高速、低ノイズ、電源を入れてすぐ歌えます<br><br>真空管の色付けは常に長所ではありません<br>アグレッシブなポップではFETの方がクリーンなことが多いです<br>ジャズやバラードでは真空管が立体感を与えます",
        question: "真空管マイクの特徴は？",
        options: ["常に正確である", "倍音と色付け、電源とウォームアップが必要", "電源が不要"],
        correct: 1,
        solution: "真空管は倍音と色付けを加えます<br>録音前に電源とウォームアップが必要です<br>FETはクリーンで高速、これも意図的な選択です"
      },
      {
        title: "伝説的なモデル",
        body: "Neumann U87：万能の古典、中域と明瞭度<br>AKG C414：多指向性、どんな声にも対応する柔軟性<br>Sony C800G：空気感と輝き、現代ポップの音<br>Shure SM7B：密度が高く部屋を許容、ゲインが必要<br><br>Neumann TLM103：真空管のないクリーンな現代LDC<br>これらは目安であり必須リストではありません<br>自分の声を具体的なマイクで聴いてください",
        question: "未処理の部屋向けダイナミックとして知られるのは？",
        options: ["Sony C800G", "Shure SM7B", "Neumann U87"],
        correct: 1,
        solution: "SM7Bはダイナミックで部屋を許容します<br>U87とC414はコンデンサーの万能機です<br>C800Gは空気感と輝きのマイクです"
      },
      {
        title: "課題に合わせた選択",
        body: "未処理の部屋 → ダイナミックの単一指向性、近距離<br>処理された部屋 → LDC、距離15-20 cm<br>刺さる声 → リボンか真空管で柔らかい高域<br>暗い声 → 明るいコンデンサーで上に空気感<br><br>予算が限られるなら、まず音響処理、その後にマイクです<br>共鳴する部屋の高価なマイクは、静かな部屋の安価なマイクに負けます<br>部屋はマイクの一部です",
        question: "未処理の部屋で選ぶべきは？",
        options: ["無指向性のコンデンサー", "ダイナミックの単一指向性と近距離", "距離を取ったリボン"],
        correct: 1,
        solution: "未処理の部屋はダイナミックの単一指向性です<br>近距離で部屋の比率が下がります<br>まず処理、その後にマイクのアップグレードです"
      },
      {
        title: "選択のチェックリスト",
        body: `録音前に選択を確認<br>${M07_CHK}部屋を評価：ブーム、反射、ノイズ<br>${M07_CHK}指向性のヌルをノイズに向けた<br>${M07_CHK}電源をマイクのマニュアルで確認<br>${M07_CHK}距離15-20 cm、ポップフィルター設置<br>${M07_CHK}ゲイン設定：ピークは-12 dBFS前後<br><br>テイクを救う5分間です`,
        question: "最初のテイク前に確認するのは？",
        options: ["マイクの価格だけ", "部屋、指向性、電源、距離、ゲイン", "何もない、処理が解決する"],
        correct: 1,
        solution: "部屋 → 指向性 → 電源 → 距離 → ゲイン<br>ピーク-12 dBFS前後で余裕を残します<br>録音の失敗はプラグインでは直せません"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：共鳴する部屋で無指向性 — すべて拾います<br>間違い#2：配線不良経由でパッシブリボンにファンタム<br>間違い#3：軸外れで歌う — 高域が曇ります<br><br>間違い#4：HPFなしでマイクから5 cm — ブーム<br>間違い#5：声ではなく価格で選ぶ<br>間違い#6：部屋の処理よりマイクのアップグレード",
        question: "マイク選択で最も多い間違いは？",
        options: ["安すぎるマイク", "声と部屋を考えず価格で選ぶ", "ケーブルが長すぎる"],
        correct: 1,
        solution: "価格ではなく声と部屋に合わせます<br>共鳴する部屋での無指向性と軸外れの歌唱は典型的な失敗です<br>部屋の処理はマイクのアップグレードより重要です"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ
// ============================================

function getModule07Meta(lang) {
  return MODULE07_DATA[lang] || MODULE07_DATA.ru;
}

function getModule07Cards(lang) {
  const data = MODULE07_DATA[lang] || MODULE07_DATA.ru;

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
      visual: M07_VISUALS[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}
