// ============================================
// МОДУЛЬ 03: РЕФЕРЕНС-ТРЕКИ
// Файл: modules/module03/data.js
// ============================================

const MODULE03_DATA = {
  ru: {
    moduleName: "Модуль 03",
    moduleTitle: "Референс-треки",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Что такое референс",
        body: "Референс — это коммерчески успешный трек, на который ты ориентируешься при сведении<br>Он задаёт стандарт качества: баланс частот, ширину, динамику, плотность вокала<br>Без референса ты сверяешься со своими ошибками и привычками<br><br>Референс не для копирования — он компас, а не карта<br>Ты не делаешь свой трек таким же, ты понимаешь куда двигаться<br>Профессионалы используют референсы на каждом проекте",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "Зачем нужен референс при сведении?",
        options: ["Чтобы скопировать чужой трек", "Как компас для принятия решений", "Это требование лейбла"],
        correct: 1,
        solution: "Референс помогает калибровать слух и видеть цель<br>Он не диктует точные настройки — он показывает направление<br>Используй референс на всех этапах сведения"
      },
      {
        title: "Как выбрать референс",
        body: "Правильный референс должен совпадать по жанру, настроению и эпохе<br>Не бери хит 80-х для современного попа — стандарты изменились<br>Ищи трек, выпущенный за последние 2-3 года в твоём жанре<br><br>Качество записи тоже важно: ищи хорошо сведённые треки<br>Избегай лоу-фай записей и живых концертных версий<br>Лучше иметь 2-3 сильных референса, чем 10 случайных",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Жанр</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Настроение</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Год</div></div></div>`,
        question: "Какой трек лучше выбрать как референс?",
        options: ["Любимый хит детства", "Свежий трек того же жанра", "Концертная запись"],
        correct: 1,
        solution: "Выбирай трек того же жанра и настроения<br>Предпочтительно последние 2-3 года<br>Проверь качество сведения — он должен звучать профессионально"
      },
      {
        title: "Где искать референсы",
        body: "Стриминговые сервисы — основной источник: Spotify, Apple Music, Tidal<br>Tidal и Apple Music предлагают lossless качество<br>Spotify Ogg Vorbis 320 kbps тоже приемлем для референса<br><br>Избегай YouTube и MP3 128 kbps — они режут высокие частоты<br>Специализированные сервисы: Reference Audio Analyzer, Sounds<br>Создай плейлист референсов и пополняй его постоянно",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">320</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">Lossless</div><div class="plat-bar" style="height:90px;background:#FA243C;"></div><div class="plat-name">Apple</div></div><div class="plat-item"><div class="plat-val">Hi-Res</div><div class="plat-bar" style="height:100px;background:#007AFF;"></div><div class="plat-name">Tidal</div></div></div>`,
        question: "Какой источник референса лучше?",
        options: ["YouTube MP3", "Apple Music Lossless", "SoundCloud"],
        correct: 1,
        solution: "Используй lossless или хотя бы 320 kbps источники<br>Tidal Hi-Res и Apple Music Lossless — лучший выбор<br>Избегай YouTube и сжатых форматов"
      },
      {
        title: "Level Matching",
        body: "Перед сравнением выровняй громкость референса и своего микса<br>Разница в 3 dB полностью меняет восприятие баланса<br>Человеческий мозг считает более громкое — более качественным<br><br>Используй LUFS-метр для точного выравнивания<br>Целься в разницу не более 0.5 LUFS<br>Без level matching все сравнения бессмысленны",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Mix<br>-14 LUFS</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Ref<br>-14 LUFS</div></div></div>`,
        question: "Зачем выравнивать громкость перед сравнением?",
        options: ["Чтобы было красиво", "Более громкое кажется лучше", "Это не нужно"],
        correct: 1,
        solution: "Выровняй по LUFS с точностью до 0.5 LU<br>Используй плагины: Metric AB, ADPTR AUDIO<br>Без этого сравнение субъективно и ошибочно"
      },
      {
        title: "LUFS-анализ референса",
        body: "Замерь integrated LUFS референса — это его средняя громкость<br>Поп-музыка обычно -9...-11 LUFS, баллады -14...-16 LUFS<br>Сравни с своим миксом и пойми差距 в плотности<br><br>Также смотри short-term LUFS на громких участках<br>True Peak не должен превышать -1 dBTP<br>Эти цифры — твоя цель на этапе мастеринга",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:75%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-9 LUFS</span><span class="mid">-14 LUFS</span><span>-24 LUFS</span></div></div>`,
        question: "Какой типичный LUFS у поп-музыки?",
        options: ["-24 LUFS", "-9...-11 LUFS", "0 LUFS"],
        correct: 1,
        solution: "Поп: -9...-11 LUFS, рок: -11...-13 LUFS<br>Баллады и джаз: -14...-16 LUFS<br>True Peak всегда ниже -1 dBTP"
      },
      {
        title: "Спектральный анализ",
        body: "Сравни АЧХ своего микса и референса через спектроанализатор<br>Ищи дисбаланс: слишком много баса, мало воздуха, резкая середина<br>SPAN (бесплатный) или встроенный анализатор DAW — твой инструмент<br><br>Не пытайся точно скопировать кривую — комнаты разные<br>Ищи общие тренды: подъём баса, спад на 3-5 кГц, воздух на 12+ кГц<br>Визуальная информация дополняет слух, но не заменяет его",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">REF</div><div class="spectrum-label mix">MIX</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "Что искать при спектральном сравнении?",
        options: ["Точное совпадение кривых", "Общие тренды и дисбалансы", "Только высокие частоты"],
        correct: 1,
        solution: "Ищи общие тренды, не точное совпадение<br>Обращай внимание на ямы и пики относительно референса<br>Используй SPAN или аналогичный анализатор"
      },
      {
        title: "Стерео-анализ",
        body: "Проверь ширину стерео-образа референса через корелометр<br>Значение +1 = полное совпадение каналов (моно), -1 = противофаза<br>Хороший микс обычно в диапазоне +0.3...+0.7<br><br>Сравни панораму инструментов: где бас, где вокал, где эффекты<br>Обрати внимание на ширину высоких частот и моно-бас<br>Слишком широкий микс теряет плотность в центре",
        visual: `<div class="correlometer"><div class="correlometer-needle"></div><div class="correlometer-center"></div><div class="correlometer-label">+0.5</div><div class="correlometer-scale left">-1</div><div class="correlometer-scale right">+1</div><div class="correlometer-scale top">0</div></div>`,
        question: "Какое значение корелометра у хорошего микса?",
        options: ["-1 (полная противофаза)", "+0.3...+0.7", "+2 (максимум)"],
        correct: 1,
        solution: "Целься в +0.3...+0.7 для поп-музыки<br>Проверь моно-совместимость (не должно быть пропаданий)<br>Бас обычно моно, высокие — шире"
      },
      {
        title: "Динамический анализ",
        body: "Измерь Dynamic Range (DR) референса через DR Meter<br>Современный поп имеет DR 6-8, рок DR 8-10, джаз DR 12+<br>Слишком низкий DR = «кирпич», слишком высокий = тихо для стриминга<br><br>Сравни с своим миксом и пойми, не пережал ли ты<br>Параллельная компрессия добавляет плотность без убийства динамики<br>DR — это баланс между громкостью и живостью",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">DR 7</div><div class="plat-bar" style="height:50px;background:#FFD700;"></div><div class="plat-name">Поп</div></div><div class="plat-item"><div class="plat-val">DR 9</div><div class="plat-bar" style="height:70px;background:#FFD700;"></div><div class="plat-name">Рок</div></div><div class="plat-item"><div class="plat-val">DR 13</div><div class="plat-bar" style="height:95px;background:#FFD700;"></div><div class="plat-name">Джаз</div></div></div>`,
        question: "Какой типичный DR у поп-музыки?",
        options: ["DR 15+", "DR 6-8", "DR 3"],
        correct: 1,
        solution: "Поп: DR 6-8, рок: DR 8-10, джаз/классика: DR 12+<br>Измеряй через DR Meter или Youlean<br>Не гонись за минимальным DR — потеряешь живость"
      },
      {
        title: "A/B тестирование",
        body: "Переключайся между своим миксом и референсом каждые 15-20 минут<br>Делай это на одинаковой громкости (level matching)<br>Слушай конкретные элементы: вокал, бас, ширину, воздух<br><br>Записывай наблюдения: «вокал тусклее», «бас менее плотный»<br>Эти заметки — твой план действий на следующую сессию<br>Без систематического A/B ты не заметишь мелких проблем",
        visual: `<div class="ab-switch"><div class="ab-btn a">A</div><div class="ab-arrow">⇄</div><div class="ab-btn b">B</div></div>`,
        question: "Как часто делать A/B с референсом?",
        options: ["Раз в конце сведения", "Каждые 15-20 минут", "Только на мастеринге"],
        correct: 1,
        solution: "Переключайся каждые 15-20 минут<br>Всегда на одинаковой громкости<br>Записывай конкретные наблюдения"
      },
      {
        title: "Metric AB и плагины",
        body: "Metric AB (ADPTR AUDIO) — стандарт индустрии для сравнения<br>Он автоматически делает level matching и показывает разницу в спектре<br>Также есть бесплатные альтернативы: Reference, Magic AB<br><br>Загрузи референс прямо в плагин и переключайся одним кликом<br>Смотри на дельту АЧХ — она покажет где твой микс отличается<br>Это экономит часы по сравнению с ручным сравнением",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Metric<br>AB</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Delta<br>Spectrum</div></div></div>`,
        question: "Какой плагин стандарт для A/B?",
        options: ["FabFilter Pro-Q", "Metric AB", "Waves CLA"],
        correct: 1,
        solution: "Metric AB — профессиональный стандарт<br>Бесплатные альтернативы: Reference, Magic AB<br>Главное — автоматический level matching"
      },
      {
        title: "Чек-лист работы с референсом",
        body: `Перед началом сведения пройдись по чек-листу<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Выбран 2-3 референса того же жанра<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Level matching выполнен<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>LUFS и DR измерены<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Спектр и стерео проанализированы<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Заметки записаны<br><br>Это занимает 20 минут, экономит часы`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Выбор</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>LUFS</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Анализ</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Ноты</div></div></div>`,
        question: "Что нужно сделать перед началом сведения?",
        options: ["Сразу крутить EQ", "Пройтись по чек-листу референса", "Позвать инженера"],
        correct: 1,
        solution: "Выбери 2-3 референса, сделай level matching<br>Измерь LUFS, DR, спектр, стерео<br>Запиши заметки — это план работы"
      },
      {
        title: "Частые ошибки",
        body: "Ошибка №1: сравнение на разной громкости — мозг врёт<br>Ошибка №2: один референс на весь проект — жанры разные<br>Ошибка №3: слепое копирование кривой EQ — комнаты разные<br><br>Ошибка №4: референс из другого десятилетия — стандарты изменились<br>Ошибка №5: игнорирование референса на финальном этапе<br>Ошибка №6: слишком частое переключение — устаёшь и путаешься",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Разная<br>громкость</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Один<br>референс</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Слепое<br>копирование</div></div></div>`,
        question: "Какая самая частая ошибка при работе с референсом?",
        options: ["Слишком частое сравнение", "Сравнение на разной громкости", "Использование lossless"],
        correct: 1,
        solution: "Всегда делай level matching перед сравнением<br>Используй 2-3 референса, не один<br>Не копируй слепо — анализируй тренды"
      },
      {
        title: "Когда отходить от референса",
        body: "Референс — ориентир, но не догма<br>Если твоя песня требует другого баланса — иди за художественной идеей<br>Иногда тихий вокал или узкий микс — это осознанный выбор<br><br>Отходи от референса когда: это концептуальное решение, жанровый гибрид, эксперимент<br>Но сначала доведи до уровня референса, потом ломай правила<br>Нельзя нарушать правила, которые ты не знаешь",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Стандарт</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Идея</div></div></div>`,
        question: "Когда можно отойти от референса?",
        options: ["Всегда", "Когда это осознанный художественный выбор", "Никогда"],
        correct: 1,
        solution: "Сначала доведи до уровня референса<br>Потом ломай правила осознанно<br>Нельзя нарушать правила, которые не знаешь"
      }
    ]
  },
  en: {
    moduleName: "Module 03",
    moduleTitle: "Reference Tracks",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "What is a Reference",
        body: "A reference is a commercially successful track you use as a guide while mixing<br>It sets the quality standard: frequency balance, width, dynamics, vocal density<br>Without a reference, you compare yourself to your own mistakes and habits<br><br>A reference is not for copying — it's a compass, not a map<br>You don't make your track the same, you understand where to go<br>Professionals use references on every project",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "Why do you need a reference when mixing?",
        options: ["To copy someone else's track", "As a compass for decision making", "It's a label requirement"],
        correct: 1,
        solution: "A reference helps calibrate your hearing and see the goal<br>It doesn't dictate exact settings — it shows direction<br>Use references at all stages of mixing"
      },
      {
        title: "How to Choose a Reference",
        body: "A proper reference should match in genre, mood, and era<br>Don't pick an 80s hit for modern pop — standards have changed<br>Look for a track released in the last 2-3 years in your genre<br><br>Recording quality matters too: look for well-mixed tracks<br>Avoid lo-fi recordings and live concert versions<br>Better to have 2-3 strong references than 10 random ones",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Genre</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Mood</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Year</div></div></div>`,
        question: "Which track is better to choose as a reference?",
        options: ["Favorite childhood hit", "Fresh track of the same genre", "Live concert recording"],
        correct: 1,
        solution: "Choose a track of the same genre and mood<br>Preferably from the last 2-3 years<br>Check the mix quality — it should sound professional"
      },
      {
        title: "Where to Find References",
        body: "Streaming services are the main source: Spotify, Apple Music, Tidal<br>Tidal and Apple Music offer lossless quality<br>Spotify Ogg Vorbis 320 kbps is also acceptable for references<br><br>Avoid YouTube and MP3 128 kbps — they cut high frequencies<br>Specialized services: Reference Audio Analyzer, Sounds<br>Create a reference playlist and keep adding to it",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">320</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">Lossless</div><div class="plat-bar" style="height:90px;background:#FA243C;"></div><div class="plat-name">Apple</div></div><div class="plat-item"><div class="plat-val">Hi-Res</div><div class="plat-bar" style="height:100px;background:#007AFF;"></div><div class="plat-name">Tidal</div></div></div>`,
        question: "Which reference source is better?",
        options: ["YouTube MP3", "Apple Music Lossless", "SoundCloud"],
        correct: 1,
        solution: "Use lossless or at least 320 kbps sources<br>Tidal Hi-Res and Apple Music Lossless are the best choice<br>Avoid YouTube and compressed formats"
      },
      {
        title: "Level Matching",
        body: "Before comparing, match the loudness of the reference and your mix<br>A 3 dB difference completely changes the perception of balance<br>The human brain considers louder = better quality<br><br>Use a LUFS meter for precise matching<br>Aim for no more than 0.5 LUFS difference<br>Without level matching, all comparisons are meaningless",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Mix<br>-14 LUFS</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Ref<br>-14 LUFS</div></div></div>`,
        question: "Why match loudness before comparing?",
        options: ["To make it look nice", "Louder seems better", "It's not needed"],
        correct: 1,
        solution: "Match by LUFS with 0.5 LU precision<br>Use plugins: Metric AB, ADPTR AUDIO<br>Without this, comparison is subjective and wrong"
      },
      {
        title: "LUFS Analysis of the Reference",
        body: "Measure the integrated LUFS of the reference — this is its average loudness<br>Pop music is usually -9...-11 LUFS, ballads -14...-16 LUFS<br>Compare with your mix and understand the density gap<br><br>Also check short-term LUFS on loud sections<br>True Peak should not exceed -1 dBTP<br>These numbers are your target at the mastering stage",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:75%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-9 LUFS</span><span class="mid">-14 LUFS</span><span>-24 LUFS</span></div></div>`,
        question: "What is the typical LUFS for pop music?",
        options: ["-24 LUFS", "-9...-11 LUFS", "0 LUFS"],
        correct: 1,
        solution: "Pop: -9...-11 LUFS, rock: -11...-13 LUFS<br>Ballads and jazz: -14...-16 LUFS<br>True Peak always below -1 dBTP"
      },
      {
        title: "Spectral Analysis",
        body: "Compare the frequency response of your mix and the reference with a spectrum analyzer<br>Look for imbalances: too much bass, lack of air, harsh mids<br>SPAN (free) or your DAW's built-in analyzer is your tool<br><br>Don't try to exactly copy the curve — rooms are different<br>Look for general trends: bass boost, dip at 3-5 kHz, air at 12+ kHz<br>Visual information complements hearing, but doesn't replace it",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">REF</div><div class="spectrum-label mix">MIX</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "What to look for in spectral comparison?",
        options: ["Exact curve match", "General trends and imbalances", "Only high frequencies"],
        correct: 1,
        solution: "Look for general trends, not exact match<br>Pay attention to dips and peaks relative to the reference<br>Use SPAN or similar analyzer"
      },
      {
        title: "Stereo Analysis",
        body: "Check the stereo width of the reference with a correlation meter<br>+1 = full channel match (mono), -1 = anti-phase<br>A good mix is usually in the range +0.3...+0.7<br><br>Compare instrument panning: where is bass, where is vocal, where are effects<br>Pay attention to high frequency width and mono bass<br>A too-wide mix loses density in the center",
        visual: `<div class="correlometer"><div class="correlometer-needle"></div><div class="correlometer-center"></div><div class="correlometer-label">+0.5</div><div class="correlometer-scale left">-1</div><div class="correlometer-scale right">+1</div><div class="correlometer-scale top">0</div></div>`,
        question: "What correlation meter value does a good mix have?",
        options: ["-1 (full anti-phase)", "+0.3...+0.7", "+2 (maximum)"],
        correct: 1,
        solution: "Aim for +0.3...+0.7 for pop music<br>Check mono compatibility (no dropouts)<br>Bass is usually mono, highs are wider"
      },
      {
        title: "Dynamic Analysis",
        body: "Measure the Dynamic Range (DR) of the reference with a DR Meter<br>Modern pop has DR 6-8, rock DR 8-10, jazz DR 12+<br>Too low DR = \"brick\", too high = quiet for streaming<br><br>Compare with your mix and understand if you over-compressed<br>Parallel compression adds density without killing dynamics<br>DR is the balance between loudness and liveliness",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">DR 7</div><div class="plat-bar" style="height:50px;background:#FFD700;"></div><div class="plat-name">Pop</div></div><div class="plat-item"><div class="plat-val">DR 9</div><div class="plat-bar" style="height:70px;background:#FFD700;"></div><div class="plat-name">Rock</div></div><div class="plat-item"><div class="plat-val">DR 13</div><div class="plat-bar" style="height:95px;background:#FFD700;"></div><div class="plat-name">Jazz</div></div></div>`,
        question: "What is the typical DR for pop music?",
        options: ["DR 15+", "DR 6-8", "DR 3"],
        correct: 1,
        solution: "Pop: DR 6-8, rock: DR 8-10, jazz/classical: DR 12+<br>Measure with DR Meter or Youlean<br>Don't chase minimum DR — you'll lose liveliness"
      },
      {
        title: "A/B Testing",
        body: "Switch between your mix and the reference every 15-20 minutes<br>Do this at the same loudness (level matching)<br>Listen to specific elements: vocal, bass, width, air<br><br>Write down observations: \"vocal is duller\", \"bass is less dense\"<br>These notes are your action plan for the next session<br>Without systematic A/B you won't notice small problems",
        visual: `<div class="ab-switch"><div class="ab-btn a">A</div><div class="ab-arrow">⇄</div><div class="ab-btn b">B</div></div>`,
        question: "How often to A/B with a reference?",
        options: ["Once at the end of mixing", "Every 15-20 minutes", "Only during mastering"],
        correct: 1,
        solution: "Switch every 15-20 minutes<br>Always at the same loudness<br>Write down specific observations"
      },
      {
        title: "Metric AB and Plugins",
        body: "Metric AB (ADPTR AUDIO) is the industry standard for comparison<br>It automatically does level matching and shows spectrum difference<br>Free alternatives also exist: Reference, Magic AB<br><br>Load the reference directly into the plugin and switch with one click<br>Look at the frequency delta — it shows where your mix differs<br>This saves hours compared to manual comparison",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Metric<br>AB</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Delta<br>Spectrum</div></div></div>`,
        question: "Which plugin is the A/B standard?",
        options: ["FabFilter Pro-Q", "Metric AB", "Waves CLA"],
        correct: 1,
        solution: "Metric AB is the professional standard<br>Free alternatives: Reference, Magic AB<br>The main thing is automatic level matching"
      },
      {
        title: "Reference Workflow Checklist",
        body: `Before mixing, go through the checklist<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>2-3 references of the same genre selected<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Level matching done<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>LUFS and DR measured<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Spectrum and stereo analyzed<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Notes written down<br><br>This takes 20 minutes, saves hours`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Select</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>LUFS</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Analyze</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Notes</div></div></div>`,
        question: "What to do before starting to mix?",
        options: ["Start tweaking EQ right away", "Go through the reference checklist", "Call the engineer"],
        correct: 1,
        solution: "Pick 2-3 references, do level matching<br>Measure LUFS, DR, spectrum, stereo<br>Write notes — this is your work plan"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: comparing at different loudness — the brain lies<br>Mistake #2: one reference for the whole project — genres differ<br>Mistake #3: blindly copying the EQ curve — rooms are different<br><br>Mistake #4: reference from another decade — standards changed<br>Mistake #5: ignoring the reference at the final stage<br>Mistake #6: switching too often — you get tired and confused",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Different<br>loudness</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">One<br>reference</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Blind<br>copying</div></div></div>`,
        question: "What is the most common mistake when working with references?",
        options: ["Comparing too often", "Comparing at different loudness", "Using lossless"],
        correct: 1,
        solution: "Always do level matching before comparing<br>Use 2-3 references, not one<br>Don't copy blindly — analyze trends"
      },
      {
        title: "When to Deviate from the Reference",
        body: "A reference is a guide, not a dogma<br>If your song requires a different balance — follow the artistic idea<br>Sometimes a quiet vocal or narrow mix is a conscious choice<br><br>Deviate from the reference when: it's a conceptual decision, genre hybrid, experiment<br>But first bring it to the reference level, then break the rules<br>You can't break rules you don't know",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Standard</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Idea</div></div></div>`,
        question: "When can you deviate from the reference?",
        options: ["Always", "When it's a conscious artistic choice", "Never"],
        correct: 1,
        solution: "First bring it to the reference level<br>Then break the rules consciously<br>You can't break rules you don't know"
      }
    ]
  },
  es: {
    moduleName: "Módulo 03",
    moduleTitle: "Pistas de referencia",
    completeTitle: "Módulo completado",
    completeText: "¡Buen trabajo! Vuelve al mapa del curso.",
    backText: "Volver al mapa del curso",
    nextBtn: "Siguiente",
    solutionLabel: "Solución",
    cards: [
      {
        title: "¿Qué es una referencia?",
        body: "Una referencia es un tema comercialmente exitoso que usas como guía al mezclar<br>Establece el estándar de calidad: balance de frecuencias, amplitud, dinámica, densidad vocal<br>Sin referencia, te comparas con tus propios errores y hábitos<br><br>La referencia no es para copiar — es una brújula, no un mapa<br>No haces tu tema igual, entiendes hacia dónde ir<br>Los profesionales usan referencias en cada proyecto",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "¿Para qué necesitas una referencia al mezclar?",
        options: ["Para copiar el tema de otro", "Como brújula para tomar decisiones", "Es un requisito del sello"],
        correct: 1,
        solution: "La referencia ayuda a calibrar el oído y ver el objetivo<br>No dicta ajustes exactos — muestra la dirección<br>Usa referencias en todas las etapas de la mezcla"
      },
      {
        title: "Cómo elegir una referencia",
        body: "Una referencia adecuada debe coincidir en género, estado de ánimo y época<br>No elijas un éxito de los 80 para pop moderno — los estándares cambiaron<br>Busca un tema lanzado en los últimos 2-3 años en tu género<br><br>La calidad de grabación también importa: busca temas bien mezclados<br>Evita grabaciones lo-fi y versiones de conciertos en vivo<br>Mejor tener 2-3 referencias fuertes que 10 aleatorias",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Género</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Ánimo</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Año</div></div></div>`,
        question: "¿Qué tema es mejor elegir como referencia?",
        options: ["Éxito favorito de la infancia", "Tema reciente del mismo género", "Grabación de concierto"],
        correct: 1,
        solution: "Elige un tema del mismo género y estado de ánimo<br>Preferiblemente de los últimos 2-3 años<br>Verifica la calidad de la mezcla — debe sonar profesional"
      },
      {
        title: "Dónde buscar referencias",
        body: "Los servicios de streaming son la fuente principal: Spotify, Apple Music, Tidal<br>Tidal y Apple Music ofrecen calidad lossless<br>Spotify Ogg Vorbis 320 kbps también es aceptable para referencias<br><br>Evita YouTube y MP3 128 kbps — cortan las altas frecuencias<br>Servicios especializados: Reference Audio Analyzer, Sounds<br>Crea una lista de reproducción de referencias y añádele constantemente",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">320</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">Lossless</div><div class="plat-bar" style="height:90px;background:#FA243C;"></div><div class="plat-name">Apple</div></div><div class="plat-item"><div class="plat-val">Hi-Res</div><div class="plat-bar" style="height:100px;background:#007AFF;"></div><div class="plat-name">Tidal</div></div></div>`,
        question: "¿Qué fuente de referencia es mejor?",
        options: ["YouTube MP3", "Apple Music Lossless", "SoundCloud"],
        correct: 1,
        solution: "Usa fuentes lossless o al menos 320 kbps<br>Tidal Hi-Res y Apple Music Lossless son la mejor opción<br>Evita YouTube y formatos comprimidos"
      },
      {
        title: "Level Matching",
        body: "Antes de comparar, iguala el volumen de la referencia y tu mezcla<br>Una diferencia de 3 dB cambia completamente la percepción del balance<br>El cerebro humano considera más fuerte = mejor calidad<br><br>Usa un medidor LUFS para igualación precisa<br>Apunta a no más de 0.5 LUFS de diferencia<br>Sin level matching, todas las comparaciones son inútiles",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Mix<br>-14 LUFS</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Ref<br>-14 LUFS</div></div></div>`,
        question: "¿Por qué igualar el volumen antes de comparar?",
        options: ["Para que se vea bien", "Lo más fuerte parece mejor", "No es necesario"],
        correct: 1,
        solution: "Iguala por LUFS con precisión de 0.5 LU<br>Usa plugins: Metric AB, ADPTR AUDIO<br>Sin esto, la comparación es subjetiva y errónea"
      },
      {
        title: "Análisis LUFS de la referencia",
        body: "Mide el LUFS integrado de la referencia — este es su volumen promedio<br>El pop suele ser -9...-11 LUFS, las baladas -14...-16 LUFS<br>Compara con tu mezcla y entiende la diferencia de densidad<br><br>También revisa el LUFS a corto plazo en secciones fuertes<br>El True Peak no debe superar -1 dBTP<br>Estos números son tu objetivo en la etapa de masterización",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:75%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-9 LUFS</span><span class="mid">-14 LUFS</span><span>-24 LUFS</span></div></div>`,
        question: "¿Cuál es el LUFS típico del pop?",
        options: ["-24 LUFS", "-9...-11 LUFS", "0 LUFS"],
        correct: 1,
        solution: "Pop: -9...-11 LUFS, rock: -11...-13 LUFS<br>Baladas y jazz: -14...-16 LUFS<br>True Peak siempre por debajo de -1 dBTP"
      },
      {
        title: "Análisis espectral",
        body: "Compara la respuesta en frecuencia de tu mezcla y la referencia con un analizador de espectro<br>Busca desequilibrios: demasiado bajo, falta de aire, medios ásperos<br>SPAN (gratuito) o el analizador integrado de tu DAW es tu herramienta<br><br>No intentes copiar exactamente la curva — las salas son diferentes<br>Busca tendencias generales: refuerzo de graves, caída en 3-5 kHz, aire en 12+ kHz<br>La información visual complementa el oído, pero no lo reemplaza",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">REF</div><div class="spectrum-label mix">MIX</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "¿Qué buscar en la comparación espectral?",
        options: ["Coincidencia exacta de curvas", "Tendencias generales y desequilibrios", "Solo altas frecuencias"],
        correct: 1,
        solution: "Busca tendencias generales, no coincidencia exacta<br>Presta atención a valles y picos relativos a la referencia<br>Usa SPAN o un analizador similar"
      },
      {
        title: "Análisis estéreo",
        body: "Verifica la amplitud estéreo de la referencia con un correlómetro<br>+1 = coincidencia total de canales (mono), -1 = antifase<br>Una buena mezcla suele estar en el rango +0.3...+0.7<br><br>Compara la panorámica de instrumentos: dónde está el bajo, la voz, los efectos<br>Presta atención a la amplitud de altas frecuencias y bajo mono<br>Una mezcla demasiado amplia pierde densidad en el centro",
        visual: `<div class="correlometer"><div class="correlometer-needle"></div><div class="correlometer-center"></div><div class="correlometer-label">+0.5</div><div class="correlometer-scale left">-1</div><div class="correlometer-scale right">+1</div><div class="correlometer-scale top">0</div></div>`,
        question: "¿Qué valor de correlómetro tiene una buena mezcla?",
        options: ["-1 (antifase total)", "+0.3...+0.7", "+2 (máximo)"],
        correct: 1,
        solution: "Apunta a +0.3...+0.7 para pop<br>Verifica compatibilidad mono (sin caídas)<br>El bajo suele ser mono, los agudos más amplios"
      },
      {
        title: "Análisis dinámico",
        body: "Mide el Rango Dinámico (DR) de la referencia con un DR Meter<br>El pop moderno tiene DR 6-8, rock DR 8-10, jazz DR 12+<br>DR demasiado bajo = \"ladrillo\", demasiado alto = bajo para streaming<br><br>Compara con tu mezcla y entiende si comprimiste demasiado<br>La compresión paralela añade densidad sin matar la dinámica<br>DR es el balance entre volumen y vitalidad",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">DR 7</div><div class="plat-bar" style="height:50px;background:#FFD700;"></div><div class="plat-name">Pop</div></div><div class="plat-item"><div class="plat-val">DR 9</div><div class="plat-bar" style="height:70px;background:#FFD700;"></div><div class="plat-name">Rock</div></div><div class="plat-item"><div class="plat-val">DR 13</div><div class="plat-bar" style="height:95px;background:#FFD700;"></div><div class="plat-name">Jazz</div></div></div>`,
        question: "¿Cuál es el DR típico del pop?",
        options: ["DR 15+", "DR 6-8", "DR 3"],
        correct: 1,
        solution: "Pop: DR 6-8, rock: DR 8-10, jazz/clásica: DR 12+<br>Mide con DR Meter o Youlean<br>No persigas el DR mínimo — perderás vitalidad"
      },
      {
        title: "Pruebas A/B",
        body: "Alterna entre tu mezcla y la referencia cada 15-20 minutos<br>Hazlo al mismo volumen (level matching)<br>Escucha elementos específicos: voz, bajo, amplitud, aire<br><br>Escribe observaciones: \"voz más apagada\", \"bajo menos denso\"<br>Estas notas son tu plan de acción para la próxima sesión<br>Sin A/B sistemático no notarás problemas pequeños",
        visual: `<div class="ab-switch"><div class="ab-btn a">A</div><div class="ab-arrow">⇄</div><div class="ab-btn b">B</div></div>`,
        question: "¿Con qué frecuencia hacer A/B con la referencia?",
        options: ["Una vez al final de la mezcla", "Cada 15-20 minutos", "Solo durante el mastering"],
        correct: 1,
        solution: "Alterna cada 15-20 minutos<br>Siempre al mismo volumen<br>Escribe observaciones específicas"
      },
      {
        title: "Metric AB y plugins",
        body: "Metric AB (ADPTR AUDIO) es el estándar de la industria para comparación<br>Hace level matching automáticamente y muestra la diferencia en el espectro<br>También hay alternativas gratuitas: Reference, Magic AB<br><br>Carga la referencia directamente en el plugin y alterna con un clic<br>Mira el delta de frecuencia — muestra dónde difiere tu mezcla<br>Esto ahorra horas comparado con la comparación manual",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Metric<br>AB</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Delta<br>Spectrum</div></div></div>`,
        question: "¿Qué plugin es el estándar A/B?",
        options: ["FabFilter Pro-Q", "Metric AB", "Waves CLA"],
        correct: 1,
        solution: "Metric AB es el estándar profesional<br>Alternativas gratuitas: Reference, Magic AB<br>Lo principal es el level matching automático"
      },
      {
        title: "Lista de verificación de referencias",
        body: `Antes de mezclar, pasa por la lista de verificación<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>2-3 referencias del mismo género seleccionadas<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Level matching hecho<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>LUFS y DR medidos<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Espectro y estéreo analizados<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Notas escritas<br><br>Esto toma 20 minutos, ahorra horas`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Selección</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>LUFS</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Análisis</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>Notas</div></div></div>`,
        question: "¿Qué hacer antes de empezar a mezclar?",
        options: ["Empezar a tocar el EQ", "Pasar por la lista de referencias", "Llamar al ingeniero"],
        correct: 1,
        solution: "Elige 2-3 referencias, haz level matching<br>Mide LUFS, DR, espectro, estéreo<br>Escribe notas — este es tu plan de trabajo"
      },
      {
        title: "Errores comunes",
        body: "Error #1: comparar a diferente volumen — el cerebro miente<br>Error #2: una referencia para todo el proyecto — los géneros difieren<br>Error #3: copiar ciegamente la curva EQ — las salas son diferentes<br><br>Error #4: referencia de otra década — los estándares cambiaron<br>Error #5: ignorar la referencia en la etapa final<br>Error #6: cambiar demasiado seguido — te cansas y te confundes",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Diferente<br>volumen</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Una<br>referencia</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Copia<br>ciega</div></div></div>`,
        question: "¿Cuál es el error más común al trabajar con referencias?",
        options: ["Comparar demasiado seguido", "Comparar a diferente volumen", "Usar lossless"],
        correct: 1,
        solution: "Siempre haz level matching antes de comparar<br>Usa 2-3 referencias, no una<br>No copies ciegamente — analiza tendencias"
      },
      {
        title: "Cuándo desviarse de la referencia",
        body: "La referencia es una guía, no un dogma<br>Si tu canción requiere un balance diferente — sigue la idea artística<br>A veces una voz baja o mezcla estrecha es una elección consciente<br><br>Desvíate de la referencia cuando: es decisión conceptual, híbrido de género, experimento<br>Pero primero llévala al nivel de referencia, luego rompe las reglas<br>No puedes romper reglas que no conoces",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Estándar</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Idea</div></div></div>`,
        question: "¿Cuándo puedes desviarte de la referencia?",
        options: ["Siempre", "Cuando es una elección artística consciente", "Nunca"],
        correct: 1,
        solution: "Primero llévala al nivel de referencia<br>Luego rompe las reglas conscientemente<br>No puedes romper reglas que no conoces"
      }
    ]
  },
  ja: {
    moduleName: "モジュール 03",
    moduleTitle: "リファレンストラック",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "リファレンスとは",
        body: "リファレンスは、ミキシング中に指針として使用する商業的に成功したトラックです<br>品質基準を設定します：周波数バランス、ワイドネス、ダイナミクス、ボーカルの密度<br>リファレンスなしでは、自分の間違いや習慣と比較することになります<br><br>リファレンスはコピーするためではなく — 羅針盤であって地図ではありません<br>自分のトラックを同じにするのではなく、どこへ進むべきかを理解します<br>プロはすべてのプロジェクトでリファレンスを使用します",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "ミキシングにリファレンスが必要なのはなぜですか？",
        options: ["他人のトラックをコピーするため", "意思決定の羅針盤として", "レーベルの要件"],
        correct: 1,
        solution: "リファレンスは聴覚を校正し、目標を見るのに役立ちます<br>正確な設定を指示するのではなく — 方向を示します<br>ミキシングのすべての段階でリファレンスを使用してください"
      },
      {
        title: "リファレンスの選び方",
        body: "適切なリファレンスはジャンル、ムード、時代が一致する必要があります<br>現代ポップに80年代のヒットを選ばないでください — 基準は変わりました<br>あなたのジャンルの過去2-3年にリリースされたトラックを探してください<br><br>録音品質も重要です：よくミックスされたトラックを探してください<br>ローファイ録音やライブコンサートバージョンは避けてください<br>ランダムな10個よりも強力なリファレンス2-3個の方が良いです",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">ジャンル</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">ムード</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">年</div></div></div>`,
        question: "リファレンスとしてどのトラックを選ぶべきですか？",
        options: ["子供の頃のお気に入りのヒット", "同じジャンルの新しいトラック", "ライブコンサート録音"],
        correct: 1,
        solution: "同じジャンルとムードのトラックを選んでください<br>できれば過去2-3年のもの<br>ミックス品質を確認 — プロフェッショナルに聞こえるべきです"
      },
      {
        title: "リファレンスの探し方",
        body: "ストリーミングサービスが主要なソースです：Spotify、Apple Music、Tidal<br>TidalとApple Musicはlossless品質を提供します<br>Spotify Ogg Vorbis 320 kbpsもリファレンスとして許容できます<br><br>YouTubeとMP3 128 kbpsは避けてください — 高周波数をカットします<br>専門サービス：Reference Audio Analyzer、Sounds<br>リファレンスプレイリストを作成し、常に追加してください",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">320</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">Lossless</div><div class="plat-bar" style="height:90px;background:#FA243C;"></div><div class="plat-name">Apple</div></div><div class="plat-item"><div class="plat-val">Hi-Res</div><div class="plat-bar" style="height:100px;background:#007AFF;"></div><div class="plat-name">Tidal</div></div></div>`,
        question: "どのリファレンスソースが良いですか？",
        options: ["YouTube MP3", "Apple Music Lossless", "SoundCloud"],
        correct: 1,
        solution: "losslessまたは少なくとも320 kbpsソースを使用してください<br>Tidal Hi-ResとApple Music Losslessが最良の選択です<br>YouTubeと圧縮形式は避けてください"
      },
      {
        title: "レベルマッチング",
        body: "比較する前に、リファレンスと自分のミックスの音量を合わせてください<br>3 dBの差はバランスの知覚を完全に変えます<br>人間の脳はより大きい = より高品質と認識します<br><br>正確なマッチングにはLUFSメーターを使用してください<br>0.5 LUFS以下の差を目指してください<br>レベルマッチングなしでは、すべての比較は無意味です",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Mix<br>-14 LUFS</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Ref<br>-14 LUFS</div></div></div>`,
        question: "比較前に音量を合わせる理由は？",
        options: ["見栄えを良くするため", "大きい方が良く聞こえる", "必要ない"],
        correct: 1,
        solution: "0.5 LU精度でLUFSによって合わせてください<br>プラグインを使用：Metric AB、ADPTR AUDIO<br>これなしでは、比較は主観的で誤っています"
      },
      {
        title: "リファレンスのLUFS分析",
        body: "リファレンスのintegrated LUFSを測定 — これが平均音量です<br>ポップミュージックは通常-9...-11 LUFS、バラードは-14...-16 LUFS<br>自分のミックスと比較して密度の差を理解してください<br><br>大きなセクションのshort-term LUFSも確認してください<br>True Peakは-1 dBTPを超えてはいけません<br>これらの数字はマスタリング段階での目標です",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:75%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-9 LUFS</span><span class="mid">-14 LUFS</span><span>-24 LUFS</span></div></div>`,
        question: "ポップミュージックの典型的なLUFSは？",
        options: ["-24 LUFS", "-9...-11 LUFS", "0 LUFS"],
        correct: 1,
        solution: "ポップ：-9...-11 LUFS、ロック：-11...-13 LUFS<br>バラードとジャズ：-14...-16 LUFS<br>True Peakは常に-1 dBTP以下"
      },
      {
        title: "スペクトル分析",
        body: "スペクトラムアナライザーで自分のミックスとリファレンスの周波数応答を比較してください<br>不平衡を探してください：低音過多、空気感不足、 harshなミッド<br>SPAN（無料）またはDAW内蔵アナライザーがあなたのツールです<br><br>カーブを正確にコピーしようとしてはいけません — 部屋は異なります<br>一般的なトレンドを探してください：低音ブースト、3-5 kHzのディップ、12+ kHzの空気感<br>視覚情報は聴覚を補完しますが、置き換えません",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">REF</div><div class="spectrum-label mix">MIX</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "スペクトル比較で何を探すべきですか？",
        options: ["正確なカーブの一致", "一般的なトレンドと不平衡", "高周波数のみ"],
        correct: 1,
        solution: "正確な一致ではなく一般的なトレンドを探してください<br>リファレンスに対するディップとピークに注意してください<br>SPANまたは類似のアナライザーを使用してください"
      },
      {
        title: "ステレオ分析",
        body: "相関メーターでリファレンスのステレオ幅を確認してください<br>+1 = チャンネル完全一致（モノ）、-1 = 逆位相<br>良いミックスは通常+0.3...+0.7の範囲です<br><br>楽器のパンニングを比較：ベースはどこ、ボーカルはどこ、エフェクトはどこ<br>高周波数の幅とモノベースに注意してください<br>広すぎるミックスは中央の密度を失います",
        visual: `<div class="correlometer"><div class="correlometer-needle"></div><div class="correlometer-center"></div><div class="correlometer-label">+0.5</div><div class="correlometer-scale left">-1</div><div class="correlometer-scale right">+1</div><div class="correlometer-scale top">0</div></div>`,
        question: "良いミックスの相関メーター値は？",
        options: ["-1（完全逆位相）", "+0.3...+0.7", "+2（最大）"],
        correct: 1,
        solution: "ポップは+0.3...+0.7を目指してください<br>モノ互換性を確認（ドロップアウトなし）<br>ベースは通常モノ、高域はより広い"
      },
      {
        title: "ダイナミック分析",
        body: "DRメーターでリファレンスのダイナミックレンジ（DR）を測定してください<br>現代ポップはDR 6-8、ロックDR 8-10、ジャズDR 12+<br>DRが低すぎる = 「レンガ」、高すぎる = ストリーミングに静か<br><br>自分のミックスと比較して、圧縮しすぎていないか理解してください<br>パラレルコンプレッションはダイナミクスを殺さずに密度を追加します<br>DRは音量と活力のバランスです",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">DR 7</div><div class="plat-bar" style="height:50px;background:#FFD700;"></div><div class="plat-name">ポップ</div></div><div class="plat-item"><div class="plat-val">DR 9</div><div class="plat-bar" style="height:70px;background:#FFD700;"></div><div class="plat-name">ロック</div></div><div class="plat-item"><div class="plat-val">DR 13</div><div class="plat-bar" style="height:95px;background:#FFD700;"></div><div class="plat-name">ジャズ</div></div></div>`,
        question: "ポップミュージックの典型的なDRは？",
        options: ["DR 15+", "DR 6-8", "DR 3"],
        correct: 1,
        solution: "ポップ：DR 6-8、ロック：DR 8-10、ジャズ/クラシック：DR 12+<br>DRメーターまたはYouleanで測定<br>最小DRを追求しないで — 活力を失います"
      },
      {
        title: "A/Bテスト",
        body: "15-20分ごとに自分のミックスとリファレンスを切り替えてください<br>同じ音量で（レベルマッチング）行ってください<br>特定の要素を聞いてください：ボーカル、ベース、幅、空気感<br><br>観察を記録：「ボーカルが鈍い」「ベースが密度不足」<br>これらのメモは次のセッションの行動計画です<br>体系的なA/Bなしでは小さな問題に気づきません",
        visual: `<div class="ab-switch"><div class="ab-btn a">A</div><div class="ab-arrow">⇄</div><div class="ab-btn b">B</div></div>`,
        question: "リファレンスとのA/Bはどのくらいの頻度で？",
        options: ["ミキシングの最後に一度", "15-20分ごと", "マスタリング中のみ"],
        correct: 1,
        solution: "15-20分ごとに切り替えてください<br>常に同じ音量で<br>特定の観察を記録してください"
      },
      {
        title: "Metric ABとプラグイン",
        body: "Metric AB（ADPTR AUDIO）は比較の業界標準です<br>自動的にレベルマッチングを行い、スペクトルの差を表示します<br>無料の代替品もあります：Reference、Magic AB<br><br>リファレンスをプラグインに直接読み込み、ワンクリックで切り替えてください<br>周波数デルタを見てください — ミックスがどこで異なるかを示します<br>手動比較に比べて時間を節約します",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Metric<br>AB</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Delta<br>Spectrum</div></div></div>`,
        question: "A/Bの標準プラグインはどれ？",
        options: ["FabFilter Pro-Q", "Metric AB", "Waves CLA"],
        correct: 1,
        solution: "Metric ABはプロフェッショナル標準です<br>無料代替品：Reference、Magic AB<br>重要なのは自動レベルマッチングです"
      },
      {
        title: "リファレンス作業チェックリスト",
        body: `ミキシング前にチェックリストを確認<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>同じジャンルのリファレンス2-3を選択<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>レベルマッチング完了<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>LUFSとDR測定<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>スペクトルとステレオ分析<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>メモ記録<br><br>これで20分かかりますが、時間を節約します`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>選択</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>LUFS</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>分析</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>メモ</div></div></div>`,
        question: "ミキシングを始める前に何をすべきですか？",
        options: ["すぐにEQをいじる", "リファレンスチェックリストを確認", "エンジニアを呼ぶ"],
        correct: 1,
        solution: "リファレンス2-3を選び、レベルマッチング<br>LUFS、DR、スペクトル、ステレオを測定<br>メモを書く — これが作業計画です"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：異なる音量で比較 — 脳が嘘をつく<br>間違い#2：プロジェクト全体に1つのリファレンス — ジャンルが異なる<br>間違い#3：EQカーブを盲目的にコピー — 部屋が異なる<br><br>間違い#4：別の年代のリファレンス — 基準が変わった<br>間違い#5：最終段階でリファレンスを無視<br>間違い#6：頻繁に切り替えすぎる — 疲れて混乱する",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">異なる<br>音量</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">1つの<br>リファレンス</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">盲目的<br>コピー</div></div></div>`,
        question: "リファレンス作業で最もよくある間違いは？",
        options: ["頻繁に比較しすぎる", "異なる音量で比較", "losslessを使用"],
        correct: 1,
        solution: "比較前に常にレベルマッチング<br>1つではなく2-3のリファレンスを使用<br>盲目的にコピーせず — トレンドを分析"
      },
      {
        title: "リファレンスから外れる時",
        body: "リファレンスは指針ですが、教義ではありません<br>あなたの曲が異なるバランスを必要とする場合 — 芸術的アイデアに従ってください<br>時として静かなボーカルや狭いミックスは意識的な選択です<br><br>リファレンスから外れる時：概念的決定、ジャンルハイブリッド、実験<br>しかしまずリファレンスレベルに持って行き、その後ルールを破る<br>知らないルールは破れません",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">標準</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">アイデア</div></div></div>`,
        question: "いつリファレンスから外れることができますか？",
        options: ["いつも", "意識的な芸術的選択の時", "決して"],
        correct: 1,
        solution: "まずリファレンスレベルに持っていく<br>その後意識的にルールを破る<br>知らないルールは破れません"
      }
    ]
  },
  ko: {
    moduleName: "모듈 03",
    moduleTitle: "레퍼런스 트랙",
    completeTitle: "모듈 완료",
    completeText: "수고하셨습니다! 코스 맵으로 돌아가세요.",
    backText: "코스 맵으로 돌아가기",
    nextBtn: "다음",
    solutionLabel: "해설",
    cards: [
      {
        title: "레퍼런스란?",
        body: "레퍼런스는 믹싱 중 가이드로 사용하는 상업적으로 성공한 트랙입니다<br>품질 기준을 설정합니다: 주파수 밸런스, 와이드니스, 다이내믹스, 보컬 밀도<br>레퍼런스 없이는 자신의 실수와 습관과 비교하게 됩니다<br><br>레퍼런스는 복사하기 위한 것이 아닙니다 — 나침반이지 지도가 아닙니다<br>자신의 트랙을 똑같이 만들지 않고, 어디로 가야 하는지 이해합니다<br>프로는 모든 프로젝트에서 레퍼런스를 사용합니다",
        visual: `<div class="ref-play"><div class="ref-ring"></div></div>`,
        question: "믹싱에 레퍼런스가 필요한 이유는?",
        options: ["다른 사람의 트랙을 복사하기 위해", "의사결정의 나침반으로", "레이블 요구사항"],
        correct: 1,
        solution: "레퍼런스는 청각을 보정하고 목표를 보는 데 도움이 됩니다<br>정확한 설정을 지시하지 않습니다 — 방향을 보여줍니다<br>믹싱의 모든 단계에서 레퍼런스를 사용하세요"
      },
      {
        title: "레퍼런스 선택 방법",
        body: "적절한 레퍼런스는 장르, 분위기, 시대가 일치해야 합니다<br>모던 팝에 80년대 히트를 선택하지 마세요 — 기준이 바뀌었습니다<br>당신의 장르에서 최근 2-3년 내에 발매된 트랙을 찾으세요<br><br>녹음 품질도 중요합니다: 잘 믹싱된 트랙을 찾으세요<br>로파이 녹음과 라이브 콘서트 버전은 피하세요<br>랜덤 10개보다 강력한 레퍼런스 2-3개가 낫습니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">장르</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">분위기</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">연도</div></div></div>`,
        question: "레퍼런스로 어떤 트랙을 선택하는 것이 좋나요?",
        options: ["어린 시절 좋아하는 히트", "같은 장르의 최신 트랙", "라이브 콘서트 녹음"],
        correct: 1,
        solution: "같은 장르와 분위기의 트랙을 선택하세요<br>가능하면 최근 2-3년 것<br>믹스 품질 확인 — 프로페셔널하게 들 should 합니다"
      },
      {
        title: "레퍼런스 찾는 곳",
        body: "스트리밍 서비스가 주요 소스입니다: Spotify, Apple Music, Tidal<br>Tidal과 Apple Music은 lossless 품질을 제공합니다<br>Spotify Ogg Vorbis 320 kbps도 레퍼런스로 허용됩니다<br><br>YouTube와 MP3 128 kbps는 피하세요 — 고주파수를 자릅니다<br>전문 서비스: Reference Audio Analyzer, Sounds<br>레퍼런스 플레이리스트를 만들고 계속 추가하세요",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">320</div><div class="plat-bar" style="height:70px;background:#1DB954;"></div><div class="plat-name">Spotify</div></div><div class="plat-item"><div class="plat-val">Lossless</div><div class="plat-bar" style="height:90px;background:#FA243C;"></div><div class="plat-name">Apple</div></div><div class="plat-item"><div class="plat-val">Hi-Res</div><div class="plat-bar" style="height:100px;background:#007AFF;"></div><div class="plat-name">Tidal</div></div></div>`,
        question: "어떤 레퍼런스 소스가 좋나요?",
        options: ["YouTube MP3", "Apple Music Lossless", "SoundCloud"],
        correct: 1,
        solution: "lossless 또는 최소 320 kbps 소스를 사용하세요<br>Tidal Hi-Res와 Apple Music Lossless가 최선의 선택입니다<br>YouTube와 압축 형식은 피하세요"
      },
      {
        title: "레벨 매칭",
        body: "비교하기 전에 레퍼런스와 자신의 믹스의 볼륨을 맞추세요<br>3 dB 차이는 밸런스 인식을 완전히 바꿉니다<br>인간 뇌는 더 큰 = 더 좋은 품질로 인식합니다<br><br>정확한 매칭에는 LUFS 미터를 사용하세요<br>0.5 LUFS 이하 차이를 목표로 하세요<br>레벨 매칭 없이는 모든 비교가 무의미합니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Mix<br>-14 LUFS</div></div><div class="dyn-arrow">=</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Ref<br>-14 LUFS</div></div></div>`,
        question: "비교 전에 볼륨을 맞추는 이유는?",
        options: ["예쁘게 보이려고", "큰 것이 더 좋아 보임", "필요 없음"],
        correct: 1,
        solution: "0.5 LU 정밀도로 LUFS에 맞춰주세요<br>플러그인 사용: Metric AB, ADPTR AUDIO<br>이것 없이는 비교가 주관적이고 잘못되었습니다"
      },
      {
        title: "레퍼런스 LUFS 분석",
        body: "레퍼런스의 integrated LUFS를 측정 — 이것이 평균 볼륨입니다<br>팝 뮤직은 보통 -9...-11 LUFS, 발라드는 -14...-16 LUFS<br>자신의 믹스와 비교하여 밀도 차이를 이해하세요<br><br>큰 섹션의 short-term LUFS도 확인하세요<br>True Peak는 -1 dBTP를 초과해서는 안 됩니다<br>이 숫자들은 마스터링 단계에서의 목표입니다",
        visual: `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:75%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-9 LUFS</span><span class="mid">-14 LUFS</span><span>-24 LUFS</span></div></div>`,
        question: "팝 뮤직의 전형적인 LUFS는?",
        options: ["-24 LUFS", "-9...-11 LUFS", "0 LUFS"],
        correct: 1,
        solution: "팝: -9...-11 LUFS, 록: -11...-13 LUFS<br>발라드와 재즈: -14...-16 LUFS<br>True Peak는 항상 -1 dBTP 이하"
      },
      {
        title: "스펙트럼 분석",
        body: "스펙트럼 분석기로 자신의 믹스와 레퍼런스의 주파수 응답을 비교하세요<br>불균형을 찾으세요: 저음 과다, 공기감 부족, 거친 미드<br>SPAN(무료) 또는 DAW 내장 분석기가 당신의 도구입니다<br><br>커브를 정확히 복사하려고 하지 마세요 — 방이 다릅니다<br>일반적인 트렌드를 찾으세요: 저음 부스트, 3-5 kHz 딥, 12+ kHz 공기감<br>시각 정보는 청각을 보완하지만 대체하지 않습니다",
        visual: `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">REF</div><div class="spectrum-label mix">MIX</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
        question: "스펙트럼 비교에서 무엇을 찾아야 하나요?",
        options: ["정확한 커브 일치", "일반적인 트렌드와 불균형", "고주파수만"],
        correct: 1,
        solution: "정확한 일치가 아닌 일반적인 트렌드를 찾으세요<br>레퍼런스에 대한 딥과 피크에 주의하세요<br>SPAN 또는 유사한 분석기를 사용하세요"
      },
      {
        title: "스테레오 분석",
        body: "상관계 미터로 레퍼런스의 스테레오 폭을 확인하세요<br>+1 = 채널 완전 일치(모노), -1 = 역위상<br>좋은 믹스는 보통 +0.3...+0.7 범위입니다<br><br>악기 패닝을 비교하세요: 베이스는 어디, 보컬은 어디, 이펙트는 어디<br>고주파수 폭과 모노 베이스에 주의하세요<br>너무 넓은 믹스는 중앙 밀도를 잃습니다",
        visual: `<div class="correlometer"><div class="correlometer-needle"></div><div class="correlometer-center"></div><div class="correlometer-label">+0.5</div><div class="correlometer-scale left">-1</div><div class="correlometer-scale right">+1</div><div class="correlometer-scale top">0</div></div>`,
        question: "좋은 믹스의 상관계 미터 값은?",
        options: ["-1 (완전 역위상)", "+0.3...+0.7", "+2 (최대)"],
        correct: 1,
        solution: "팝은 +0.3...+0.7을 목표로 하세요<br>모노 호환성 확인(드롭아웃 없음)<br>베이스는 보통 모노, 고역은 더 넓음"
      },
      {
        title: "다이내믹 분석",
        body: "DR 미터로 레퍼런스의 다이내믹 레인지(DR)를 측정하세요<br>모던 팝은 DR 6-8, 록 DR 8-10, 재즈 DR 12+<br>DR이 너무 낮음 = \"벽돌\", 너무 높음 = 스트리밍에 조용함<br><br>자신의 믹스와 비교하여 너무 압축했는지 이해하세요<br>패럴렐 컴프레션은 다이내믹스를 죽이지 않고 밀도를 추가합니다<br>DR은 볼륨과 활력의 균형입니다",
        visual: `<div class="platform-row"><div class="plat-item"><div class="plat-val">DR 7</div><div class="plat-bar" style="height:50px;background:#FFD700;"></div><div class="plat-name">팝</div></div><div class="plat-item"><div class="plat-val">DR 9</div><div class="plat-bar" style="height:70px;background:#FFD700;"></div><div class="plat-name">록</div></div><div class="plat-item"><div class="plat-val">DR 13</div><div class="plat-bar" style="height:95px;background:#FFD700;"></div><div class="plat-name">재즈</div></div></div>`,
        question: "팝 뮤직의 전형적인 DR은?",
        options: ["DR 15+", "DR 6-8", "DR 3"],
        correct: 1,
        solution: "팝: DR 6-8, 록: DR 8-10, 재즈/클래식: DR 12+<br>DR 미터 또는 Youlean으로 측정<br>최소 DR을 추구하지 마세요 — 활력을 잃습니다"
      },
      {
        title: "A/B 테스트",
        body: "15-20분마다 자신의 믹스와 레퍼런스를 전환하세요<br>같은 볼륨으로(레벨 매칭) 하세요<br>특정 요소를 들으세요: 보컬, 베이스, 폭, 공기감<br><br>관찰을 기록하세요: \"보컬이 더 둔함\", \"베이스 밀도 부족\"<br>이 메모들은 다음 세션의 행동 계획입니다<br>체계적인 A/B 없이는 작은 문제를 눈치채지 못합니다",
        visual: `<div class="ab-switch"><div class="ab-btn a">A</div><div class="ab-arrow">⇄</div><div class="ab-btn b">B</div></div>`,
        question: "레퍼런스와의 A/B는 얼마나 자주?",
        options: ["믹싱 끝에 한 번", "15-20분마다", "마스터링 중에만"],
        correct: 1,
        solution: "15-20분마다 전환하세요<br>항상 같은 볼륨으로<br>특정 관찰을 기록하세요"
      },
      {
        title: "Metric AB와 플러그인",
        body: "Metric AB(ADPTR AUDIO)는 비교의 업계 표준입니다<br>자동으로 레벨 매칭을 하고 스펙트럼 차이를 보여줍니다<br>무료 대안도 있습니다: Reference, Magic AB<br><br>레퍼런스를 플러그인에 직접 로드하고 원클릭으로 전환하세요<br>주파수 델타를 보세요 — 믹스가 어디에서 다른지 보여줍니다<br>수동 비교에 비해 시간을 절약합니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Metric<br>AB</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Delta<br>Spectrum</div></div></div>`,
        question: "A/B 표준 플러그인은?",
        options: ["FabFilter Pro-Q", "Metric AB", "Waves CLA"],
        correct: 1,
        solution: "Metric AB는 프로페셔널 표준입니다<br>무료 대안: Reference, Magic AB<br>중요한 것은 자동 레벨 매칭입니다"
      },
      {
        title: "레퍼런스 작업 체크리스트",
        body: `믹싱 전에 체크리스트를 확인하세요<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>같은 장르의 레퍼런스 2-3 선택<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>레벨 매칭 완료<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>LUFS와 DR 측정<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>스펙트럼과 스테레오 분석<br><svg width="18" height="18" viewBox="0 0 20 20" style="vertical-align:middle;margin-right:6px"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>메모 기록<br><br>이것은 20분 걸리지만 시간을 절약합니다`,
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>선택</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>LUFS</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>분석</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#34C759"/><path d="M6 10l3 3 5-6" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><br>메모</div></div></div>`,
        question: "믹싱을 시작하기 전에 무엇을 해야 하나요?",
        options: ["바로 EQ 만지기", "레퍼런스 체크리스트 확인", "엔지니어 부르기"],
        correct: 1,
        solution: "레퍼런스 2-3개 선택, 레벨 매칭<br>LUFS, DR, 스펙트럼, 스테레오 측정<br>메모 작성 — 이것이 작업 계획입니다"
      },
      {
        title: "자주 하는 실수",
        body: "실수 #1: 다른 볼륨으로 비교 — 뇌가 거짓말<br>실수 #2: 전체 프로젝트에 하나의 레퍼런스 — 장르가 다름<br>실수 #3: EQ 커브를 맹목적으로 복사 — 방이 다름<br><br>실수 #4: 다른 시대의 레퍼런스 — 기준이 바뀜<br>실수 #5: 최종 단계에서 레퍼런스 무시<br>실수 #6: 너무 자주 전환 — 피곤하고 혼란스러움",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">다른<br>볼륨</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">하나의<br>레퍼런스</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">맹목적<br>복사</div></div></div>`,
        question: "레퍼런스 작업에서 가장 흔한 실수는?",
        options: ["너무 자주 비교", "다른 볼륨으로 비교", "lossless 사용"],
        correct: 1,
        solution: "비교 전에 항상 레벨 매칭<br>하나가 아닌 2-3개 레퍼런스 사용<br>맹목적으로 복사하지 말고 — 트렌드 분석"
      },
      {
        title: "레퍼런스에서 벗어날 때",
        body: "레퍼런스는 가이드이지만 교리가 아닙니다<br>당신의 곡이 다른 밸런스를 요구한다면 — 예술적 아이디어를 따르세요<br>때로 조용한 보컬이나 좁은 믹스는 의식적인 선택입니다<br><br>레퍼런스에서 벗어날 때: 개념적 결정, 장르 하이브리드, 실험<br>하지만 먼저 레퍼런스 수준으로 가져간 다음 규칙을 깨세요<br>알지 못하는 규칙은 깰 수 없습니다",
        visual: `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">표준</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">아이디어</div></div></div>`,
        question: "언제 레퍼런스에서 벗어날 수 있나요?",
        options: ["항상", "의식적인 예술적 선택일 때", "결코"],
        correct: 1,
        solution: "먼저 레퍼런스 수준으로 가져가세요<br>그 다음 의식적으로 규칙을 깨세요<br>알지 못하는 규칙은 깰 수 없습니다"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ ДЛЯ УНИВЕРСАЛЬНОГО ШАБЛОНА
// ============================================

function getModule03Meta(lang) {
  return MODULE03_DATA[lang] || MODULE03_DATA.ru;
}

function getModule03Cards(lang) {
  const data = MODULE03_DATA[lang] || MODULE03_DATA.ru;
  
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
