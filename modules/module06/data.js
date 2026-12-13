// ============================================
// МОДУЛЬ 06: TOP-DOWN MIXING
// Файл: modules/module06/data.js
// ============================================

const M06_CHK = '<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:6px"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';

const M06_VISUALS = [
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Master</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Groups</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Tracks</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Bottom-Up<br>200 moves</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Top-Down<br>5 moves</div></div></div>`,
  `<div class="meter-wrap"><div class="meter"><div class="meter-fill" style="height:75%;background:#FFD700;"></div></div><div class="meter-markers"><span class="top">-6 dB</span><span class="mid">-12 dB</span><span>-Inf</span></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Glue<br>1-2 dB</div></div><div class="dyn-block"><div class="dyn-bar" style="height:75px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Too Much<br>6 dB</div></div></div>`,
  `<div class="spectrum-compare"><div class="spectrum-line ref"></div><div class="spectrum-line mix"></div><div class="spectrum-label ref">+1 dB</div><div class="spectrum-label mix">-2 dB</div><div class="spectrum-axis"></div><div class="spectrum-axis-label left">20 Hz</div><div class="spectrum-axis-label right">20 kHz</div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">EQ</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Comp</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Sat</div></div><div class="dyn-arrow">→</div><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#FF9500;border-radius:8px;"></div><div class="dyn-bar-label">Limit</div></div></div>`,
  `<div class="ref-play"><div class="ref-ring"></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:60px;background:#007AFF;border-radius:8px;"></div><div class="dyn-bar-label">Drums</div></div><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Vocal</div></div><div class="dyn-block"><div class="dyn-bar" style="height:50px;background:#AF52DE;border-radius:8px;"></div><div class="dyn-bar-label">Music</div></div></div>`,
  `<div class="platform-row"><div class="plat-item"><div class="plat-val">-8</div><div class="plat-bar" style="height:70px;background:#007AFF;"></div><div class="plat-name">Drums</div></div><div class="plat-item"><div class="plat-val">-6</div><div class="plat-bar" style="height:85px;background:#FFD700;"></div><div class="plat-name">Vocal</div></div><div class="plat-item"><div class="plat-val">-10</div><div class="plat-bar" style="height:60px;background:#AF52DE;"></div><div class="plat-name">Music</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:70px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label">Bus<br>solved</div></div><div class="dyn-block"><div class="dyn-bar" style="height:35px;background:#FFD700;border-radius:8px;"></div><div class="dyn-bar-label">Track<br>only if needed</div></div></div>`,
  `<div class="mono-pill">-1 dBTP</div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Master</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Groups</div></div><div class="dyn-block"><div class="dyn-bar" style="height:30px;background:#34C759;border-radius:8px;"></div><div class="dyn-bar-label"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#34C759"/><path d="M7 12l3.5 3.5L17 9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg><br>Tracks</div></div></div>`,
  `<div class="dyn-schema"><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Solo</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Narrow EQ<br>on master</div></div><div class="dyn-block"><div class="dyn-bar" style="height:40px;background:#FF3B30;border-radius:8px;"></div><div class="dyn-bar-label">Loudness<br>first</div></div></div>`
];

const MODULE06_DATA = {
  ru: {
    moduleName: "Модуль 06",
    moduleTitle: "Top-Down Mixing",
    completeTitle: "Модуль пройден",
    completeText: "Отличная работа! Вернись на карту курса.",
    backText: "Назад в карту курса",
    nextBtn: "Далее",
    solutionLabel: "Решение",
    cards: [
      {
        title: "Что такое Top-Down Mixing",
        body: "Top-Down Mixing — сведение сверху вниз: от мастер-шины к группам, затем к трекам<br>Сначала общая картина, потом детали<br>Каждое решение принимается в контексте всего микса<br><br>Обратный подход начинает с бочки и вокала в соло<br>Ты строишь звук, который потом не склеится<br>Top-Down экономит время и даёт цельность",
        question: "С чего начинается Top-Down Mixing?",
        options: ["С обработки бочки в соло", "С мастер-шины и общей картины", "С лимитера на максимуме"],
        correct: 1,
        solution: "Порядок: мастер-шина → группы → треки<br>Сначала целое, потом детали<br>Так решения сразу принимаются в контексте"
      },
      {
        title: "Bottom-Up против Top-Down",
        body: "Bottom-Up: 40 треков × 5 плагинов = 200 решений до первого баланса<br>Каждый трек звучит хорошо в соло, но микс разваливается<br>Top-Down: одна шина и 3 группы — баланс за 15 минут<br><br>Top-Down не запрещает обработку треков<br>Он меняет порядок: сначала контекст, потом хирургия<br>Меньше плагинов — больше музыки",
        question: "Главное преимущество Top-Down?",
        options: ["Больше плагинов на треках", "Баланс в контексте и меньше лишней обработки", "Более громкий мастер"],
        correct: 1,
        solution: "Баланс строится сразу в контексте микса<br>Меньше решений вслепую и меньше плагинов<br>Микс становится цельным быстрее"
      },
      {
        title: "Мастер-шина первой",
        body: "Первым делом собери лёгкую цепь на мастер-шине<br>Она задаёт характер и клей всему миксу<br>Все дальнейшие решения ты слышишь уже через неё<br><br>Оставляй -6 dBFS запаса на пиках<br>Цепь должна работать на unity gain<br>Если с цепью звучит лучше, чем без — ты на верном пути",
        question: "Зачем собирать цепь на мастере до сведения?",
        options: ["Чтобы сделать громче", "Чтобы слышать микс в финальном контексте", "Это не нужно"],
        correct: 1,
        solution: "Мастер-цепь задаёт характер и клей<br>Ты сводишь через неё, а не добавляешь в конце<br>Держи unity gain и -6 dBFS запаса"
      },
      {
        title: "Glue-компрессор на шине",
        body: "Glue-компрессор склеивает элементы в единое целое<br>Ratio 2:1, attack 10-30 ms, release auto или 100-300 ms<br>Гейн-редакция всего 1-2 dB на пиках — не больше<br><br>Медленная атака пропускает транзиенты бочки<br>Авто-релиз дышит вместе с темпом<br>Если стрелка стоит на 6 dB — динамика убита",
        question: "Сколько гейн-редакции нужно glue-компрессору?",
        options: ["6-8 dB", "1-2 dB", "12 dB"],
        correct: 1,
        solution: "Ratio 2:1, attack 10-30 ms, release auto<br>1-2 dB гейн-редакции достаточно для клея<br>Больше — потеря транзиентов и живости"
      },
      {
        title: "EQ на мастер-шине",
        body: "На мастере только широкие движения: полки и bell с Q 0.5-0.7<br>±1-2 dB достаточно для тонального баланса<br>Узкие вырезы на мастере ломают весь микс<br><br>Не хватает воздуха — полка +1 dB от 10 kHz<br>Мутно — полка -1.5 dB ниже 120 Hz<br>Проблему одного трека лечи на треке, не на мастере",
        question: "Какой EQ уместен на мастер-шине?",
        options: ["Узкие вырезы с Q 10", "Широкие полки ±1-2 dB", "Точная копия кривой референса"],
        correct: 1,
        solution: "Только широкие фильтры: Q 0.5-0.7, ±1-2 dB<br>Узкая хирургия — на треках и группах<br>Мастер меняет микс целиком"
      },
      {
        title: "Порядок цепи мастера",
        body: "Рабочий порядок: EQ → компрессор → сатурация → лимитер → метры<br>Корректирующий EQ убирает лишнее до компрессии<br>Компрессор клеит, сатурация добавляет плотность<br><br>Лимитер нужен только для проверки громкости<br>Перед отправкой на мастеринг его отключают<br>Метры LUFS и True Peak всегда в конце цепи",
        question: "Где место лимитера при сведении?",
        options: ["В начале цепи", "В конце, только для проверки громкости", "На каждом треке"],
        correct: 1,
        solution: "EQ → компрессор → сатурация → лимитер → метры<br>Лимитер нужен для сверки с референсом<br>Перед мастерингом его отключают"
      },
      {
        title: "Референс через цепь",
        body: "Референс должен проходить через ту же мастер-цепь<br>Иначе ты сравниваешь несравнимое<br>Выровняй громкость по LUFS с точностью 0.5 LU<br><br>Переключайся каждые 15-20 минут<br>Слушай баланс, плотность, ширину, воздух<br>Если референс идёт мимо цепи — сравнение врёт",
        question: "Как сравнивать референс при Top-Down?",
        options: ["Мимо мастер-цепи", "Через ту же цепь и на одинаковой громкости", "Только в самом конце"],
        correct: 1,
        solution: "Референс и микс идут через одну цепь<br>Level matching по LUFS обязателен<br>Сравнивай каждые 15-20 минут"
      },
      {
        title: "Группы и шины",
        body: "Разложи микс на 3-5 групп: барабаны, вокал, музыка, FX<br>Каждая группа — один фейдер и своя обработка<br>Барабаны клеятся своей шиной, вокал — своей<br><br>Группа решает то, что не решает мастер<br>Например, плотность барабанов или яркость вокала<br>Меньше фейдеров — яснее картина",
        question: "Сколько групп обычно достаточно?",
        options: ["По группе на каждый трек", "3-5 групп", "Одна группа на всё"],
        correct: 1,
        solution: "Барабаны, вокал, музыка, FX — 3-5 шин<br>Одна группа = один фейдер и своя обработка<br>Группа лечит то, что не лечит мастер"
      },
      {
        title: "Баланс группами",
        body: "Сначала выставь баланс 3-5 фейдерами групп<br>Это около 80% микса за 10-15 минут<br>Вокал впереди, барабаны держат низ, музыка заполняет середину<br><br>Двигай группы, пока не станет музыкально<br>Только потом спускайся к отдельным трекам<br>Если баланс групп не работает — треки не спасут",
        question: "Что даёт баланс группами?",
        options: ["Ничего, всё решают треки", "Около 80% микса за 10-15 минут", "Только общую громкость"],
        correct: 1,
        solution: "3-5 фейдеров дают основу микса<br>Сначала музыкальный баланс групп<br>Треки — точечные правки после"
      },
      {
        title: "Спуск к трекам",
        body: "К трекам спускаешься только с конкретной задачей<br>«Гитара маскирует вокал на 2 кГц» — лечи на гитаре<br>Никогда не работай в соло на этом этапе<br><br>Если проблема ушла на уровне группы — трек не трогай<br>Часто хватает одного EQ и одного компрессора<br>Каждый лишний плагин отдаляет тебя от музыки",
        question: "Когда идти к отдельному треку?",
        options: ["Сразу, до групп", "Когда есть конкретная проблема в контексте", "Все треки подряд в соло"],
        correct: 1,
        solution: "Только конкретная задача, услышанная в миксе<br>Работай в контексте, не в соло<br>Если группа уже решила — трек не трогай"
      },
      {
        title: "Лимитер и True Peak",
        body: "Лимитер при сведении — измерительный инструмент, а не цель<br>Он показывает, как микс поведёт себя на мастеринге<br>Ceiling ставь -1 dBTP, чтобы избежать intersample-пиков<br><br>Не гонись за -9 LUFS на этапе сведения<br>Оставь мастерингу пространство для работы<br>Финальный рендер — без лимитера, с -6 dB запаса",
        question: "Какой ceiling ставить у лимитера при проверке?",
        options: ["0 dBTP", "-1 dBTP", "-12 dBTP"],
        correct: 1,
        solution: "Ceiling -1 dBTP защищает от intersample-пиков<br>Лимитер — для сверки, не для финальной громкости<br>Рендер без лимитера, с -6 dB запаса"
      },
      {
        title: "Чек-лист Top-Down",
        body: `Перед сведением пройди по чек-листу<br>${M06_CHK}Мастер-цепь собрана, unity gain<br>${M06_CHK}Референс идёт через ту же цепь<br>${M06_CHK}Создано 3-5 групп<br>${M06_CHK}Баланс групп выставлен<br>${M06_CHK}Треки — только точечные правки в контексте<br><br>Это 20 минут, которые экономят часы`,
        question: "Что первое в чек-листе Top-Down?",
        options: ["Обработка каждого трека", "Мастер-цепь и референс через неё", "Лимитер на максимуме"],
        correct: 1,
        solution: "Мастер-цепь → референс → группы → баланс → треки<br>Unity gain и -6 dBFS запаса<br>Порядок важнее количества плагинов"
      },
      {
        title: "Частые ошибки",
        body: "Ошибка №1: работа в соло — теряешь контекст<br>Ошибка №2: узкий EQ на мастере — ломает весь микс<br>Ошибка №3: 6 dB гейн-редакции на шине — убивает динамику<br><br>Ошибка №4: погоня за громкостью до баланса<br>Ошибка №5: лимитер в финальном рендере<br>Ошибка №6: 40 треков обработаны до первого баланса",
        question: "Самая частая ошибка при Top-Down?",
        options: ["Слишком мало групп", "Работа в соло и узкий EQ на мастере", "Слишком тихий референс"],
        correct: 1,
        solution: "Не работай в соло и не режь узко на мастере<br>Держи гейн-редакцию 1-2 dB<br>Сначала баланс, потом громкость"
      }
    ]
  },
  en: {
    moduleName: "Module 06",
    moduleTitle: "Top-Down Mixing",
    completeTitle: "Module Complete",
    completeText: "Great job! Return to the course map.",
    backText: "Back to course map",
    nextBtn: "Next",
    solutionLabel: "Solution",
    cards: [
      {
        title: "What is Top-Down Mixing",
        body: "Top-Down Mixing works from the top: master bus, then groups, then tracks<br>Big picture first, details second<br>Every decision is made in the context of the whole mix<br><br>The opposite approach starts with kick and vocal in solo<br>You build a sound that later refuses to glue together<br>Top-Down saves time and gives cohesion",
        question: "Where does Top-Down Mixing start?",
        options: ["With kick processing in solo", "With the master bus and the big picture", "With the limiter at maximum"],
        correct: 1,
        solution: "Order: master bus → groups → tracks<br>The whole first, details after<br>Decisions are made in context from the start"
      },
      {
        title: "Bottom-Up vs Top-Down",
        body: "Bottom-Up: 40 tracks × 5 plugins = 200 decisions before the first balance<br>Every track sounds good in solo, but the mix falls apart<br>Top-Down: one bus and 3 groups — balance in 15 minutes<br><br>Top-Down does not forbid track processing<br>It changes the order: context first, surgery after<br>Fewer plugins, more music",
        question: "What is the main advantage of Top-Down?",
        options: ["More plugins on tracks", "Balance in context and less needless processing", "A louder master"],
        correct: 1,
        solution: "Balance is built in the context of the mix<br>Fewer blind decisions and fewer plugins<br>The mix becomes cohesive faster"
      },
      {
        title: "Master Bus First",
        body: "First, build a light chain on the master bus<br>It sets the character and glue for the entire mix<br>You hear every later decision through it<br><br>Leave -6 dBFS of peak headroom<br>The chain should run at unity gain<br>If it sounds better with the chain than without, you are on track",
        question: "Why build the master chain before mixing?",
        options: ["To make it louder", "To hear the mix in its final context", "It is not needed"],
        correct: 1,
        solution: "The master chain sets character and glue<br>You mix through it, not add it at the end<br>Keep unity gain and -6 dBFS headroom"
      },
      {
        title: "Glue Compressor on the Bus",
        body: "A glue compressor bonds the elements into one whole<br>Ratio 2:1, attack 10-30 ms, release auto or 100-300 ms<br>Only 1-2 dB of gain reduction on peaks, no more<br><br>A slow attack lets kick transients through<br>Auto release breathes with the tempo<br>If the needle sits at 6 dB, the dynamics are dead",
        question: "How much gain reduction does a glue compressor need?",
        options: ["6-8 dB", "1-2 dB", "12 dB"],
        correct: 1,
        solution: "Ratio 2:1, attack 10-30 ms, release auto<br>1-2 dB of gain reduction is enough for glue<br>More means losing transients and life"
      },
      {
        title: "EQ on the Master Bus",
        body: "On the master use only broad moves: shelves and bells with Q 0.5-0.7<br>±1-2 dB is enough for tonal balance<br>Narrow cuts on the master break the whole mix<br><br>Not enough air — shelf +1 dB from 10 kHz<br>Muddy — shelf -1.5 dB below 120 Hz<br>Fix a single track's problem on that track, not on the master",
        question: "What EQ is appropriate on the master bus?",
        options: ["Narrow cuts with Q 10", "Broad shelves within ±1-2 dB", "An exact copy of the reference curve"],
        correct: 1,
        solution: "Only broad filters: Q 0.5-0.7, ±1-2 dB<br>Surgical work belongs on tracks and groups<br>The master changes the entire mix"
      },
      {
        title: "Master Chain Order",
        body: "Working order: EQ → compressor → saturation → limiter → meters<br>Corrective EQ removes excess before compression<br>The compressor glues, saturation adds density<br><br>The limiter is only for checking loudness<br>Bypass it before sending to mastering<br>LUFS and True Peak meters always go last",
        question: "Where does the limiter belong while mixing?",
        options: ["At the start of the chain", "At the end, only to check loudness", "On every track"],
        correct: 1,
        solution: "EQ → compressor → saturation → limiter → meters<br>The limiter is for comparison with the reference<br>Bypass it before mastering"
      },
      {
        title: "Reference Through the Chain",
        body: "The reference must pass through the same master chain<br>Otherwise you are comparing incomparable things<br>Match loudness by LUFS within 0.5 LU<br><br>Switch every 15-20 minutes<br>Listen to balance, density, width, air<br>If the reference bypasses the chain, the comparison lies",
        question: "How should you compare a reference in Top-Down?",
        options: ["Bypassing the master chain", "Through the same chain at matched loudness", "Only at the very end"],
        correct: 1,
        solution: "Reference and mix run through one chain<br>LUFS level matching is mandatory<br>Compare every 15-20 minutes"
      },
      {
        title: "Groups and Buses",
        body: "Split the mix into 3-5 groups: drums, vocal, music, FX<br>Each group is one fader with its own processing<br>Drums glue on their own bus, vocals on theirs<br><br>A group solves what the master cannot<br>For example drum density or vocal brightness<br>Fewer faders, clearer picture",
        question: "How many groups are usually enough?",
        options: ["One group per track", "3-5 groups", "One group for everything"],
        correct: 1,
        solution: "Drums, vocal, music, FX — 3-5 buses<br>One group equals one fader and its own processing<br>Groups fix what the master cannot"
      },
      {
        title: "Balancing with Groups",
        body: "First set the balance with 3-5 group faders<br>That is about 80% of the mix in 10-15 minutes<br>Vocal up front, drums hold the low end, music fills the mids<br><br>Move groups until it feels musical<br>Only then go down to individual tracks<br>If the group balance does not work, tracks will not save it",
        question: "What does balancing with groups give you?",
        options: ["Nothing, tracks decide everything", "About 80% of the mix in 10-15 minutes", "Only overall loudness"],
        correct: 1,
        solution: "3-5 faders give the foundation of the mix<br>Musical group balance comes first<br>Tracks are point fixes afterwards"
      },
      {
        title: "Going Down to Tracks",
        body: "Go to a track only with a specific task<br>\"Guitar masks the vocal at 2 kHz\" — fix it on the guitar<br>Never work in solo at this stage<br><br>If the problem disappeared at group level, leave the track alone<br>Often one EQ and one compressor are enough<br>Every extra plugin pulls you away from the music",
        question: "When should you go to an individual track?",
        options: ["Immediately, before groups", "When there is a specific problem heard in context", "All tracks one by one in solo"],
        correct: 1,
        solution: "Only a specific task heard in the mix<br>Work in context, never in solo<br>If the group already solved it, leave the track alone"
      },
      {
        title: "Limiter and True Peak",
        body: "While mixing, a limiter is a measuring tool, not a goal<br>It shows how the mix will behave at mastering<br>Set ceiling to -1 dBTP to avoid intersample peaks<br><br>Do not chase -9 LUFS during mixing<br>Leave room for mastering to work<br>Final render: no limiter, with -6 dB of headroom",
        question: "What ceiling should the check limiter use?",
        options: ["0 dBTP", "-1 dBTP", "-12 dBTP"],
        correct: 1,
        solution: "A -1 dBTP ceiling protects from intersample peaks<br>The limiter is for comparison, not final loudness<br>Render without it, keeping -6 dB headroom"
      },
      {
        title: "Top-Down Checklist",
        body: `Before mixing, go through the checklist<br>${M06_CHK}Master chain built, unity gain<br>${M06_CHK}Reference runs through the same chain<br>${M06_CHK}3-5 groups created<br>${M06_CHK}Group balance set<br>${M06_CHK}Tracks only get point fixes in context<br><br>These 20 minutes save hours`,
        question: "What comes first in the Top-Down checklist?",
        options: ["Processing every track", "Master chain and reference through it", "Limiter at maximum"],
        correct: 1,
        solution: "Master chain → reference → groups → balance → tracks<br>Unity gain and -6 dBFS headroom<br>Order matters more than plugin count"
      },
      {
        title: "Common Mistakes",
        body: "Mistake #1: working in solo — you lose context<br>Mistake #2: narrow EQ on the master — breaks the whole mix<br>Mistake #3: 6 dB of gain reduction on the bus — kills dynamics<br><br>Mistake #4: chasing loudness before balance<br>Mistake #5: leaving the limiter in the final render<br>Mistake #6: 40 tracks processed before the first balance",
        question: "What is the most common Top-Down mistake?",
        options: ["Too few groups", "Working in solo and narrow EQ on the master", "A reference that is too quiet"],
        correct: 1,
        solution: "Do not work in solo or cut narrowly on the master<br>Keep gain reduction at 1-2 dB<br>Balance first, loudness after"
      }
    ]
  },
  es: {
    moduleName: "Módulo 06",
    moduleTitle: "Top-Down Mixing",
    completeTitle: "Módulo completado",
    completeText: "¡Buen trabajo! Vuelve al mapa del curso.",
    backText: "Volver al mapa del curso",
    nextBtn: "Siguiente",
    solutionLabel: "Solución",
    cards: [
      {
        title: "¿Qué es Top-Down Mixing?",
        body: "Top-Down Mixing trabaja de arriba abajo: bus maestro, luego grupos, luego pistas<br>Primero la visión general, después los detalles<br>Cada decisión se toma en el contexto de toda la mezcla<br><br>El enfoque contrario empieza con el bombo y la voz en solo<br>Construyes un sonido que después no se cohesiona<br>Top-Down ahorra tiempo y da cohesión",
        question: "¿Por dónde empieza el Top-Down Mixing?",
        options: ["Por procesar el bombo en solo", "Por el bus maestro y la visión general", "Por el limitador al máximo"],
        correct: 1,
        solution: "Orden: bus maestro → grupos → pistas<br>Primero el conjunto, después los detalles<br>Las decisiones se toman en contexto desde el inicio"
      },
      {
        title: "Bottom-Up frente a Top-Down",
        body: "Bottom-Up: 40 pistas × 5 plugins = 200 decisiones antes del primer balance<br>Cada pista suena bien en solo, pero la mezcla se desarma<br>Top-Down: un bus y 3 grupos — balance en 15 minutos<br><br>Top-Down no prohíbe procesar pistas<br>Cambia el orden: primero contexto, después cirugía<br>Menos plugins, más música",
        question: "¿Cuál es la ventaja principal del Top-Down?",
        options: ["Más plugins en las pistas", "Balance en contexto y menos procesado innecesario", "Un master más fuerte"],
        correct: 1,
        solution: "El balance se construye en el contexto de la mezcla<br>Menos decisiones a ciegas y menos plugins<br>La mezcla se cohesiona más rápido"
      },
      {
        title: "El bus maestro primero",
        body: "Primero monta una cadena ligera en el bus maestro<br>Define el carácter y el pegamento de toda la mezcla<br>Escuchas cada decisión posterior a través de ella<br><br>Deja -6 dBFS de margen de pico<br>La cadena debe trabajar en unity gain<br>Si suena mejor con la cadena que sin ella, vas bien",
        question: "¿Por qué montar la cadena del master antes de mezclar?",
        options: ["Para que suene más fuerte", "Para escuchar la mezcla en su contexto final", "No hace falta"],
        correct: 1,
        solution: "La cadena del master define carácter y pegamento<br>Mezclas a través de ella, no la añades al final<br>Mantén unity gain y -6 dBFS de margen"
      },
      {
        title: "Compresor glue en el bus",
        body: "El compresor glue une los elementos en un todo<br>Ratio 2:1, attack 10-30 ms, release auto o 100-300 ms<br>Solo 1-2 dB de reducción de ganancia en picos, no más<br><br>Un attack lento deja pasar los transitorios del bombo<br>El release auto respira con el tempo<br>Si la aguja marca 6 dB, la dinámica está muerta",
        question: "¿Cuánta reducción de ganancia necesita el glue?",
        options: ["6-8 dB", "1-2 dB", "12 dB"],
        correct: 1,
        solution: "Ratio 2:1, attack 10-30 ms, release auto<br>1-2 dB de reducción bastan para pegar<br>Más significa perder transitorios y vida"
      },
      {
        title: "EQ en el bus maestro",
        body: "En el master solo movimientos amplios: shelves y campanas con Q 0.5-0.7<br>±1-2 dB bastan para el balance tonal<br>Los cortes estrechos en el master rompen toda la mezcla<br><br>Falta aire — shelf +1 dB desde 10 kHz<br>Turbio — shelf -1.5 dB por debajo de 120 Hz<br>El problema de una pista se arregla en esa pista, no en el master",
        question: "¿Qué EQ es apropiado en el bus maestro?",
        options: ["Cortes estrechos con Q 10", "Shelves amplios de ±1-2 dB", "Copia exacta de la curva de referencia"],
        correct: 1,
        solution: "Solo filtros amplios: Q 0.5-0.7, ±1-2 dB<br>La cirugía fina va en pistas y grupos<br>El master cambia toda la mezcla"
      },
      {
        title: "Orden de la cadena del master",
        body: "Orden de trabajo: EQ → compresor → saturación → limitador → medidores<br>El EQ correctivo quita excesos antes de comprimir<br>El compresor pega, la saturación aporta densidad<br><br>El limitador solo sirve para comprobar el volumen<br>Se desactiva antes de enviar a mastering<br>Los medidores LUFS y True Peak van siempre al final",
        question: "¿Dónde va el limitador durante la mezcla?",
        options: ["Al principio de la cadena", "Al final, solo para comprobar volumen", "En cada pista"],
        correct: 1,
        solution: "EQ → compresor → saturación → limitador → medidores<br>El limitador sirve para comparar con la referencia<br>Antes del mastering se desactiva"
      },
      {
        title: "Referencia a través de la cadena",
        body: "La referencia debe pasar por la misma cadena del master<br>Si no, comparas cosas incomparables<br>Iguala el volumen por LUFS con precisión de 0.5 LU<br><br>Alterna cada 15-20 minutos<br>Escucha balance, densidad, amplitud, aire<br>Si la referencia evita la cadena, la comparación miente",
        question: "¿Cómo comparar la referencia en Top-Down?",
        options: ["Sin pasar por la cadena del master", "Por la misma cadena y con volumen igualado", "Solo al final del todo"],
        correct: 1,
        solution: "Referencia y mezcla pasan por una sola cadena<br>El level matching por LUFS es obligatorio<br>Compara cada 15-20 minutos"
      },
      {
        title: "Grupos y buses",
        body: "Divide la mezcla en 3-5 grupos: batería, voz, música, FX<br>Cada grupo es un fader con su propio procesado<br>La batería se pega en su bus, la voz en el suyo<br><br>El grupo resuelve lo que el master no puede<br>Por ejemplo densidad de batería o brillo de la voz<br>Menos faders, imagen más clara",
        question: "¿Cuántos grupos suelen bastar?",
        options: ["Un grupo por pista", "3-5 grupos", "Un grupo para todo"],
        correct: 1,
        solution: "Batería, voz, música, FX — 3-5 buses<br>Un grupo es un fader y su propio procesado<br>El grupo arregla lo que el master no arregla"
      },
      {
        title: "Balance con grupos",
        body: "Primero ajusta el balance con 3-5 faders de grupo<br>Eso es cerca del 80% de la mezcla en 10-15 minutos<br>La voz al frente, la batería sostiene los graves, la música llena los medios<br><br>Mueve los grupos hasta que suene musical<br>Solo después baja a pistas individuales<br>Si el balance de grupos no funciona, las pistas no lo salvarán",
        question: "¿Qué aporta balancear con grupos?",
        options: ["Nada, lo deciden las pistas", "Cerca del 80% de la mezcla en 10-15 minutos", "Solo el volumen general"],
        correct: 1,
        solution: "3-5 faders dan la base de la mezcla<br>Primero el balance musical de grupos<br>Las pistas son retoques puntuales después"
      },
      {
        title: "Bajar a las pistas",
        body: "Baja a una pista solo con una tarea concreta<br>«La guitarra enmascara la voz en 2 kHz» — arréglalo en la guitarra<br>Nunca trabajes en solo en esta etapa<br><br>Si el problema desapareció a nivel de grupo, no toques la pista<br>A menudo bastan un EQ y un compresor<br>Cada plugin extra te aleja de la música",
        question: "¿Cuándo ir a una pista individual?",
        options: ["Inmediatamente, antes de los grupos", "Cuando hay un problema concreto oído en contexto", "Todas las pistas en solo, una por una"],
        correct: 1,
        solution: "Solo una tarea concreta oída en la mezcla<br>Trabaja en contexto, nunca en solo<br>Si el grupo ya lo resolvió, no toques la pista"
      },
      {
        title: "Limitador y True Peak",
        body: "Al mezclar, el limitador es un instrumento de medida, no un objetivo<br>Muestra cómo se comportará la mezcla en el mastering<br>Pon el ceiling en -1 dBTP para evitar picos intersample<br><br>No persigas -9 LUFS durante la mezcla<br>Deja espacio para que el mastering trabaje<br>Render final: sin limitador y con -6 dB de margen",
        question: "¿Qué ceiling usar en el limitador de comprobación?",
        options: ["0 dBTP", "-1 dBTP", "-12 dBTP"],
        correct: 1,
        solution: "Un ceiling de -1 dBTP protege de picos intersample<br>El limitador es para comparar, no para el volumen final<br>Renderiza sin él, con -6 dB de margen"
      },
      {
        title: "Lista de verificación Top-Down",
        body: `Antes de mezclar, repasa la lista<br>${M06_CHK}Cadena del master montada, unity gain<br>${M06_CHK}La referencia pasa por la misma cadena<br>${M06_CHK}3-5 grupos creados<br>${M06_CHK}Balance de grupos ajustado<br>${M06_CHK}Las pistas solo reciben retoques en contexto<br><br>Estos 20 minutos ahorran horas`,
        question: "¿Qué va primero en la lista Top-Down?",
        options: ["Procesar cada pista", "La cadena del master y la referencia por ella", "El limitador al máximo"],
        correct: 1,
        solution: "Cadena del master → referencia → grupos → balance → pistas<br>Unity gain y -6 dBFS de margen<br>El orden importa más que la cantidad de plugins"
      },
      {
        title: "Errores comunes",
        body: "Error #1: trabajar en solo — pierdes el contexto<br>Error #2: EQ estrecho en el master — rompe toda la mezcla<br>Error #3: 6 dB de reducción en el bus — mata la dinámica<br><br>Error #4: perseguir volumen antes del balance<br>Error #5: dejar el limitador en el render final<br>Error #6: 40 pistas procesadas antes del primer balance",
        question: "¿Cuál es el error más común en Top-Down?",
        options: ["Pocos grupos", "Trabajar en solo y EQ estrecho en el master", "Una referencia demasiado baja"],
        correct: 1,
        solution: "No trabajes en solo ni cortes estrecho en el master<br>Mantén la reducción en 1-2 dB<br>Primero balance, después volumen"
      }
    ]
  },
  ja: {
    moduleName: "モジュール 06",
    moduleTitle: "トップダウンミキシング",
    completeTitle: "モジュール完了",
    completeText: "お疲れ様でした！コースマップに戻りましょう。",
    backText: "コースマップに戻る",
    nextBtn: "次へ",
    solutionLabel: "解説",
    cards: [
      {
        title: "トップダウンミキシングとは",
        body: "トップダウンミキシングは上から進めます：マスターバス、次にグループ、最後にトラック<br>まず全体像、その後に細部<br>すべての判断をミックス全体の文脈で行います<br><br>逆のアプローチはキックとボーカルをソロから始めます<br>後でまとまらない音を作ってしまいます<br>トップダウンは時間を節約し、まとまりを与えます",
        question: "トップダウンミキシングはどこから始める？",
        options: ["キックをソロで処理するところ", "マスターバスと全体像から", "リミッターを最大にするところ"],
        correct: 1,
        solution: "順序：マスターバス → グループ → トラック<br>まず全体、その後に細部<br>最初から文脈の中で判断できます"
      },
      {
        title: "ボトムアップとトップダウン",
        body: "ボトムアップ：40トラック × 5プラグイン = 最初のバランス前に200の判断<br>各トラックはソロでは良く聞こえるのに、ミックスは崩れます<br>トップダウン：1つのバスと3グループ — 15分でバランス<br><br>トップダウンはトラック処理を禁止しません<br>順序を変えるだけです：まず文脈、その後に外科的処理<br>プラグインを減らし、音楽を増やします",
        question: "トップダウンの主な利点は？",
        options: ["トラックにより多くのプラグイン", "文脈中のバランスと無駄な処理の削減", "より大きなマスター音量"],
        correct: 1,
        solution: "ミックスの文脈の中でバランスを作ります<br>手探りの判断とプラグインが減ります<br>まとまりが早く得られます"
      },
      {
        title: "マスターバスが最初",
        body: "まずマスターバスに軽いチェーンを組みます<br>それがミックス全体の性格とグルーを決めます<br>以降の判断はすべてそれを通して聞こえます<br><br>ピークで-6 dBFSのヘッドルームを残してください<br>チェーンはユニティゲインで動作させます<br>チェーン有りの方が良く聞こえるなら正しい方向です",
        question: "ミキシング前にマスターチェーンを組む理由は？",
        options: ["音量を上げるため", "最終的な文脈でミックスを聞くため", "必要ない"],
        correct: 1,
        solution: "マスターチェーンが性格とグルーを決めます<br>最後に足すのではなく、通しながらミックスします<br>ユニティゲインと-6 dBFSの余裕を保ちます"
      },
      {
        title: "バスのグルーコンプレッサー",
        body: "グルーコンプレッサーは要素を一つにまとめます<br>Ratio 2:1、アタック10-30 ms、リリースはautoまたは100-300 ms<br>ゲインリダクションはピークで1-2 dBだけ、それ以上は不要<br><br>遅いアタックはキックのトランジェントを通します<br>オートリリースはテンポに合わせて呼吸します<br>針が6 dBに張り付くなら、ダイナミクスは死んでいます",
        question: "グルーコンプレッサーのゲインリダクションは？",
        options: ["6-8 dB", "1-2 dB", "12 dB"],
        correct: 1,
        solution: "Ratio 2:1、アタック10-30 ms、リリースauto<br>グルーには1-2 dBで十分です<br>それ以上はトランジェントと活気を失います"
      },
      {
        title: "マスターバスのEQ",
        body: "マスターでは広い動きだけ：Q 0.5-0.7のシェルフとベル<br>トーンバランスには±1-2 dBで十分です<br>マスターでの狭いカットはミックス全体を壊します<br><br>空気感が足りない — 10 kHzから+1 dBのシェルフ<br>濁る — 120 Hz以下で-1.5 dBのシェルフ<br>1トラックの問題はそのトラックで直し、マスターでは直しません",
        question: "マスターバスに適切なEQは？",
        options: ["Q 10の狭いカット", "±1-2 dBの広いシェルフ", "リファレンスカーブの完全コピー"],
        correct: 1,
        solution: "広いフィルターのみ：Q 0.5-0.7、±1-2 dB<br>外科的な処理はトラックとグループで<br>マスターはミックス全体を変えます"
      },
      {
        title: "マスターチェーンの順序",
        body: "作業順序：EQ → コンプレッサー → サチュレーション → リミッター → メーター<br>補正EQは圧縮前に不要な成分を除きます<br>コンプレッサーがまとめ、サチュレーションが密度を足します<br><br>リミッターは音量確認のためだけに使います<br>マスタリングに渡す前にバイパスします<br>LUFSとTrue Peakのメーターは常に最後です",
        question: "ミキシング中のリミッターの位置は？",
        options: ["チェーンの最初", "最後に、音量確認だけのために", "各トラックに"],
        correct: 1,
        solution: "EQ → コンプ → サチュレーション → リミッター → メーター<br>リミッターはリファレンスとの比較用です<br>マスタリング前にバイパスします"
      },
      {
        title: "チェーンを通したリファレンス",
        body: "リファレンスは同じマスターチェーンを通してください<br>そうでなければ比較にならないものを比べます<br>LUFSで0.5 LU以内の精度に音量を合わせます<br><br>15-20分ごとに切り替えます<br>バランス、密度、幅、空気感を聞きます<br>リファレンスがチェーンをバイパスすると比較は嘘になります",
        question: "トップダウンでのリファレンス比較は？",
        options: ["マスターチェーンを通さずに", "同じチェーンと同じ音量で", "最後の最後にだけ"],
        correct: 1,
        solution: "リファレンスとミックスは1つのチェーンを通します<br>LUFSのレベルマッチングは必須です<br>15-20分ごとに比較します"
      },
      {
        title: "グループとバス",
        body: "ミックスを3-5グループに分けます：ドラム、ボーカル、音楽、FX<br>各グループは1つのフェーダーと専用の処理<br>ドラムはドラムのバスで、ボーカルはボーカルのバスでまとまります<br><br>グループはマスターでは直せないことを解決します<br>例えばドラムの密度やボーカルの明るさ<br>フェーダーが少ないほど全体が見えます",
        question: "通常いくつのグループで十分？",
        options: ["トラックごとに1グループ", "3-5グループ", "全体で1グループ"],
        correct: 1,
        solution: "ドラム、ボーカル、音楽、FX — 3-5バス<br>1グループ = 1フェーダーと専用処理<br>マスターで直せないことをグループが直します"
      },
      {
        title: "グループでバランス",
        body: "まず3-5つのグループフェーダーでバランスを作ります<br>これで10-15分でミックスの約80%が決まります<br>ボーカルは前、ドラムは低域を支え、音楽が中域を埋めます<br><br>音楽的に聞こえるまでグループを動かします<br>その後で個別トラックに降ります<br>グループのバランスが機能しなければトラックでも救えません",
        question: "グループでのバランスは何を与える？",
        options: ["何も、トラックが決める", "10-15分でミックスの約80%", "全体の音量だけ"],
        correct: 1,
        solution: "3-5フェーダーがミックスの土台です<br>まずグループの音楽的バランス<br>トラックは後の点修正です"
      },
      {
        title: "トラックに降りる",
        body: "トラックには具体的な課題があるときだけ降ります<br>「ギターが2 kHzでボーカルを掩蔽している」— ギターで直します<br>この段階でソロ作業は絶対にしません<br><br>グループレベルで問題が消えたならトラックは触りません<br>多くの場合EQ1つとコンプ1つで足ります<br>余分なプラグインは音楽からあなたを遠ざけます",
        question: "個別トラックに行くのはいつ？",
        options: ["グループより先にすぐ", "文脈で具体的な問題が聞こえたとき", "全トラックを順にソロで"],
        correct: 1,
        solution: "ミックスで聞こえた具体的な課題だけです<br>ソロではなく文脈で作業します<br>グループで解決済みならトラックは触りません"
      },
      {
        title: "リミッターとTrue Peak",
        body: "ミキシング中のリミッターは測定器具であり、目的ではありません<br>マスタリングでミックスがどう振る舞うかを示します<br>intersampleピークを避けるためceilingは-1 dBTPにします<br><br>ミキシング段階で-9 LUFSを追わないでください<br>マスタリングの作業余地を残します<br>最終レンダリングはリミッターなし、-6 dBの余裕付きです",
        question: "確認用リミッターのceilingは？",
        options: ["0 dBTP", "-1 dBTP", "-12 dBTP"],
        correct: 1,
        solution: "-1 dBTPのceilingがintersampleピークを防ぎます<br>リミッターは比較用で、最終音量のためではありません<br>リミッターなしで-6 dBの余裕を残して出力します"
      },
      {
        title: "トップダウンのチェックリスト",
        body: `ミキシング前にチェックリストを確認<br>${M06_CHK}マスターチェーン構築、ユニティゲイン<br>${M06_CHK}リファレンスは同じチェーンを通る<br>${M06_CHK}3-5グループを作成<br>${M06_CHK}グループのバランスを設定<br>${M06_CHK}トラックは文脈での点修正のみ<br><br>この20分が数時間を節約します`,
        question: "トップダウンのチェックリストで最初は？",
        options: ["各トラックの処理", "マスターチェーンとそれを通すリファレンス", "リミッターを最大に"],
        correct: 1,
        solution: "マスターチェーン → リファレンス → グループ → バランス → トラック<br>ユニティゲインと-6 dBFSの余裕<br>プラグイン数より順序が重要です"
      },
      {
        title: "よくある間違い",
        body: "間違い#1：ソロ作業 — 文脈を失います<br>間違い#2：マスターで狭いEQ — ミックス全体を壊します<br>間違い#3：バスで6 dBのゲインリダクション — ダイナミクスを殺します<br><br>間違い#4：バランス前に音量を追う<br>間違い#5：最終レンダリングにリミッターを残す<br>間違い#6：最初のバランス前に40トラックを処理",
        question: "トップダウンで最も多い間違いは？",
        options: ["グループが少なすぎる", "ソロ作業とマスターでの狭いEQ", "リファレンスが静かすぎる"],
        correct: 1,
        solution: "ソロで作業せず、マスターで狭くカットしません<br>ゲインリダクションは1-2 dBに保ちます<br>まずバランス、その後に音量です"
      }
    ]
  },
  ko: {
    moduleName: "모듈 06",
    moduleTitle: "탑다운 믹싱",
    completeTitle: "모듈 완료",
    completeText: "수고하셨습니다! 코스 맵으로 돌아가세요.",
    backText: "코스 맵으로 돌아가기",
    nextBtn: "다음",
    solutionLabel: "해설",
    cards: [
      {
        title: "탑다운 믹싱이란?",
        body: "탑다운 믹싱은 위에서 아래로 진행합니다: 마스터 버스, 다음 그룹, 마지막 트랙<br>먼저 전체 그림, 그다음 세부<br>모든 결정을 믹스 전체의 맥락에서 내립니다<br><br>반대 방식은 킥과 보컬을 솔로부터 시작합니다<br>나중에 뭉치지 않는 사운드를 만들게 됩니다<br>탑다운은 시간을 절약하고 응집력을 줍니다",
        question: "탑다운 믹싱은 어디서 시작하나요?",
        options: ["킥을 솔로로 처리하는 것", "마스터 버스와 전체 그림", "리미터를 최대로 올리는 것"],
        correct: 1,
        solution: "순서: 마스터 버스 → 그룹 → 트랙<br>먼저 전체, 그다음 세부<br>처음부터 맥락 안에서 결정합니다"
      },
      {
        title: "바텀업 vs 탑다운",
        body: "바텀업: 40트랙 × 5플러그인 = 첫 밸런스 전에 200개의 결정<br>각 트랙은 솔로에서 좋게 들리지만 믹스는 무너집니다<br>탑다운: 버스 하나와 그룹 3개 — 15분이면 밸런스<br><br>탑다운은 트랙 처리를 금지하지 않습니다<br>순서만 바꿉니다: 먼저 맥락, 그다음 정밀 처리<br>플러그인은 줄고 음악은 늘어납니다",
        question: "탑다운의 주요 장점은?",
        options: ["트랙에 더 많은 플러그인", "맥락 속 밸런스와 불필요한 처리 감소", "더 큰 마스터 볼륨"],
        correct: 1,
        solution: "믹스의 맥락 안에서 밸런스를 만듭니다<br>맹목적 결정과 플러그인이 줄어듭니다<br>응집력을 더 빨리 얻습니다"
      },
      {
        title: "마스터 버스가 먼저",
        body: "먼저 마스터 버스에 가벼운 체인을 구성하세요<br>그것이 믹스 전체의 성격과 글루를 정합니다<br>이후 모든 결정을 그 체인을 통해 듣게 됩니다<br><br>피크에서 -6 dBFS 헤드룸을 남기세요<br>체인은 유니티 게인으로 동작시켜야 합니다<br>체인이 있을 때 더 좋게 들린다면 올바른 방향입니다",
        question: "믹싱 전에 마스터 체인을 구성하는 이유는?",
        options: ["볼륨을 올리려고", "최종 맥락에서 믹스를 듣기 위해", "필요 없다"],
        correct: 1,
        solution: "마스터 체인이 성격과 글루를 정합니다<br>마지막에 추가하는 것이 아니라 통해가며 믹싱합니다<br>유니티 게인과 -6 dBFS 여유를 유지하세요"
      },
      {
        title: "버스 글루 컴프레서",
        body: "글루 컴프레서는 요소들을 하나로 묶어줍니다<br>Ratio 2:1, 어택 10-30 ms, 릴리즈 auto 또는 100-300 ms<br>게인 리덕션은 피크에서 1-2 dB만, 그 이상은 불필요<br><br>느린 어택은 킥 트랜지언트를 통과시킵니다<br>오토 릴리즈는 템포에 맞춰 숨을 쉽니다<br>미터 바늘이 6 dB에 머문다면 다이내믹스는 죽은 것입니다",
        question: "글루 컴프레서의 게인 리덕션은 얼마?",
        options: ["6-8 dB", "1-2 dB", "12 dB"],
        correct: 1,
        solution: "Ratio 2:1, 어택 10-30 ms, 릴리즈 auto<br>글루에는 1-2 dB이면 충분합니다<br>그 이상은 트랜지언트와 생동감을 잃습니다"
      },
      {
        title: "마스터 버스 EQ",
        body: "마스터에서는 넓은 움직임만: Q 0.5-0.7의 셸프와 벨<br>톤 밸런스에는 ±1-2 dB이면 충분합니다<br>마스터에서 좁게 자르면 믹스 전체가 망가집니다<br><br>공기감이 부족하면 — 10 kHz부터 +1 dB 셸프<br>탁하면 — 120 Hz 아래에서 -1.5 dB 셸프<br>한 트랙의 문제는 그 트랙에서 고치고 마스터에서 고치지 마세요",
        question: "마스터 버스에 적절한 EQ는?",
        options: ["Q 10의 좁은 컷", "±1-2 dB의 넓은 셸프", "레퍼런스 커브의 정확한 복사"],
        correct: 1,
        solution: "넓은 필터만: Q 0.5-0.7, ±1-2 dB<br>정밀 처리는 트랙과 그룹에서<br>마스터는 믹스 전체를 바꿉니다"
      },
      {
        title: "마스터 체인 순서",
        body: "작업 순서: EQ → 컴프레서 → 새추레이션 → 리미터 → 미터<br>보정 EQ는 압축 전에 불필요한 성분을 제거합니다<br>컴프레서는 묶어주고 새추레이션은 밀도를 더합니다<br><br>리미터는 볼륨 확인용으로만 사용합니다<br>마스터링에 넘기기 전에 바이패스합니다<br>LUFS와 True Peak 미터는 항상 마지막입니다",
        question: "믹싱 중 리미터의 위치는?",
        options: ["체인 처음", "마지막에, 볼륨 확인용으로만", "모든 트랙에"],
        correct: 1,
        solution: "EQ → 컴프 → 새추레이션 → 리미터 → 미터<br>리미터는 레퍼런스와의 비교용입니다<br>마스터링 전에 바이패스합니다"
      },
      {
        title: "체인을 통과하는 레퍼런스",
        body: "레퍼런스는 같은 마스터 체인을 통과해야 합니다<br>그렇지 않으면 비교할 수 없는 것을 비교하게 됩니다<br>LUFS로 0.5 LU 이내의 정밀도로 볼륨을 맞추세요<br><br>15-20분마다 전환하세요<br>밸런스, 밀도, 폭, 공기감을 들으세요<br>레퍼런스가 체인을 우회하면 비교는 거짓이 됩니다",
        question: "탑다운에서 레퍼런스 비교 방법은?",
        options: ["마스터 체인을 우회해서", "같은 체인과 같은 볼륨으로", "맨 마지막에만"],
        correct: 1,
        solution: "레퍼런스와 믹스가 하나의 체인을 통과합니다<br>LUFS 레벨 매칭은 필수입니다<br>15-20분마다 비교하세요"
      },
      {
        title: "그룹과 버스",
        body: "믹스를 3-5개 그룹으로 나누세요: 드럼, 보컬, 음악, FX<br>각 그룹은 페이더 하나와 전용 처리를 가집니다<br>드럼은 드럼 버스에서, 보컬은 보컬 버스에서 묶입니다<br><br>그룹은 마스터가 못 고치는 것을 해결합니다<br>예를 들어 드럼 밀도나 보컬 밝기<br>페이더가 적을수록 그림이 선명해집니다",
        question: "보통 몇 개 그룹이면 충분한가요?",
        options: ["트랙마다 그룹 하나", "3-5개 그룹", "전체에 그룹 하나"],
        correct: 1,
        solution: "드럼, 보컬, 음악, FX — 3-5개 버스<br>그룹 하나 = 페이더 하나와 전용 처리<br>마스터가 못 고치는 것을 그룹이 고칩니다"
      },
      {
        title: "그룹으로 밸런스",
        body: "먼저 3-5개 그룹 페이더로 밸런스를 잡으세요<br>이것으로 10-15분에 믹스의 약 80%가 결정됩니다<br>보컬은 앞, 드럼은 저역을 받치고, 음악이 중역을 채웁니다<br><br>음악적으로 들릴 때까지 그룹을 움직이세요<br>그다음에 개별 트랙으로 내려가세요<br>그룹 밸런스가 안 되면 트랙도 구할 수 없습니다",
        question: "그룹 밸런스가 주는 것은?",
        options: ["없음, 트랙이 결정한다", "10-15분에 믹스의 약 80%", "전체 볼륨만"],
        correct: 1,
        solution: "3-5개 페이더가 믹스의 토대입니다<br>먼저 그룹의 음악적 밸런스<br>트랙은 이후의 지점 수정입니다"
      },
      {
        title: "트랙으로 내려가기",
        body: "트랙에는 구체적인 과제가 있을 때만 내려갑니다<br>「기타가 2 kHz에서 보컬을 마스킹한다」 — 기타에서 고치세요<br>이 단계에서 솔로 작업은 절대 하지 마세요<br><br>그룹 레벨에서 문제가 사라졌다면 트랙은 건드리지 마세요<br>대개 EQ 하나와 컴프 하나면 충분합니다<br>불필요한 플러그인마다 음악에서 멀어집니다",
        question: "개별 트랙에 가는 시점은?",
        options: ["그룹보다 먼저 바로", "맥락에서 구체적 문제가 들릴 때", "모든 트랙을 순서대로 솔로로"],
        correct: 1,
        solution: "믹스에서 들린 구체적 과제만 처리합니다<br>솔로가 아닌 맥락에서 작업하세요<br>그룹이 이미 해결했다면 트랙은 그대로 두세요"
      },
      {
        title: "리미터와 True Peak",
        body: "믹싱 중 리미터는 측정 도구이며 목표가 아닙니다<br>마스터링에서 믹스가 어떻게 동작할지 보여줍니다<br>intersample 피크를 피하려면 ceiling을 -1 dBTP로 설정하세요<br><br>믹싱 단계에서 -9 LUFS를 좇지 마세요<br>마스터링이 작업할 공간을 남기세요<br>최종 렌더는 리미터 없이, -6 dB 여유를 두고",
        question: "확인용 리미터의 ceiling은?",
        options: ["0 dBTP", "-1 dBTP", "-12 dBTP"],
        correct: 1,
        solution: "-1 dBTP ceiling이 intersample 피크를 막습니다<br>리미터는 비교용이지 최종 볼륨용이 아닙니다<br>리미터 없이 -6 dB 여유를 두고 렌더하세요"
      },
      {
        title: "탑다운 체크리스트",
        body: `믹싱 전에 체크리스트를 확인하세요<br>${M06_CHK}마스터 체인 구성, 유니티 게인<br>${M06_CHK}레퍼런스가 같은 체인을 통과<br>${M06_CHK}3-5개 그룹 생성<br>${M06_CHK}그룹 밸런스 설정<br>${M06_CHK}트랙은 맥락에서 지점 수정만<br><br>이 20분이 몇 시간을 절약합니다`,
        question: "탑다운 체크리스트에서 첫 번째는?",
        options: ["각 트랙 처리", "마스터 체인과 그것을 통과하는 레퍼런스", "리미터 최대"],
        correct: 1,
        solution: "마스터 체인 → 레퍼런스 → 그룹 → 밸런스 → 트랙<br>유니티 게인과 -6 dBFS 여유<br>플러그인 수보다 순서가 중요합니다"
      },
      {
        title: "흔한 실수",
        body: "실수 #1: 솔로 작업 — 맥락을 잃습니다<br>실수 #2: 마스터에서 좁은 EQ — 믹스 전체를 망칩니다<br>실수 #3: 버스에서 6 dB 게인 리덕션 — 다이내믹스를 죽입니다<br><br>실수 #4: 밸런스 전에 볼륨을 좇기<br>실수 #5: 최종 렌더에 리미터를 남기기<br>실수 #6: 첫 밸런스 전에 40트랙 처리",
        question: "탑다운에서 가장 흔한 실수는?",
        options: ["그룹이 너무 적음", "솔로 작업과 마스터의 좁은 EQ", "레퍼런스가 너무 조용함"],
        correct: 1,
        solution: "솔로로 작업하지 말고 마스터에서 좁게 자르지 마세요<br>게인 리덕션은 1-2 dB로 유지하세요<br>먼저 밸런스, 그다음 볼륨입니다"
      }
    ]
  }
};

// ============================================
// ЭКСПОРТНЫЕ ФУНКЦИИ ДЛЯ УНИВЕРСАЛЬНОГО ШАБЛОНА
// ============================================

function getModule06Meta(lang) {
  return MODULE06_DATA[lang] || MODULE06_DATA.ru;
}

function getModule06Cards(lang) {
  const data = MODULE06_DATA[lang] || MODULE06_DATA.ru;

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
      visual: M06_VISUALS[idx],
      question: card.question,
      options: indexedOptions.map(o => o.text),
      correct: newCorrectIndex,
      solution: card.solution
    };
  });
}