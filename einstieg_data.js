/* Тренажёр входа ФБ «Im Team wird über [ ] in Sachen [ ] gestritten» — данные v2.1 (27.12.2026: переводы заданий, «Mich ärgert …», блок 6).
   Источник: Forumsbeitrag und Beschwerde (Stand 12.12.2026), Alle Information (08.12.2026), B2_Statistik (12.12.2026).
   Собрано build.js из src/themen.js — руками не править. */
const DATA_VERSION = "2.1";
const GRUPPEN = [
 {
  "id": "G",
  "zone": "g",
  "titel": "🟢 ЗЕЛЁНАЯ — бери смело",
  "text": "Шаблон целиком: блок 4 — вставка своего сектора, пример 5а, блок 6 — одна из 4 вставок, блоки 8–9 — «плюсов нет»."
 },
 {
  "id": "G-T",
  "zone": "g",
  "titel": "ВРЕМЯ — суббота, вечера, выходные, курсы, на связи",
  "text": "Блок 4: Каркас 1 «von den Mitarbeitern viel Freizeit …» или Каркас 2 zeitliche · блок 6: der Verlust unserer Freizeit (если в блоке 4 уже есть Freizeit → der zusätzliche Stress)."
 },
 {
  "id": "G-G",
  "zone": "g",
  "titel": "ДЕНЬГИ — платим сами",
  "text": "Блок 4: Каркас 1 «… die die Mitarbeiter selbst aufbringen müssten» или Каркас 2 finanzielle · блок 6: der hohe Preis."
 },
 {
  "id": "G-F",
  "zone": "g",
  "titel": "СВОБОДА — запреты, контроль, правила",
  "text": "Блок 4: Каркас 1 strenge Kontrollen или Каркас 2 psychische · блок 6: die strenge Kontrolle (если в блоке 4 уже есть Kontrollen → der zusätzliche Stress) · пример можно 5б-3."
 },
 {
  "id": "G-P",
  "zone": "g",
  "titel": "ФИРМА ТРАТИТ И ПЕРЕСТРАИВАЕТ — курсы, переезд, офис, онлайн",
  "text": "Блок 4: Каркас 1 ★ (или Umstellung / Schulungen / Geduld) · блок 6: der zusätzliche Stress."
 },
 {
  "id": "G-S",
  "zone": "g",
  "titel": "ФИРМА УРЕЗАЕТ — всё на нас",
  "text": "Блок 4: Каркас 2 (zusätzliche … Belastung) · блок 6: вставка по смыслу, смотри в карточке."
 },
 {
  "id": "Y",
  "zone": "y",
  "titel": "🟡 ЖЁЛТАЯ — бери, но одно место меняешь",
  "text": "Шаблон подходит, но в одном блоке ставишь особый вариант — какой, написано у группы."
 },
 {
  "id": "Y1",
  "zone": "y",
  "titel": "НЕСПРАВЕДЛИВО — одним можно, другим нет",
  "text": "Меняешь блок 4 → Каркас 3: «Diese Regelung benachteiligt viele Kollegen und ist ungerecht.»"
 },
 {
  "id": "Y2",
  "zone": "y",
  "titel": "ПОДАРОК ФИРМЫ ЗА НАШ СЧЁТ",
  "text": "Блок 6: der hohe Preis. Меняешь блоки 8–9 → можно запасные: плюс «moderner Arbeitgeber» + «Trotz dieses Vorteils …»."
 },
 {
  "id": "Y3",
  "zone": "y",
  "titel": "СОБЫТИЕ, АКЦИЯ, СБОР ДЕНЕГ",
  "text": "Меняешь блок 5 → не 5а, а 5б-1 «… gab es letztes Jahr eine ganz ähnliche Aktion / Feier: …» (сбор денег — 5б-2)."
 },
 {
  "id": "Y4",
  "zone": "y",
  "titel": "ПОЛЕЗНАЯ ЦЕЛЬ — экология, здоровье",
  "text": "Меняешь блок 5 → 5б-3 («… und fühlten sich bevormundet») · хвост блока 2 можно «… ziemlich skeptisch.» (без darüber)."
 },
 {
  "id": "R",
  "zone": "r",
  "titel": "🔴 КРАСНАЯ — бери вторую тему из пары",
  "text": "«Против» здесь звучит странно или опасно. Учить вход всё равно полезно — для тренировки."
 },
 {
  "id": "R1",
  "zone": "r",
  "titel": "ФИРМА ДАРИТ",
  "text": "Против подарка спорить нелогично."
 },
 {
  "id": "R2",
  "zone": "r",
  "titel": "ОБМЕН «одно на другое»",
  "text": "Нейтральная замена — минусов почти нет."
 },
 {
  "id": "R3",
  "zone": "r",
  "titel": "БЕЗОПАСНОСТЬ, ГИГИЕНА, ЗДОРОВЬЕ",
  "text": "Спорить против — риск по содержанию."
 },
 {
  "id": "R4",
  "zone": "r",
  "titel": "ДОБРОВОЛЬНО, КОНКУРС, ЗАЩИТА ДАННЫХ",
  "text": "Нечего оспаривать."
 }
];
const THEMEN = [
 {
  "id": "zusatz",
  "ex": [
   "010301",
   "010401"
  ],
  "de": "Zusätzliche Aufgaben",
  "ru": "больше задач — новых не нанимают",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} ab sofort {u:zusätzliche} {s:Aufgaben} {u:übernehmen}, da es zu wenige Bewerbungen auf frei gewordene Stellen gibt.",
  "g": "G-S",
  "u": "die Erhöhung",
  "ua": [
   "die Pflicht"
  ],
  "uw": "«zusätzliche / mehr Aufgaben» → больше → die Erhöhung (или: sollen … übernehmen → die Pflicht)",
  "s": "Arbeitsbelastung",
  "st": "E",
  "sa": [],
  "sw": "Aufgaben → что это для нас? нагрузка → Arbeit + Belastung",
  "sru": "рабочей нагрузки",
  "note": "",
  "comp": false,
  "uRu": "о повышении",
  "uEigen": true,
  "n": 25,
  "n26": 20,
  "paare": [
   "010301",
   "010401"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} с этого момента {u:взять на себя дополнительные} {s:задачи}, так как на освободившиеся места приходит слишком мало заявок.",
  "ae": {
   "sub": "wir",
   "mid": "noch mehr Aufgaben übernehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны брать на себя ещё больше задач",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "krank",
  "ex": [
   "010301",
   "010401"
  ],
  "de": "Ärztliche Krankmeldung",
  "ru": "больничный с первого дня",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} im Krankheitsfall ab dem ersten Tag eine ärztliche {s:Krankmeldung} {u:vorlegen}. Andernfalls gelten die Tage als Fehlzeit.",
  "g": "G-F",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … vorlegen → обязаны → die Pflicht",
  "s": "Krankmeldung",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании — берёшь одно",
  "sru": "больничного",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 25,
  "n26": 20,
  "paare": [
   "010301",
   "010401"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в случае болезни уже с первого дня {u:предоставлять} {s:справку от врача о нетрудоспособности}. Иначе эти дни считаются прогулом.",
  "ae": {
   "sub": "wir",
   "mid": "schon am ersten Tag eine Krankmeldung vorlegen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны предоставлять больничный уже в первый день",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "jobticket",
  "ex": [
   "010321",
   "010421"
  ],
  "de": "Jobticket",
  "ru": "проездной — плата из зарплаты",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} ein {s:Jobticket} für das gesamte Netz der öffentlichen Verkehrsmittel bekommen, das auch privat genutzt werden kann. {u:Dafür} wird eine monatliche {u:Gebühr} vom Gehalt {u:abgezogen}.",
  "g": "Y2",
  "u": "die Änderung",
  "ua": [
   "? die Einführung"
  ],
  "uw": "новое правило: плата из зарплаты → die Änderung",
  "s": "Jobticket",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "проездного",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 27,
  "n26": 17,
  "paare": [
   "010321",
   "010421"
  ],
  "tru": "Все сотрудники {u:должны} получить {s:проездной} на всю сеть общественного транспорта, которым можно пользоваться и в личных целях. {u:За это} из зарплаты {u:вычитается} ежемесячная {u:плата}.",
  "ae": {
   "sub": "wir",
   "mid": "das Jobticket mit unserem Gehalt bezahlen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны оплачивать проездной из своей зарплаты",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "zeitmgmt",
  "ex": [
   "010321",
   "010421",
   "020301"
  ],
  "de": "Workshop zum Zeitmanagement",
  "ru": "обязательный семинар по тайм-менеджменту",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} an einem {s:Workshop} zum {s:Zeitmanagement} {u:teilnehmen}, um ihre Arbeitsabläufe effizienter gestalten zu können.",
  "g": "G-P",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … teilnehmen → обязаны → die Pflicht",
  "s": "Weiterbildung",
  "st": "E",
  "sa": [
   "Zeitmanagement"
  ],
  "sw": "Workshop = вид обучения → обобщаешь: Weiterbildung (можно и Zeitmanagement из задания)",
  "sru": "повышения квалификации",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 49,
  "n26": 34,
  "paare": [
   "010321",
   "010421",
   "020301"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} {u:принять участие} в {s:семинаре} по {s:тайм-менеджменту}, чтобы эффективнее организовывать свои рабочие процессы.",
  "ae": {
   "sub": "wir",
   "mid": "an einem Workshop teilnehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны участвовать в семинаре",
   "skip": true
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "handy_pause",
  "ex": [
   "020201",
   "020321",
   "080221"
  ],
  "de": "Privathandy nur in den Pausen",
  "ru": "личный телефон — только в перерывах",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter der Firma {u:sollen} ihre {s:Mobiltelefone} während der Arbeitszeit im Aufenthaltsraum {u:aufbewahren}. {s:Privathandys} sind {u:nur} in den Pausen {u:gestattet}.",
  "g": "G-F",
  "u": "die Änderung",
  "ua": [
   "? das Verbot"
  ],
  "uw": "раньше можно было, теперь только в перерывах → die Änderung",
  "s": "Handynutzung",
  "st": "Z",
  "sa": [],
  "sw": "Handy + Nutzung (пользование) → Handynutzung",
  "sru": "пользования телефоном",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 28,
  "n26": 16,
  "paare": [
   "020201",
   "020321"
  ],
  "tru": "Все сотрудники фирмы {u:должны} в рабочее время {u:хранить} свои {s:мобильные телефоны} в комнате отдыха. {s:Личные телефоны} {u:разрешены только} в перерывах.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Handys nur noch in den Pausen benutzen",
   "vb": "dürfen",
   "post": "",
   "ru": "нам можно пользоваться телефонами только в перерывах",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "urlaub_eltern",
  "ex": [
   "020201"
  ],
  "de": "Urlaubsplanung: Sommer nur für Eltern",
  "ru": "летний отпуск — только родителям школьников",
  "txt": "Die Mitarbeiter {u:sollen} ihren {s:Urlaub} {s:planen}: In den Sommerferien {u:sollen} {u:nur} Mitarbeiter mit schulpflichtigen Kindern Urlaub bekommen. Mitarbeiter ohne Kinder {u:müssen} zu anderen Zeiten Urlaub machen.",
  "g": "Y1",
  "u": "die Änderung",
  "ua": [],
  "uw": "новое правило отпусков → die Änderung",
  "s": "Urlaubsplanung",
  "st": "Z",
  "sa": [
   "Urlaub"
  ],
  "sw": "Urlaub + planen → Urlaubsplanung",
  "sru": "планирования отпуска",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 4,
  "n26": 0,
  "paare": [
   "020201"
  ],
  "tru": "Сотрудники {u:должны} {s:планировать} свой {s:отпуск}: в летние каникулы отпуск {u:должны} получать {u:только} сотрудники с детьми школьного возраста. Сотрудники без детей {u:обязаны} брать отпуск в другое время.",
  "ae": {
   "sub": "Kollegen ohne Kinder",
   "mid": "im Sommer keinen Urlaub mehr",
   "vb": "bekommen",
   "post": "",
   "ru": "коллеги без детей больше не получают отпуск летом",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "keine_ueberst",
  "ex": [
   "020301",
   "200230"
  ],
  "de": "Keine Überstunden",
  "ru": "сверхурочные запрещены — компьютер сам выключает",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} {u:keine} {s:Überstunden} leisten. Zur Durchsetzung dieser Maßnahme wird man nach acht Arbeitsstunden automatisch aus dem Computersystem abgemeldet.",
  "g": "G-F",
  "u": "die Änderung",
  "ua": [
   "? die Abschaffung"
  ],
  "uw": "сверхурочные отменяют → die Änderung",
  "s": "Überstunden",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "сверхурочных",
  "note": "Довод: автоматическое выключение = контроль (Каркас 1 strenge Kontrollen), работа остаётся несделанной.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 24,
  "n26": 19,
  "paare": [
   "020301"
  ],
  "tru": "Все сотрудники вашей фирмы {u:не должны} работать {s:сверхурочно}. Чтобы обеспечить соблюдение этой меры, через восемь рабочих часов человека автоматически отключают от компьютерной системы.",
  "ae": {
   "sub": "wir",
   "mid": "keine Überstunden mehr machen",
   "vb": "dürfen",
   "post": "",
   "ru": "нам больше нельзя работать сверхурочно",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "ueberst_unbezahlt",
  "ex": [
   "020321"
  ],
  "de": "Überstunden ohne Bezahlung",
  "ru": "сверхурочные без оплаты",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} bereit sein, {s:Überstunden} zu {u:leisten}. Diese werden {u:nicht} extra {u:bezahlt}, sondern sind mit dem übertariflichen Gehalt ausgeglichen.",
  "g": "G-G",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … leisten → обязаны → die Pflicht",
  "s": "Überstunden",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "сверхурочных",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 24,
  "n26": 16,
  "paare": [
   "020321"
  ],
  "tru": "Все сотрудники {u:должны} быть готовы {u:работать} {s:сверхурочно}. Эти часы отдельно {u:не оплачиваются}, а считаются покрытыми зарплатой выше тарифа.",
  "ae": {
   "sub": "wir",
   "mid": "Überstunden ohne Bezahlung machen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны работать сверхурочно без оплаты",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "wb_2x",
  "ex": [
   "030201",
   "030321"
  ],
  "de": "Weiterbildung zweimal pro Jahr",
  "ru": "обучение 2 раза в год после работы / в выходные",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:müssen} mindestens zweimal pro Jahr nach der Arbeitszeit eine {s:Weiterbildung} {u:machen}. Die Firma unterstützt Sie dabei und bezahlt einen Zuschlag von 50 Euro.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "müssen … machen → обязаны → die Pflicht",
  "s": "Weiterbildung",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "повышения квалификации",
  "note": "В 030201 то же самое, но в выходные.",
  "comp": true,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 15,
  "n26": 0,
  "paare": [
   "030201",
   "030321"
  ],
  "tru": "Все сотрудники вашей фирмы {u:обязаны} минимум два раза в год после рабочего дня {u:проходить} {s:повышение квалификации}. Фирма поддерживает вас в этом и доплачивает 50 евро.",
  "ae": {
   "sub": "wir",
   "mid": "nach Feierabend eine Weiterbildung machen",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны проходить обучение после работы",
   "skip": true
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "parken_50",
  "ex": [
   "030201"
  ],
  "de": "Parkplatz: 50 Euro Gebühr",
  "ru": "парковка платная, зато бесплатный проездной",
  "txt": "Ihre Firma möchte für alle Mitarbeitenden ein kostenloses Jobticket für die Fahrten mit dem ÖPNV einführen. Dafür {u:soll} das {s:Parken} auf dem Firmenparkplatz in Zukunft {u:Geld kosten}.",
  "g": "G-G",
  "u": "die Änderung",
  "ua": [
   "die Erhöhung",
   "? die Einführung"
  ],
  "uw": "парковка была бесплатной, теперь платная → die Änderung (die Erhöhung — если раньше уже платили)",
  "s": "Parkkosten",
  "st": "Z",
  "sa": [
   "Parkplätze"
  ],
  "sw": "Parken + Kosten → Parkkosten",
  "sru": "расходов на парковку",
  "note": "",
  "comp": true,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 6,
  "n26": 0,
  "paare": [
   "030201"
  ],
  "tru": "Ваша фирма хочет ввести для всех сотрудников бесплатный проездной для поездок на общественном транспорте. За это {s:парковка} на стоянке фирмы в будущем {u:должна стоить денег}.",
  "ae": {
   "sub": "wir",
   "mid": "für das Parken 50 Euro bezahlen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны платить за парковку 50 евро",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "chat",
  "ex": [
   "030301",
   "130301"
  ],
  "de": "Chat einrichten",
  "ru": "завести рабочий чат",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} einen {s:Chat} {u:einrichten}, um Probleme während der Arbeit oder in den Pausen schnell zu lösen.",
  "g": "G-P",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … einrichten → обязаны → die Pflicht",
  "s": "Kommunikation",
  "st": "E",
  "sa": [
   "Firmenchat"
  ],
  "sw": "чат = общение → обобщаешь: Kommunikation",
  "sru": "общения",
  "note": "Довод: «и в перерывах» → всегда на связи (Каркас 2 psychische Belastung).",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 14,
  "n26": 7,
  "paare": [
   "030301",
   "130301"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} {u:завести} {s:чат}, чтобы быстро решать проблемы во время работы или в перерывах.",
  "ae": {
   "sub": "wir",
   "mid": "auch in den Pausen im Chat Probleme lösen",
   "vb": "sollen",
   "post": "",
   "ru": "мы даже в перерывах должны решать проблемы в чате",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "parken_kunden",
  "ex": [
   "030301",
   "030302"
  ],
  "de": "Parken nur für Kunden",
  "ru": "парковка только для клиентов",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:dürfen} {u:nicht mehr} ihre Autos auf dem Firmengelände {s:parken}. Das Parken ist jetzt {u:nur noch} für Kunden. Das Unternehmen übernimmt nur noch die Kosten für den öffentlichen Nahverkehr.",
  "g": "G-G",
  "u": "die Änderung",
  "ua": [
   "? die Streichung"
  ],
  "uw": "dürfen nicht mehr → правило меняют → die Änderung",
  "s": "Parkplätze",
  "st": "Z",
  "sa": [],
  "sw": "parken → места для парковки → Parkplätze",
  "sru": "парковочных мест",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 24,
  "n26": 17,
  "paare": [
   "030301",
   "030302"
  ],
  "tru": "Всем сотрудникам вашей фирмы {u:больше нельзя} {s:парковать} свои машины на территории фирмы. Парковка теперь {u:только} для клиентов. Компания оплачивает только проезд на общественном транспорте.",
  "ae": {
   "sub": "wir",
   "mid": "nicht mehr auf dem Firmengelände parken",
   "vb": "dürfen",
   "post": "",
   "ru": "нам больше нельзя парковаться на территории фирмы",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "umzug",
  "ex": [
   "030302",
   "040301"
  ],
  "de": "Firmenumzug",
  "ru": "переезд фирмы в другой город",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:müssen} {u:umziehen}, weil das Unternehmen {u:in eine andere Stadt} zieht. Die Kosten für den {s:Umzug} werden erstattet.",
  "g": "G-P",
  "u": "die Änderung",
  "ua": [
   "die Pflicht"
  ],
  "uw": "меняется место фирмы → die Änderung (müssen umziehen → можно и die Pflicht)",
  "s": "Standort",
  "st": "E",
  "sa": [
   "Umzug"
  ],
  "sw": "другой город = другое место фирмы → Standort (Umzug есть в задании — тоже можно)",
  "sru": "местонахождения фирмы",
  "note": "В 040301: фирма даёт ещё дни отпуска.",
  "comp": true,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 43,
  "n26": 35,
  "paare": [
   "030302",
   "040301"
  ],
  "tru": "Все сотрудники вашей фирмы {u:обязаны} {u:переехать}, потому что компания перебирается {u:в другой город}. Расходы на {s:переезд} возмещаются.",
  "ae": {
   "sub": "wir",
   "mid": "mit der Firma in eine andere Stadt umziehen",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны переезжать с фирмой в другой город",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "fitness15",
  "ex": [
   "030321",
   "030421",
   "030422"
  ],
  "de": "Fitnessstudio: 15 Euro im Monat",
  "ru": "фитнес-зал на работе: 15 € в месяц из зарплаты",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} die Möglichkeit haben, das neue {s:Fitnessstudio} am Arbeitsplatz während der Pausen zu nutzen. {u:Dafür} wird eine {u:Gebühr} von 15 Euro pro Monat direkt vom Gehalt {u:abgezogen}.",
  "g": "Y2",
  "u": "die Änderung",
  "ua": [
   "? die Einführung"
  ],
  "uw": "новое правило: плата из зарплаты → die Änderung",
  "s": "Fitnessstudio",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "фитнес-зала",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 19,
  "n26": 10,
  "paare": [
   "030321",
   "030421"
  ],
  "tru": "Все сотрудники {u:должны} получить возможность в перерывах пользоваться новым {s:фитнес-залом} на работе. {u:За это} прямо из зарплаты {u:вычитается} {u:плата} 15 евро в месяц.",
  "ae": {
   "sub": "wir",
   "mid": "jeden Monat 15 Euro für das Fitnessstudio bezahlen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны каждый месяц платить 15 евро за фитнес-зал",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "fitness35",
  "ex": [
   "040301"
  ],
  "de": "Fitnessstudio statt 35 Euro Gehalt",
  "ru": "фитнес — за счёт 35 € зарплаты",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} 35 Euro {u:weniger} {s:Gehalt} bekommen. Dafür bezahlt die Firma die Mitgliedschaft im Fitnessstudio.",
  "g": "Y2",
  "u": "die Senkung",
  "ua": [
   "die Änderung"
  ],
  "uw": "weniger Gehalt → меньше → die Senkung",
  "s": "Gehalt",
  "st": "A",
  "sa": [
   "Fitnessstudio"
  ],
  "sw": "слово есть в задании",
  "sru": "зарплаты",
  "note": "",
  "comp": false,
  "uRu": "о снижении",
  "uEigen": true,
  "n": 24,
  "n26": 19,
  "paare": [
   "040301"
  ],
  "tru": "Все сотрудники {u:должны} получать на 35 евро {u:меньше} {s:зарплаты}. За это фирма оплачивает абонемент в фитнес-зал.",
  "ae": {
   "sub": "wir",
   "mid": "35 Euro weniger Gehalt bekommen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны получать на 35 евро меньше зарплаты",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "erreichbar",
  "ex": [
   "030421",
   "030422"
  ],
  "de": "Betriebliche Erreichbarkeitsregelung",
  "ru": "из-за заказа — 2 месяца на связи и в выходные",
  "txt": "Wegen eines großen Auftrags {u:müssen} alle Mitarbeitenden zwei Monate lang auch am Wochenende telefonisch {s:erreichbar} {u:sein}. Danach erhalten sie jedoch zwei freie Tage.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "müssen … erreichbar sein → обязаны → die Pflicht",
  "s": "Erreichbarkeit",
  "st": "Z",
  "sa": [],
  "sw": "erreichbar (прил.) → Erreichbarkeit (сущ., -keit)",
  "sru": "доступности",
  "note": "",
  "comp": true,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 10,
  "n26": 10,
  "paare": [
   "030421"
  ],
  "tru": "Из-за большого заказа все сотрудники {u:обязаны} два месяца {u:быть} {s:на связи} по телефону и в выходные. Зато потом они получат два свободных дня.",
  "ae": {
   "sub": "wir",
   "mid": "auch am Wochenende erreichbar sein",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны быть на связи и в выходные",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "fruehstueck",
  "ex": [
   "040201"
  ],
  "de": "Keine Frühstückspause",
  "ru": "без перерыва на завтрак, зато обед длиннее",
  "txt": "Die 15-minütige {s:Frühstückspause} {u:fällt weg}. {u:Dafür} wird die {s:Mittagspause} von 45 Minuten auf eine Stunde am Stück {u:verlängert}.",
  "g": "R2",
  "u": "die Änderung",
  "ua": [],
  "uw": "одно убирают, другое удлиняют → die Änderung",
  "s": "Pausen",
  "st": "Z",
  "sa": [],
  "sw": "Frühstückspause + Mittagspause → общее: Pausen",
  "sru": "перерывов",
  "note": "Обмен одного на другое — «против» не напишешь. Бери вторую тему.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 3,
  "n26": 0,
  "paare": [
   "040201"
  ],
  "tru": "15-минутный {s:перерыв на завтрак} {u:отменяется}. {u:Вместо этого} {s:обеденный перерыв} {u:продлевается} с 45 минут до одного часа подряд."
 },
 {
  "id": "vegan",
  "ex": [
   "040201"
  ],
  "de": "Nur vegetarisches Menü, dafür teurer",
  "ru": "в столовой только вегетарианское и дороже",
  "txt": "Alle Mitarbeitenden in Ihrer Firma {u:sollen} in der {s:Kantine} {u:nur noch} zwischen fleischlosen {s:Gerichten} wählen können. Alles soll Bioqualität haben und dafür {u:etwas mehr kosten}.",
  "g": "Y4",
  "u": "die Änderung",
  "ua": [],
  "uw": "nur noch fleischlos → меняют меню → die Änderung",
  "s": "Ernährung",
  "st": "E",
  "sa": [
   "Kantinenessen"
  ],
  "sw": "еда в столовой = питание → Ernährung (пример корректора); Kantine + Essen → Kantinenessen",
  "sru": "питания",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 3,
  "n26": 0,
  "paare": [
   "040201"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в {s:столовой} выбирать {u:только} из {s:блюд} без мяса. Всё должно быть качества «био» и поэтому {u:стоить немного дороже}.",
  "ae": {
   "sub": "es",
   "mid": "in der Kantine kein Fleisch mehr",
   "vb": "gibt",
   "post": "",
   "ru": "в столовой больше нет мяса",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "weihnachten_reise",
  "ex": [
   "040321"
  ],
  "de": "Wochenendreise statt Weihnachtsferien",
  "ru": "вместо рождественских каникул — поездка с фирмой",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} zukünftig {u:auf} die {s:Weihnachtsferien} {u:verzichten}. {u:Stattdessen} lädt das Unternehmen sie mit ihren Familien zu einer gemeinsamen Wochenendreise ein.",
  "g": "Y3",
  "u": "die Änderung",
  "ua": [],
  "uw": "statt / verzichten → одно меняют на другое → die Änderung",
  "s": "Weihnachtsferien",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "рождественских каникул",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 21,
  "n26": 13,
  "paare": [
   "040321"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в будущем {u:отказаться от} {s:рождественских каникул}. {u:Вместо этого} компания приглашает их с семьями в совместную поездку на выходные.",
  "ae": {
   "sub": "wir",
   "mid": "auf unsere Weihnachtsferien verzichten",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны отказаться от своих рождественских каникул",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "handy_chefs",
  "ex": [
   "040321"
  ],
  "de": "Handyverbot — nicht für Chefs",
  "ru": "личные телефоны запрещены, но не начальству",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:dürfen} während der Arbeitszeit ihre privaten {s:Handys} {u:nicht mehr} {s:benutzen}. Diese Regelung gilt nicht für leitende Angestellte.",
  "g": "Y1",
  "u": "die Änderung",
  "ua": [
   "? das Verbot"
  ],
  "uw": "dürfen nicht mehr → правило меняют → die Änderung",
  "s": "Handynutzung",
  "st": "Z",
  "sa": [],
  "sw": "Handys benutzen → Handy + Nutzung → Handynutzung",
  "sru": "пользования телефоном",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 21,
  "n26": 13,
  "paare": [
   "040321"
  ],
  "tru": "Всем сотрудникам вашей фирмы в рабочее время {u:больше нельзя} {s:пользоваться} личными {s:телефонами}. На руководителей это правило не распространяется.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Handys nicht mehr benutzen",
   "vb": "dürfen",
   "post": ", die Chefs aber schon",
   "ru": "нам больше нельзя пользоваться телефонами, а начальству можно",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "grossraum",
  "ex": [
   "050201"
  ],
  "de": "Großraumbüro",
  "ru": "опен-спейс вместо кабинетов",
  "txt": "Alle Mitarbeitenden in Ihrer Firma {u:sollen} zukünftig gemeinsam in einem {s:Großraumbüro} arbeiten. {s:Einzelbüros} wird es {u:nicht mehr} geben.",
  "g": "G-P",
  "u": "die Änderung",
  "ua": [],
  "uw": "кабинеты убирают → die Änderung",
  "s": "Büroräume",
  "st": "E",
  "sa": [
   "Großraumbüro"
  ],
  "sw": "Großraumbüro / Einzelbüros → общее: Büroräume",
  "sru": "офисных помещений",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 5,
  "n26": 0,
  "paare": [
   "050201"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в будущем вместе работать в {s:опен-спейсе}. {s:Отдельных кабинетов} {u:больше не} будет.",
  "ae": {
   "sub": "wir",
   "mid": "alle zusammen in einem Großraumbüro arbeiten",
   "vb": "sollen",
   "post": "",
   "ru": "мы все вместе должны работать в одном опен-спейсе",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "mda",
  "ex": [
   "050301"
  ],
  "de": "Mitarbeiter/in des Jahres",
  "ru": "«сотрудник года» с денежной премией",
  "txt": "Die Firma plant, jedes Jahr eine „Mitarbeiterin“ oder einen „Mitarbeiter des Jahres“ zu {u:wählen}. Die Gewinnerin oder der Gewinner erhält eine finanzielle {s:Belohnung}.",
  "g": "R4",
  "u": "die Änderung",
  "ua": [
   "? die Einführung"
  ],
  "uw": "новое правило → die Änderung",
  "s": "Prämien",
  "st": "E",
  "sa": [],
  "sw": "Belohnung = премия → Prämien",
  "sru": "премий",
  "note": "Конкурс с премией — против нечего сказать. Бери вторую тему (Spanischkurs).",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 17,
  "n26": 14,
  "paare": [
   "050301"
  ],
  "tru": "Фирма планирует каждый год {u:выбирать} «сотрудницу» или «сотрудника года». Победительница или победитель получает денежную {s:премию}."
 },
 {
  "id": "spanisch",
  "ex": [
   "050301"
  ],
  "de": "Spanischkurs",
  "ru": "обязательный курс испанского",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} {u:verpflichtet} werden, einen {s:Spanischkurs} zu {u:machen}, weil die Firma eine neue Niederlassung in Spanien eröffnet. Die Kursgebühren bezahlt die Firma.",
  "g": "G-P",
  "u": "die Pflicht",
  "ua": [],
  "uw": "verpflichtet → обязаны → die Pflicht",
  "s": "Sprachkurse",
  "st": "E",
  "sa": [
   "Spanischkurs"
  ],
  "sw": "Spanischkurs → обобщаешь: Sprache + Kurse → Sprachkurse",
  "sru": "языковых курсов",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": false,
  "n": 17,
  "n26": 14,
  "paare": [
   "050301"
  ],
  "tru": "Всех сотрудников вашей фирмы {u:должны} {u:обязать} {u:пройти} {s:курс испанского}, потому что фирма открывает новый филиал в Испании. Курс оплачивает фирма.",
  "ae": {
   "sub": "wir",
   "mid": "einen Spanischkurs machen",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны пройти курс испанского",
   "skip": true
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "italien",
  "ex": [
   "050321"
  ],
  "de": "Auslandseinsatz in Italien",
  "ru": "отправить коллегу на 6 месяцев в Италию",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} aus jeder Abteilung eine Kollegin oder einen Kollegen {u:auswählen}, die oder der für sechs Monate nach {s:Italien} geht, um neue Kolleginnen und Kollegen am Firmenstandort einzuarbeiten.",
  "g": "G-S",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … auswählen → обязаны → die Pflicht",
  "s": "Auslandseinsatz",
  "st": "E",
  "sa": [],
  "sw": "работа в Италии = за границей → Ausland + Einsatz → Auslandseinsatz",
  "sru": "работы за границей",
  "note": "Довод: коллега уезжает на полгода → его работа на нас (Каркас 2 zeitliche Belastung).",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 23,
  "n26": 14,
  "paare": [
   "050321"
  ],
  "tru": "Все сотрудники {u:должны} {u:выбрать} из каждого отдела одну коллегу или одного коллегу, кто на шесть месяцев поедет в {s:Италию}, чтобы ввести в курс дела новых коллег в тамошнем филиале.",
  "ae": {
   "sub": "wir",
   "mid": "einen Kollegen für sechs Monate nach Italien schicken",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны отправить коллегу на шесть месяцев в Италию",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "leih",
  "ex": [
   "050321"
  ],
  "de": "Stellenbesetzung mit Leiharbeitern",
  "ru": "вакансии — только временные работники",
  "txt": "Die Firma {u:stellt} {u:keine} festen Kolleginnen und Kollegen {u:mehr} ein. Bei Bedarf leiht sie sich {s:Mitarbeitende} von externen Firmen, um {s:Stellen} zu besetzen.",
  "g": "G-P",
  "u": "die Änderung",
  "ua": [],
  "uw": "keine … mehr → правило меняют → die Änderung",
  "s": "Personal",
  "st": "E",
  "sa": [],
  "sw": "сотрудники, вакансии → обобщаешь: Personal",
  "sru": "персонала",
  "note": "Есть образец №31 (Externe Mitarbeitende).",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 23,
  "n26": 14,
  "paare": [
   "050321"
  ],
  "tru": "Фирма {u:больше не нанимает} постоянных коллег. При необходимости она берёт {s:работников} у внешних фирм, чтобы закрыть {s:вакансии}.",
  "ae": {
   "sub": "die Firma",
   "mid": "keine festen Kollegen mehr einstellen",
   "vb": "will",
   "post": "",
   "ru": "фирма больше не хочет нанимать постоянных коллег",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "kita247",
  "ex": [
   "060201"
  ],
  "de": "Firmen-Kita rund um die Uhr",
  "ru": "детсад фирмы работает круглосуточно",
  "txt": "Für alle Mitarbeiterinnen und Mitarbeiter, die nachts arbeiten, hat die Firma eine {s:Kita} eingerichtet, die {u:rund um die Uhr} geöffnet ist (24 Stunden {s:Kinderbetreuung}).",
  "g": "R1",
  "u": "die Verlängerung",
  "ua": [
   "die Änderung"
  ],
  "uw": "круглосуточно = дольше → die Verlängerung",
  "s": "Kinderbetreuung",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "присмотра за детьми",
  "note": "Фирма дарит — бери вторую тему.",
  "comp": false,
  "uRu": "о продлении",
  "uEigen": true,
  "n": 8,
  "n26": 0,
  "paare": [
   "060201"
  ],
  "tru": "Для всех сотрудников, которые работают ночью, фирма открыла {s:детский сад}, который работает {u:круглосуточно} (24 часа {s:присмотра за детьми})."
 },
 {
  "id": "samstag_essen",
  "ex": [
   "060201"
  ],
  "de": "Samstagsarbeit mit kostenlosem Essen",
  "ru": "работать по субботам — за бесплатную еду",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} am {s:Samstag} in der Firma {s:arbeiten}. Dafür bekommen sie kostenloses Essen.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … arbeiten → обязаны → die Pflicht",
  "s": "Samstagsarbeit",
  "st": "Z",
  "sa": [],
  "sw": "Samstag + Arbeit → Samstagsarbeit (связка -s-)",
  "sru": "работы по субботам",
  "note": "Раньше считалась красной («дешёвый подарок»), но по тексту это обязаловка работать в субботу.",
  "comp": true,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 8,
  "n26": 0,
  "paare": [
   "060201"
  ],
  "tru": "Все сотрудники {u:должны} {s:работать} в фирме в {s:субботу}. За это они получают бесплатную еду.",
  "ae": {
   "sub": "wir",
   "mid": "jetzt auch am Samstag arbeiten",
   "vb": "sollen",
   "post": "",
   "ru": "мы теперь должны работать и в субботу",
   "skip": true
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "kantine",
  "ex": [
   "060301"
  ],
  "de": "Schließung der Kantine",
  "ru": "столовую закрывают — талоны в рестораны",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} zukünftig {u:nicht mehr} in der {s:Kantine} essen können. Diese wird {u:geschlossen}. {u:Stattdessen} werden Essensmarken für verschiedene Restaurants in der Nähe ausgegeben.",
  "g": "G-S",
  "u": "die Änderung",
  "ua": [
   "? die Schließung"
  ],
  "uw": "закрывают, вместо этого талоны → die Änderung",
  "s": "Kantine",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "столовой",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 16,
  "n26": 15,
  "paare": [
   "060301"
  ],
  "tru": "Все сотрудники вашей фирмы в будущем {u:больше не смогут} есть в {s:столовой}. Её {u:закрывают}. {u:Вместо этого} выдаются талоны на питание в разные рестораны поблизости.",
  "ae": {
   "sub": "unsere Kantine",
   "mid": "geschlossen",
   "vb": "wird",
   "post": "",
   "ru": "нашу столовую закрывают",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "heizen",
  "ex": [
   "060301"
  ],
  "de": "Sparpläne: Heizen erst ab Oktober",
  "ru": "топить с октября, не выше 19 °C",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} zukünftig ihre Büros erst ab Oktober {s:heizen} und die {s:Raumtemperatur} auf {u:maximal} 19 °C {u:begrenzen}. Das Unternehmen möchte damit die Energiekosten reduzieren.",
  "g": "G-S",
  "u": "die Senkung",
  "ua": [
   "die Änderung"
  ],
  "uw": "maximal 19 °C / begrenzen → ниже → die Senkung",
  "s": "Heiztemperatur",
  "st": "Z",
  "sa": [
   "Raumtemperatur"
  ],
  "sw": "heizen + Temperatur → Heiztemperatur (Raumtemperatur есть в задании)",
  "sru": "температуры отопления",
  "note": "Пример: 5б-3 (bevormundet) подходит лучше 5а.",
  "comp": false,
  "uRu": "о снижении",
  "uEigen": true,
  "n": 16,
  "n26": 15,
  "paare": [
   "060301"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в будущем {s:отапливать} свои кабинеты только с октября и {u:ограничить} {s:температуру в помещении} {u:максимум} 19 °C. Так компания хочет сократить расходы на энергию.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Büros erst ab Oktober heizen",
   "vb": "dürfen",
   "post": "",
   "ru": "нам можно отапливать кабинеты только с октября",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "resturlaub",
  "ex": [
   "060321"
  ],
  "de": "Resturlaub",
  "ru": "остаток отпуска до конца года, иначе сгорает",
  "txt": "Alle Mitarbeitenden {u:müssen} die verbleibenden {s:Urlaubstage} bis zum Ende jedes Jahres {u:verbrauchen}, sonst verfallen sie.",
  "g": "G-F",
  "u": "die Pflicht",
  "ua": [],
  "uw": "müssen … verbrauchen → обязаны → die Pflicht",
  "s": "Resturlaub",
  "st": "Z",
  "sa": [
   "Urlaub"
  ],
  "sw": "verbleibende Urlaubstage → Rest + Urlaub → Resturlaub (так и в названии темы)",
  "sru": "остатка отпуска",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 19,
  "n26": 15,
  "paare": [
   "060321"
  ],
  "tru": "Все сотрудники {u:обязаны} {u:использовать} оставшиеся {s:дни отпуска} до конца каждого года, иначе они сгорают.",
  "ae": {
   "sub": "wir",
   "mid": "den ganzen Urlaub bis Jahresende nehmen",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны взять весь отпуск до конца года",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "geraete",
  "ex": [
   "060321"
  ],
  "de": "Private Geräte nicht aufladen",
  "ru": "личные устройства в офисе не заряжать",
  "txt": "Die Mitarbeitenden {u:dürfen} ihre privaten {s:Handys} und andere private {s:Geräte} {u:nicht} an die Steckdose anschließen. Firmengeräte {u:hingegen} dürfen benutzt und aufgeladen werden.",
  "g": "G-F",
  "u": "die Änderung",
  "ua": [
   "? das Verbot"
  ],
  "uw": "dürfen nicht → новое правило → die Änderung",
  "s": "Privatgeräte",
  "st": "Z",
  "sa": [],
  "sw": "private Geräte → Privat + Geräte → Privatgeräte",
  "sru": "личных устройств",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 19,
  "n26": 15,
  "paare": [
   "060321"
  ],
  "tru": "Сотрудникам {u:нельзя} подключать к розетке свои личные {s:телефоны} и другие личные {s:устройства}. {u:А вот} устройства фирмы можно использовать и заряжать.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Handys im Büro nicht mehr aufladen",
   "vb": "dürfen",
   "post": "",
   "ru": "нам больше нельзя заряжать телефоны в офисе",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "fortb_samstag",
  "ex": [
   "070201"
  ],
  "de": "Fortbildung samstags",
  "ru": "обучение по субботам 2 раза в год + 1 день отпуска",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} zweimal pro Jahr samstags an {s:Fortbildungen} {u:teilnehmen}. Zusätzlich bekommen sie einen Urlaubstag.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … teilnehmen → обязаны → die Pflicht",
  "s": "Fortbildung",
  "st": "A",
  "sa": [
   "Weiterbildung"
  ],
  "sw": "слово есть в задании (без -en: in Sachen Fortbildung)",
  "sru": "обучения",
  "note": "",
  "comp": true,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 6,
  "n26": 0,
  "paare": [
   "070201"
  ],
  "tru": "Все сотрудники {u:должны} два раза в год по субботам {u:участвовать} в {s:курсах повышения квалификации}. Дополнительно они получают один день отпуска.",
  "ae": {
   "sub": "wir",
   "mid": "samstags an Fortbildungen teilnehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны по субботам участвовать в обучении",
   "skip": true
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "bindung",
  "ex": [
   "070201"
  ],
  "de": "Mitarbeiterbindung: alle 5 Jahre +1 Urlaubstag",
  "ru": "каждые 5 лет — на день отпуска больше",
  "txt": "Um die Mitarbeiterbindung zu stärken, möchte die Firma den Mitarbeiterinnen und Mitarbeitern in Zukunft alle fünf Jahre den {s:Urlaub} um einen Tag {u:verlängern}.",
  "g": "R1",
  "u": "die Verlängerung",
  "ua": [],
  "uw": "verlängern → die Verlängerung",
  "s": "Urlaub",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "отпуска",
  "note": "Подарок — бери вторую тему (Fortbildung samstags).",
  "comp": false,
  "uRu": "о продлении",
  "uEigen": true,
  "n": 6,
  "n26": 0,
  "paare": [
   "070201"
  ],
  "tru": "Чтобы укрепить привязанность сотрудников к фирме, фирма хочет в будущем каждые пять лет {u:продлевать} сотрудникам {s:отпуск} на один день."
 },
 {
  "id": "bonus_urlaub",
  "ex": [
   "070301"
  ],
  "de": "Urlaubstage statt Bonuszahlung",
  "ru": "вместо премии — дни отпуска",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} für besonders gute Arbeitsleistungen {u:nicht mehr} wie bisher eine {s:Bonuszahlung} erhalten. {u:Stattdessen} bekommen sie zusätzliche Urlaubstage.",
  "g": "R2",
  "u": "die Änderung",
  "ua": [],
  "uw": "nicht mehr … stattdessen → die Änderung",
  "s": "Bonuszahlungen",
  "st": "Z",
  "sa": [],
  "sw": "Bonuszahlung → мн. ч. Bonuszahlungen",
  "sru": "премий",
  "note": "Обмен денег на отпуск — многим понравится. В этой паре лучше Soziales Engagement.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 15,
  "n26": 14,
  "paare": [
   "070301"
  ],
  "tru": "Все сотрудники вашей фирмы за особенно хорошую работу {u:больше не должны} получать {s:премию}, как раньше. {u:Вместо этого} они получают дополнительные дни отпуска."
 },
 {
  "id": "sozial",
  "ex": [
   "070301"
  ],
  "de": "Soziales Engagement statt Betriebsausflug",
  "ru": "вместо корпоративной поездки — день волонтёрства",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} sich {u:anstelle} eines {s:Betriebsausflugs} in diesem Jahr an einem sozialen Tag gemeinsam ehrenamtlich {u:engagieren}. Auch dieser Tag zählt als Arbeitszeit.",
  "g": "Y3",
  "u": "die Änderung",
  "ua": [],
  "uw": "anstelle → одно вместо другого → die Änderung",
  "s": "Betriebsausflug",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании (без -s: in Sachen Betriebsausflug)",
  "sru": "корпоративной поездки",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 15,
  "n26": 14,
  "paare": [
   "070301"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в этом году {u:вместо} {s:корпоративной поездки} вместе {u:поработать} волонтёрами на социальном дне. Этот день тоже считается рабочим временем.",
  "ae": {
   "sub": "wir",
   "mid": "an einem sozialen Tag ehrenamtlich arbeiten",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны бесплатно работать на социальном дне",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "erstehilfe",
  "ex": [
   "070321"
  ],
  "de": "Erste-Hilfe-Kurs am Wochenende",
  "ru": "обязательный курс первой помощи в выходные",
  "txt": "Die Geschäftsleitung möchte, dass alle Mitarbeiter am Wochenende einen {u:verpflichtenden} {s:Erste-Hilfe-Kurs} absolvieren. Der Kurs wird vom Unternehmen bezahlt. Die Mitarbeiter können anschließend unter der Woche einen Freizeitausgleich nehmen.",
  "g": "R3",
  "u": "die Pflicht",
  "ua": [],
  "uw": "verpflichtend → die Pflicht",
  "s": "Erste Hilfe",
  "st": "Z",
  "sa": [],
  "sw": "Erste-Hilfe-Kurs → без «Kurs»: Erste Hilfe",
  "sru": "первой помощи",
  "note": "Безопасность — спорить против первой помощи опасно. В паре бери Kommunikationstraining.",
  "comp": true,
  "uRu": "об обязанности",
  "uEigen": false,
  "n": 21,
  "n26": 17,
  "paare": [
   "070321"
  ],
  "tru": "Руководство хочет, чтобы все сотрудники в выходные прошли {u:обязательный} {s:курс первой помощи}. Курс оплачивает компания. После этого сотрудники могут взять отгул среди недели."
 },
 {
  "id": "kommtraining",
  "ex": [
   "070321"
  ],
  "de": "Kommunikationstraining am Wochenende",
  "ru": "обязательный тренинг общения в выходные",
  "txt": "Die Geschäftsleitung möchte, dass alle Mitarbeiter an einem {u:verpflichtenden} {s:Kommunikationstraining} {u:teilnehmen}. Aufgrund der derzeit hohen Arbeitsbelastung wird der Kurs an den Wochenenden durchgeführt.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "verpflichtend / teilnehmen → die Pflicht",
  "s": "Weiterbildung",
  "st": "E",
  "sa": [
   "Kommunikation"
  ],
  "sw": "тренинг = вид обучения → Weiterbildung",
  "sru": "повышения квалификации",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": false,
  "n": 21,
  "n26": 17,
  "paare": [
   "070321"
  ],
  "tru": "Руководство хочет, чтобы все сотрудники {u:приняли участие} в {u:обязательном} {s:тренинге по общению}. Из-за высокой на данный момент нагрузки курс проводится по выходным.",
  "ae": {
   "sub": "wir",
   "mid": "am Wochenende an einem Training teilnehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны в выходные участвовать в тренинге",
   "skip": true
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "firmenhandy",
  "ex": [
   "080101"
  ],
  "de": "Firmenhandy — 24 Stunden erreichbar",
  "ru": "служебный телефон — на связи 24 часа",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} ein Firmenhandy bekommen. Dafür {u:müssen} sie bereit sein, 24 Stunden am Tag auf Nachrichten zu {s:reagieren}.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "müssen bereit sein → обязаны → die Pflicht",
  "s": "Erreichbarkeit",
  "st": "E",
  "sa": [],
  "sw": "реагировать 24 часа = быть на связи → Erreichbarkeit",
  "sru": "доступности",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 10,
  "n26": 0,
  "paare": [
   "080101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} получить служебный телефон. За это они {u:обязаны} быть готовы 24 часа в сутки {s:отвечать} на сообщения.",
  "ae": {
   "sub": "wir",
   "mid": "24 Stunden am Tag erreichbar sein",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны быть на связи 24 часа в сутки",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "we_feiertage",
  "ex": [
   "080101"
  ],
  "de": "Am Wochenende und an Feiertagen arbeiten",
  "ru": "работать в выходные и праздники (+4 дня отпуска)",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter Ihrer Firma {u:sollen} am {s:Wochenende} und an Feiertagen {s:arbeiten}. Zusätzlich bekommen sie vier Urlaubstage.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … arbeiten → die Pflicht",
  "s": "Wochenendarbeit",
  "st": "Z",
  "sa": [],
  "sw": "Wochenende + Arbeit → Wochenendarbeit",
  "sru": "работы в выходные",
  "note": "",
  "comp": true,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 10,
  "n26": 0,
  "paare": [
   "080101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} {s:работать} в {s:выходные} и в праздничные дни. Дополнительно они получают четыре дня отпуска.",
  "ae": {
   "sub": "wir",
   "mid": "am Wochenende und an Feiertagen arbeiten",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны работать в выходные и праздники",
   "skip": true
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "urlaub_okt",
  "ex": [
   "080201"
  ],
  "de": "Urlaubsplanung schon im Oktober",
  "ru": "планировать отпуск на год вперёд уже в октябре",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} schon im Oktober ihre {s:Urlaubsplanung} für das nächste Jahr {u:eintragen}. Urlaubsanträge, die später eingereicht werden, können eventuell nicht mehr berücksichtigt werden.",
  "g": "G-F",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … eintragen → die Pflicht",
  "s": "Urlaubsplanung",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "планирования отпуска",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 14,
  "n26": 11,
  "paare": [
   "080201"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} уже в октябре {u:внести} свой {s:план отпуска} на следующий год. Заявления на отпуск, поданные позже, возможно, уже не смогут учесть.",
  "ae": {
   "sub": "wir",
   "mid": "schon im Oktober den Urlaub für das ganze Jahr planen",
   "vb": "sollen",
   "post": "",
   "ru": "мы уже в октябре должны планировать отпуск на весь год",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "dienstkleidung",
  "ex": [
   "080201"
  ],
  "de": "Dienstkleidung in Firmenfarben",
  "ru": "одежда в цветах фирмы — покупать самим",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} zukünftig Blusen, Hemden oder Pullover in den Firmenfarben Rot und Weiß {u:tragen}. Diese {s:Kleidung} {u:müssen} sie privat {u:anschaffen}.",
  "g": "G-G",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen tragen / müssen anschaffen → die Pflicht",
  "s": "Dienstkleidung",
  "st": "Z",
  "sa": [
   "Kleidung"
  ],
  "sw": "Kleidung для службы → Dienst + Kleidung (так в названии темы)",
  "sru": "рабочей одежды",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 14,
  "n26": 11,
  "paare": [
   "080201"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в будущем {u:носить} блузки, рубашки или свитеры в цветах фирмы — красном и белом. Эту {s:одежду} они {u:обязаны} {u:приобрести} за свой счёт.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Dienstkleidung selbst kaufen",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны сами покупать себе рабочую одежду",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "privattel",
  "ex": [
   "080221"
  ],
  "de": "Privattelefonate verboten",
  "ru": "на работе — только служебные звонки",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:dürfen} während der Arbeitszeit {u:nur} dienstliche {s:Telefonate} führen. Die private {s:Handynutzung} ist am Arbeitsplatz {u:verboten}.",
  "g": "G-F",
  "u": "die Änderung",
  "ua": [
   "? das Verbot"
  ],
  "uw": "verboten → новое правило → die Änderung",
  "s": "Handynutzung",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "пользования телефоном",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 14,
  "n26": 12,
  "paare": [
   "080221"
  ],
  "tru": "Всем сотрудникам вашей фирмы в рабочее время {u:можно} вести {u:только} служебные {s:телефонные разговоры}. Личное {s:пользование телефоном} на рабочем месте {u:запрещено}.",
  "ae": {
   "sub": "wir",
   "mid": "bei der Arbeit nicht mehr privat telefonieren",
   "vb": "dürfen",
   "post": "",
   "ru": "нам больше нельзя звонить на работе по личным делам",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "homeoffice1",
  "ex": [
   "080221"
  ],
  "de": "Homeoffice nur 1 Tag pro Woche",
  "ru": "удалёнка — только 1 день в неделю",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter der Firma {u:sollen} künftig an vier Tagen pro Woche im Büro arbeiten. Die Arbeit von zu Hause ({s:Homeoffice}) ist {u:nur noch} an einem Tag möglich.",
  "g": "G-F",
  "u": "die Änderung",
  "ua": [
   "? die Einschränkung"
  ],
  "uw": "nur noch → урезают → die Änderung",
  "s": "Homeoffice",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "удалённой работы",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 14,
  "n26": 12,
  "paare": [
   "080221"
  ],
  "tru": "Все сотрудники фирмы {u:должны} в будущем четыре дня в неделю работать в офисе. Работа из дома ({s:удалёнка}) возможна {u:только} один день.",
  "ae": {
   "sub": "wir",
   "mid": "nur noch einen Tag pro Woche im Homeoffice arbeiten",
   "vb": "dürfen",
   "post": "",
   "ru": "нам можно работать из дома только один день в неделю",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "wb_kunden",
  "ex": [
   "090101"
  ],
  "de": "Weiterbildung „Mit Kunden kommunizieren“",
  "ru": "обучение общению с клиентами (в рабочее время)",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} an der kostenfreien {s:Weiterbildung} „Erfolgreich mit den Kunden kommunizieren“ {u:teilnehmen}, die in der Arbeitszeit stattfindet.",
  "g": "G-P",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … teilnehmen → die Pflicht",
  "s": "Weiterbildung",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "повышения квалификации",
  "note": "Довод: в рабочее время → работа стоит (Каркас 1 ★).",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 5,
  "n26": 0,
  "paare": [
   "090101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} {u:принять участие} в бесплатном {s:курсе повышения квалификации} «Успешно общаться с клиентами», который проходит в рабочее время.",
  "ae": {
   "sub": "wir",
   "mid": "an einer Weiterbildung teilnehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны участвовать в курсе повышения квалификации",
   "skip": true
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "homeoffice_mehr",
  "ex": [
   "090101"
  ],
  "de": "Mehr Homeoffice (Familie und Beruf)",
  "ru": "больше удалёнки — чтобы совмещать семью и работу",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} die Möglichkeit erhalten, {u:mehr} Stunden im {s:Homeoffice} zu verbringen, um Familie und Beruf besser miteinander vereinbaren zu können.",
  "g": "R1",
  "u": "die Änderung",
  "ua": [
   "die Erhöhung"
  ],
  "uw": "новая возможность → die Änderung",
  "s": "Homeoffice",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "удалённой работы",
  "note": "Фирма дарит — бери вторую тему.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 5,
  "n26": 0,
  "paare": [
   "090101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} получить возможность проводить {u:больше} часов на {s:удалёнке}, чтобы лучше совмещать семью и работу."
 },
 {
  "id": "bueromoebel",
  "ex": [
   "090201",
   "090202"
  ],
  "de": "Überstunden als Freizeit — Geld für Büromöbel",
  "ru": "сверхурочные — только отгулами, деньги на мебель",
  "txt": "Alle Mitarbeitenden Ihrer Firma {u:sollen} ihre {s:Überstunden} zukünftig in Form von Freizeit {u:ausgleichen}. Mit dem gesparten Geld plant das Unternehmen, neue Büromöbel zu kaufen.",
  "g": "G-G",
  "u": "die Änderung",
  "ua": [],
  "uw": "zukünftig nur Freizeit → правило меняют → die Änderung",
  "s": "Überstunden",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "сверхурочных",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 6,
  "n26": 5,
  "paare": [
   "090202"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в будущем {u:компенсировать} свои {s:сверхурочные} свободным временем. На сэкономленные деньги компания планирует купить новую офисную мебель.",
  "ae": {
   "sub": "wir",
   "mid": "für Überstunden kein Geld mehr bekommen",
   "vb": "sollen",
   "post": "",
   "ru": "мы больше не должны получать деньги за сверхурочные",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "gesundheit",
  "ex": [
   "090201",
   "090202"
  ],
  "de": "Gesundheitscheck jährlich",
  "ru": "ежегодный медосмотр (добровольно, бесплатно)",
  "txt": "Die Firma bietet allen Mitarbeitenden {u:freiwillig} einen kostenlosen jährlichen {s:Gesundheitscheck} beim Arzt an.",
  "g": "R3",
  "u": "die Änderung",
  "ua": [
   "? die Einführung"
  ],
  "uw": "новое предложение → die Änderung",
  "s": "Gesundheitsvorsorge",
  "st": "E",
  "sa": [],
  "sw": "медосмотр = забота о здоровье → Gesundheitsvorsorge",
  "sru": "профилактики здоровья",
  "note": "Текст восстановлен по-русскому описанию. Здоровье + добровольно — бери вторую тему.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 6,
  "n26": 5,
  "paare": [
   "090202"
  ],
  "tru": "Фирма предлагает всем сотрудникам {u:добровольный} бесплатный ежегодный {s:медосмотр} у врача."
 },
 {
  "id": "elternzeit",
  "ex": [
   "090222"
  ],
  "de": "Elternzeit + Weiterbildungen",
  "ru": "в декрете — собрания или обучение",
  "txt": "Alle Kolleginnen und Kollegen wurden informiert, dass sie während der {s:Elternzeit} entweder an Teambesprechungen oder an Weiterbildungen {u:teilnehmen} {u:sollen}. Der Grund dafür ist, dass sie den Kontakt zur Firma nicht verlieren.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … teilnehmen → die Pflicht",
  "s": "Elternzeit",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "декретного отпуска",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 11,
  "n26": 10,
  "paare": [
   "090222"
  ],
  "tru": "Всем коллегам сообщили, что во время {s:декретного отпуска} они {u:должны} {u:участвовать} либо в совещаниях команды, либо в курсах повышения квалификации. Причина в том, чтобы они не теряли контакт с фирмой.",
  "ae": {
   "sub": "wir",
   "mid": "auch in der Elternzeit an Besprechungen teilnehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы даже в декрете должны участвовать в совещаниях",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "chat_kuendigung",
  "ex": [
   "090222"
  ],
  "de": "Firmenchat nach der Kündigung",
  "ru": "после увольнения — удаляют из чата фирмы",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma werden nach der Kündigung aus dem {s:Firmenchat} {u:entfernt}, damit sie nicht mehr auf die aktuellen Informationen der Firma zugreifen können.",
  "g": "R4",
  "u": "die Änderung",
  "ua": [],
  "uw": "новое правило → die Änderung",
  "s": "Firmenchat",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "чата фирмы",
  "note": "Защита данных — логичная мера, спорить нечем. Бери Elternzeit.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 11,
  "n26": 10,
  "paare": [
   "090222"
  ],
  "tru": "Всех сотрудников вашей фирмы после увольнения {u:удаляют} из {s:чата фирмы}, чтобы у них больше не было доступа к актуальной информации фирмы."
 },
 {
  "id": "samstag120",
  "ex": [
   "100101"
  ],
  "de": "An Samstagen arbeiten (120 % Zuschlag)",
  "ru": "работа по субботам с доплатой 120 %",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} aufgrund der guten Auftragslage auch an {s:Samstagen} {s:arbeiten}. Diese Arbeitszeiten werden mit einem Zuschlag von 120 Prozent vergütet.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … arbeiten → die Pflicht",
  "s": "Samstagsarbeit",
  "st": "Z",
  "sa": [],
  "sw": "Samstag + Arbeit → Samstagsarbeit",
  "sru": "работы по субботам",
  "note": "",
  "comp": true,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 3,
  "n26": 0,
  "paare": [
   "100101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} из-за большого числа заказов {s:работать} и по {s:субботам}. Эти рабочие часы оплачиваются с надбавкой 120 процентов.",
  "ae": {
   "sub": "wir",
   "mid": "jetzt auch am Samstag arbeiten",
   "vb": "sollen",
   "post": "",
   "ru": "мы теперь должны работать и в субботу",
   "skip": true
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "laptop",
  "ex": [
   "100101"
  ],
  "de": "Firmenlaptop: Versicherung selbst bezahlen",
  "ru": "ноутбук от фирмы — страховку платить самим",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma erhalten einen Laptop, der auch privat genutzt werden darf. Allerdings {u:müssen} sie dafür eine {s:Laptop-Versicherung} {u:abschließen} und diese {u:selbst bezahlen}.",
  "g": "Y2",
  "u": "die Pflicht",
  "ua": [],
  "uw": "müssen … selbst bezahlen → die Pflicht",
  "s": "Laptopversicherung",
  "st": "Z",
  "sa": [],
  "sw": "Laptop + Versicherung → Laptopversicherung (одним словом)",
  "sru": "страховки ноутбука",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 3,
  "n26": 0,
  "paare": [
   "100101"
  ],
  "tru": "Все сотрудники вашей фирмы получают ноутбук, которым можно пользоваться и в личных целях. Однако они {u:обязаны} {u:оформить} на него {s:страховку ноутбука} и {u:сами её оплачивать}.",
  "ae": {
   "sub": "wir",
   "mid": "die Versicherung für den Laptop selbst bezahlen",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны сами платить за страховку ноутбука",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "schulen",
  "ex": [
   "100201"
  ],
  "de": "Unternehmen in Schulen vorstellen",
  "ru": "представлять фирму в школах",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter Ihrer Firma {u:sollen} künftig in den Schulen der Region das Unternehmen {u:vorstellen}. Ziel ist es, für das {s:Ausbildungsangebot} des Betriebs zu werben und neue {s:Auszubildende} zu gewinnen.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … vorstellen → die Pflicht",
  "s": "Nachwuchswerbung",
  "st": "E",
  "sa": [
   "Ausbildung"
  ],
  "sw": "привлекать учеников = искать «смену» → Nachwuchs + Werbung (проще: Ausbildung)",
  "sru": "привлечения учеников",
  "note": "Довод: мы не учителя, это доп. работа (Каркас 2 zeitliche Belastung).",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 11,
  "n26": 8,
  "paare": [
   "100201"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в будущем {u:представлять} компанию в школах региона. Цель — рекламировать {s:места профобучения} на предприятии и привлечь новых {s:учеников}.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Firma in Schulen vorstellen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны представлять нашу фирму в школах",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "raucher",
  "ex": [
   "100201"
  ],
  "de": "Raucherpause: 15 Minuten länger arbeiten",
  "ru": "курящие работают на 15 минут дольше",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter Ihrer Firma {u:sollen} täglich 15 Minuten {u:länger} {s:arbeiten}, wenn sie während der Arbeitszeit eine {s:Raucherpause} einlegen. Dafür müssen sie sich für diese Pause nicht ausstempeln.",
  "g": "Y1",
  "u": "die Verlängerung",
  "ua": [
   "die Änderung"
  ],
  "uw": "länger arbeiten → die Verlängerung",
  "s": "Arbeitszeit",
  "st": "Z",
  "sa": [
   "Raucherpausen"
  ],
  "sw": "arbeiten → Arbeit + Zeit → Arbeitszeit",
  "sru": "рабочего времени",
  "note": "Правило только для курящих → Каркас 3.",
  "comp": false,
  "uRu": "о продлении",
  "uEigen": true,
  "n": 11,
  "n26": 8,
  "paare": [
   "100201"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} ежедневно {s:работать} на 15 минут {u:дольше}, если в рабочее время делают {s:перерыв на курение}. Зато им не нужно отмечать уход на этот перерыв.",
  "ae": {
   "sub": "alle Raucher",
   "mid": "15 Minuten länger arbeiten",
   "vb": "sollen",
   "post": "",
   "ru": "все курящие должны работать на 15 минут дольше",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "lohnabrechnung",
  "ex": [
   "100221"
  ],
  "de": "Papierlose Gehaltsabrechnung",
  "ru": "расчётный лист — только онлайн",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} ihre {s:Gehaltsabrechnungen} zukünftig {u:nicht mehr} in Papierform erhalten. Sie {u:müssen} diese ab sofort selbst im Intranet {u:herunterladen}.",
  "g": "G-P",
  "u": "die Änderung",
  "ua": [
   "? die Umstellung"
  ],
  "uw": "nicht mehr auf Papier → переход → die Änderung",
  "s": "Lohnabrechnung",
  "st": "E",
  "sa": [
   "Gehaltsabrechnung"
  ],
  "sw": "Gehaltsabrechnung = Lohnabrechnung (можно взять слово из задания в ед. ч.)",
  "sru": "расчётного листа",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 5,
  "n26": 4,
  "paare": [
   "100221"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} в будущем {u:больше не} получать {s:расчётные листы} на бумаге. С этого момента они {u:обязаны} сами {u:скачивать} их из внутренней сети.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Lohnabrechnung selbst herunterladen",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны сами скачивать свой расчётный лист",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "betriebsferien",
  "ex": [
   "100221"
  ],
  "de": "Urlaub während der Betriebsferien",
  "ru": "отпуск — обязательно 3 недели в августе",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} ab dem kommenden Jahr während der dreiwöchigen {s:Betriebsferien} im August {s:Urlaub} {u:nehmen}. Die restlichen Urlaubstage können sie selbst planen.",
  "g": "G-F",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … nehmen → die Pflicht",
  "s": "Urlaubsplanung",
  "st": "E",
  "sa": [
   "Betriebsferien",
   "Urlaub"
  ],
  "sw": "когда брать отпуск = планирование отпуска → Urlaubsplanung",
  "sru": "планирования отпуска",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 5,
  "n26": 4,
  "paare": [
   "100221"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} со следующего года {u:брать} {s:отпуск} во время трёхнедельных {s:каникул предприятия} в августе. Остальные дни отпуска они могут планировать сами.",
  "ae": {
   "sub": "wir",
   "mid": "alle im August Urlaub nehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы все должны брать отпуск в августе",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "desksharing",
  "ex": [
   "110101"
  ],
  "de": "Desksharing: kein eigener Schreibtisch",
  "ru": "удалёнка и офис по очереди — своего стола нет",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} zwischen Homeoffice und Büro {u:wechseln}. Dafür haben sie {u:keinen} eigenen {s:Schreibtisch} {u:mehr}, sondern ihr persönliches Arbeitsmaterial im Rollcontainer.",
  "g": "G-P",
  "u": "die Änderung",
  "ua": [],
  "uw": "keinen … mehr → die Änderung",
  "s": "Arbeitsplätze",
  "st": "E",
  "sa": [],
  "sw": "Schreibtisch = рабочее место → Arbeitsplätze",
  "sru": "рабочих мест",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 9,
  "n26": 0,
  "paare": [
   "110101"
  ],
  "tru": "Все сотрудники {u:должны} {u:чередовать} удалёнку и офис. Поэтому у них {u:больше нет} своего {s:письменного стола}, а личные рабочие материалы лежат в тумбе на колёсиках.",
  "ae": {
   "sub": "wir",
   "mid": "keinen eigenen Schreibtisch mehr",
   "vb": "haben",
   "post": "",
   "ru": "у нас больше нет своего письменного стола",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "parken20",
  "ex": [
   "110101"
  ],
  "de": "Im Firmengebäude parken: 20 Euro",
  "ru": "парковка в здании — 20 € в месяц",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} im Firmengebäude {s:parken} und jeden Monat 20 Euro {u:bezahlen}. Dafür wird der Parkplatz bewacht.",
  "g": "G-G",
  "u": "die Pflicht",
  "ua": [
   "die Erhöhung"
  ],
  "uw": "sollen … bezahlen → die Pflicht",
  "s": "Parkkosten",
  "st": "Z",
  "sa": [],
  "sw": "parken + Kosten → Parkkosten",
  "sru": "расходов на парковку",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 9,
  "n26": 0,
  "paare": [
   "110101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} {s:парковаться} в здании фирмы и каждый месяц {u:платить} 20 евро. Зато парковка охраняется.",
  "ae": {
   "sub": "wir",
   "mid": "jeden Monat 20 Euro für das Parken bezahlen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны каждый месяц платить 20 евро за парковку",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "obst",
  "ex": [
   "110201"
  ],
  "de": "Obst — 5 Euro monatlich",
  "ru": "фрукты были бесплатными — теперь 5 € в месяц",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} für das {u:bisher kostenfreie} {s:Obst} monatlich 5 Euro {u:bezahlen}. Damit möchte die Firma die regionale Landwirtschaft unterstützen.",
  "g": "G-G",
  "u": "die Änderung",
  "ua": [
   "die Pflicht"
  ],
  "uw": "bisher kostenfrei → теперь платно → die Änderung",
  "s": "Obst",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "фруктов",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 4,
  "n26": 3,
  "paare": [
   "110201"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} ежемесячно {u:платить} 5 евро за {u:до сих пор бесплатные} {s:фрукты}. Так фирма хочет поддержать сельское хозяйство региона.",
  "ae": {
   "sub": "wir",
   "mid": "jetzt jeden Monat 5 Euro für das Obst bezahlen",
   "vb": "sollen",
   "post": "",
   "ru": "мы теперь должны каждый месяц платить 5 евро за фрукты",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "glas",
  "ex": [
   "110201"
  ],
  "de": "Bürowände aus Glas",
  "ru": "стены кабинетов — стеклянные",
  "txt": "Die gemauerten Wände der Einzelbüros werden zukünftig {u:durch} Wände aus {s:Glas} {u:ersetzt}. Das soll sich positiv auf das Betriebsklima auswirken.",
  "g": "G-P",
  "u": "die Änderung",
  "ua": [],
  "uw": "ersetzen → меняют одно на другое → die Änderung",
  "s": "Bürogestaltung",
  "st": "E",
  "sa": [],
  "sw": "стены, стекло = как устроен офис → Büro + Gestaltung",
  "sru": "оформления офиса",
  "note": "Довод: всё время на виду (Каркас 2 psychische Belastung).",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 4,
  "n26": 3,
  "paare": [
   "110201"
  ],
  "tru": "Каменные стены отдельных кабинетов в будущем {u:заменят на} стены из {s:стекла}. Это должно положительно сказаться на атмосфере в коллективе.",
  "ae": {
   "sub": "unsere Bürowände",
   "mid": "durch Glas ersetzt",
   "vb": "werden",
   "post": "",
   "ru": "стены наших кабинетов заменяют на стеклянные",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "dresscode",
  "ex": [
   "110221"
  ],
  "de": "Dresscode",
  "ru": "деловая одежда вместо джинсов и кроссовок",
  "txt": "Alle Mitarbeitenden Ihrer Firma {u:sollen} sich an einen {s:Dresscode} {u:halten} und formelle {s:Kleidung} {u:statt} Jeans und Sportschuhen {u:tragen}.",
  "g": "G-F",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … tragen → die Pflicht",
  "s": "Kleidung",
  "st": "A",
  "sa": [
   "Dresscode"
  ],
  "sw": "слово есть в задании",
  "sru": "одежды",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 10,
  "n26": 8,
  "paare": [
   "110221"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} {u:соблюдать} {s:дресс-код} и {u:носить} официальную {s:одежду} {u:вместо} джинсов и кроссовок.",
  "ae": {
   "sub": "wir",
   "mid": "keine Jeans und keine Sportschuhe mehr tragen",
   "vb": "dürfen",
   "post": "",
   "ru": "нам больше нельзя носить джинсы и кроссовки",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "aufraeumen",
  "ex": [
   "110221"
  ],
  "de": "Arbeitsplätze selbst aufräumen",
  "ru": "самим убирать рабочие места — за перекус",
  "txt": "Alle Mitarbeitenden Ihrer Firma {u:sollen} ihre {s:Arbeitsplätze} selbst {s:aufräumen}. Als Vergütung bekommen sie Snacks, Obst und Gemüse.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … aufräumen → die Pflicht",
  "s": "Sauberkeit",
  "st": "E",
  "sa": [
   "Arbeitsplätze"
  ],
  "sw": "убирать = чистота → Sauberkeit",
  "sru": "чистоты",
  "note": "",
  "comp": true,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 10,
  "n26": 8,
  "paare": [
   "110221"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} сами {s:убирать} свои {s:рабочие места}. В качестве вознаграждения они получают снеки, фрукты и овощи.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Arbeitsplätze selbst aufräumen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны сами убирать свои рабочие места",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "fortb5",
  "ex": [
   "120101"
  ],
  "de": "Fortbildung 5-mal im Jahr — selbst bezahlen",
  "ru": "обучение 5 раз в год за свой счёт",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma können fünfmal pro Jahr an einer {s:Weiterbildung} teilnehmen. Die Weiterbildung {u:sollen} sie aber {u:selbst bezahlen}. Sie findet während der Arbeitszeit statt.",
  "g": "G-G",
  "u": "die Änderung",
  "ua": [
   "die Pflicht"
  ],
  "uw": "новое правило: платим сами → die Änderung",
  "s": "Weiterbildung",
  "st": "A",
  "sa": [
   "Fortbildung"
  ],
  "sw": "слово есть в задании",
  "sru": "повышения квалификации",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 6,
  "n26": 0,
  "paare": [
   "120101"
  ],
  "tru": "Все сотрудники вашей фирмы могут пять раз в год участвовать в {s:повышении квалификации}. Но {u:оплачивать} его они {u:должны} {u:сами}. Оно проходит в рабочее время.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Weiterbildung selbst bezahlen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны сами оплачивать своё обучение",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "firmenraeume",
  "ex": [
   "120101"
  ],
  "de": "Firmenräume privat nutzen",
  "ru": "помещения фирмы — для своих праздников бесплатно",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:dürfen} Räume, Küche und Garten der Firma für private Veranstaltungen {u:kostenlos} {s:nutzen}.",
  "g": "R1",
  "u": "die Änderung",
  "ua": [],
  "uw": "новая возможность → die Änderung",
  "s": "Firmenräume",
  "st": "Z",
  "sa": [],
  "sw": "Räume der Firma → Firmen + Räume",
  "sru": "помещений фирмы",
  "note": "Подарок — бери вторую тему.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 6,
  "n26": 0,
  "paare": [
   "120101"
  ],
  "tru": "Всем сотрудникам вашей фирмы {u:можно} {u:бесплатно} {s:пользоваться} помещениями, кухней и садом фирмы для личных мероприятий."
 },
 {
  "id": "englisch",
  "ex": [
   "120201"
  ],
  "de": "Nur noch Englisch sprechen",
  "ru": "говорить друг с другом только по-английски",
  "txt": "Alle Mitarbeitenden {u:sollen} zukünftig {u:ausschließlich} {s:Englisch} miteinander {u:sprechen}, weil das Unternehmen einen neuen Eigentümer aus Großbritannien hat. Intensive Englischkurse werden während der Arbeitszeit angeboten.",
  "g": "G-F",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … sprechen → die Pflicht",
  "s": "Sprache",
  "st": "E",
  "sa": [
   "Englisch"
  ],
  "sw": "Englisch = язык → Sprache",
  "sru": "языка",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 7,
  "n26": 5,
  "paare": [
   "120201"
  ],
  "tru": "Все сотрудники {u:должны} в будущем {u:говорить} друг с другом {u:исключительно} {s:по-английски}, потому что у компании новый владелец из Великобритании. Интенсивные курсы английского предлагаются в рабочее время.",
  "ae": {
   "sub": "wir",
   "mid": "nur noch Englisch miteinander sprechen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны говорить друг с другом только по-английски",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "geburtstag",
  "ex": [
   "120201"
  ],
  "de": "Geburtstagsgeschenke: 5 Euro im Monat",
  "ru": "5 € в месяц на подарки ко дням рождения",
  "txt": "Alle Mitarbeitenden {u:sollen} monatlich einen Beitrag von 5 Euro {u:einzahlen}. Mit dem Geld werden die {s:Geburtstagsgeschenke} finanziert.",
  "g": "Y3",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … einzahlen → die Pflicht",
  "s": "Geburtstagsgeschenke",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "подарков ко дням рождения",
  "note": "Сбор денег → пример 5б-2 (Dort sollte jeder Geld … geben).",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 7,
  "n26": 5,
  "paare": [
   "120201"
  ],
  "tru": "Все сотрудники {u:должны} ежемесячно {u:вносить} по 5 евро. На эти деньги покупаются {s:подарки ко дням рождения}.",
  "ae": {
   "sub": "wir",
   "mid": "jeden Monat 5 Euro für Geschenke bezahlen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны каждый месяц платить 5 евро на подарки",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "viertage",
  "ex": [
   "120221"
  ],
  "de": "4-Tage-Woche, 10 Stunden pro Tag",
  "ru": "4 дня в неделю по 10 часов",
  "txt": "Alle Mitarbeitenden {u:sollen} künftig nur noch vier Tage pro Woche arbeiten. Dafür wird die {s:Arbeitszeit} an den anderen Tagen auf zehn Stunden {u:erhöht}.",
  "g": "G-T",
  "u": "die Verlängerung",
  "ua": [
   "die Änderung"
  ],
  "uw": "рабочий день дольше → die Verlängerung",
  "s": "Arbeitszeit",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "рабочего времени",
  "note": "",
  "comp": true,
  "uRu": "о продлении",
  "uEigen": true,
  "n": 8,
  "n26": 7,
  "paare": [
   "120221"
  ],
  "tru": "Все сотрудники {u:должны} в будущем работать только четыре дня в неделю. Зато {s:рабочее время} в остальные дни {u:увеличивается} до десяти часов.",
  "ae": {
   "sub": "wir",
   "mid": "zehn Stunden am Tag arbeiten",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны работать десять часов в день",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "essverbot",
  "ex": [
   "120221"
  ],
  "de": "Essverbot am Arbeitsplatz",
  "ru": "на рабочем месте есть нельзя (гигиена)",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} aus hygienischen Gründen {u:nicht mehr} am Arbeitsplatz {s:essen}. Selbst ein Stückchen Schokolade darf {u:nur} in der Teeküche gegessen werden.",
  "g": "R3",
  "u": "die Änderung",
  "ua": [
   "? das Verbot"
  ],
  "uw": "nicht mehr → die Änderung",
  "s": "Essen",
  "st": "Z",
  "sa": [],
  "sw": "essen (глагол) → das Essen (сущ., с большой)",
  "sru": "еды",
  "note": "Гигиена — бери вторую тему (4-Tage-Woche).",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 8,
  "n26": 7,
  "paare": [
   "120221"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} из гигиенических соображений {u:больше не} {s:есть} на рабочем месте. Даже кусочек шоколада можно съесть {u:только} на офисной кухне."
 },
 {
  "id": "handy_kueche",
  "ex": [
   "130101",
   "200101",
   "200201",
   "200202"
  ],
  "de": "Keine Handys in der Großküche",
  "ru": "на кухне без телефонов (гигиена)",
  "txt": "Sie arbeiten in einer Großküche. Aus hygienischen Gründen {u:dürfen} Sie {u:keine} {s:Handys} {u:mehr} benutzen. Sie müssen in einem Spind eingeschlossen werden.",
  "g": "R3",
  "u": "die Änderung",
  "ua": [
   "? das Verbot"
  ],
  "uw": "keine … mehr → die Änderung",
  "s": "Handynutzung",
  "st": "Z",
  "sa": [],
  "sw": "Handys benutzen → Handynutzung",
  "sru": "пользования телефоном",
  "note": "Гигиена — бери Fahrgemeinschaft.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 16,
  "n26": 11,
  "paare": [
   "130101",
   "200201"
  ],
  "tru": "Вы работаете на большой кухне. Из гигиенических соображений вам {u:больше нельзя} пользоваться {s:телефонами}. Их нужно запирать в шкафчике."
 },
 {
  "id": "fahrgemeinschaft",
  "ex": [
   "130101",
   "200101",
   "200201",
   "200202"
  ],
  "de": "Fahrgemeinschaft mit Benzinzuschuss",
  "ru": "доплата на бензин — только тем, кто ездит вместе",
  "txt": "Alle Mitarbeitenden, die eine {s:Fahrgemeinschaft} auf dem Weg zur Arbeit bilden, bekommen einen Zuschuss zum {s:Benzingeld}. Die einzelnen Fahrer erhalten {u:keine} Unterstützung.",
  "g": "Y1",
  "u": "die Änderung",
  "ua": [
   "? die Einführung"
  ],
  "uw": "новое правило доплат → die Änderung",
  "s": "Fahrtkosten",
  "st": "E",
  "sa": [],
  "sw": "бензин, дорога на работу → расходы на дорогу: Fahrt + Kosten",
  "sru": "расходов на дорогу",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 16,
  "n26": 11,
  "paare": [
   "130101",
   "200201"
  ],
  "tru": "Все сотрудники, которые {s:вместе ездят} на работу на одной машине, получают доплату {s:на бензин}. Те, кто ездит один, {u:не} получают поддержки.",
  "ae": {
   "sub": "nur Fahrgemeinschaften",
   "mid": "einen Zuschuss",
   "vb": "bekommen",
   "post": "",
   "ru": "доплату получают только те, кто ездит вместе",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "konflikt",
  "ex": [
   "130102",
   "130201"
  ],
  "de": "Seminar: Kommunikation und Arbeitsklima",
  "ru": "обязательный семинар — общение и климат",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrem Unternehmen {u:sollen} an einem {s:Seminar} {u:teilnehmen}, um die Kommunikation und das Arbeitsklima im Unternehmen zu verbessern.",
  "g": "G-P",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … teilnehmen → die Pflicht",
  "s": "Weiterbildung",
  "st": "E",
  "sa": [
   "Kommunikation"
  ],
  "sw": "Seminar = вид обучения → Weiterbildung",
  "sru": "повышения квалификации",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 4,
  "n26": 0,
  "paare": [
   "130201"
  ],
  "tru": "Все сотрудники вашей компании {u:должны} {u:принять участие} в {s:семинаре}, чтобы улучшить общение и рабочую атмосферу в компании.",
  "ae": {
   "sub": "wir",
   "mid": "an einem Seminar teilnehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны участвовать в семинаре",
   "skip": true
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "fahrrad",
  "ex": [
   "130102",
   "130201"
  ],
  "de": "Fahrradzuschuss — Autofahrer nicht",
  "ru": "доплата велосипедистам, водителям — ничего",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter, die mit dem {s:Fahrrad} zur Arbeit kommen, {u:sollen} einen {s:Zuschuss} für Reparatur und Wartung {u:erhalten}. Autofahrer {u:aber nicht}.",
  "g": "Y1",
  "u": "die Änderung",
  "ua": [
   "? die Einführung"
  ],
  "uw": "новое правило доплат → die Änderung",
  "s": "Fahrtkosten",
  "st": "E",
  "sa": [
   "Fahrradzuschuss"
  ],
  "sw": "дорога на работу → Fahrt + Kosten",
  "sru": "расходов на дорогу",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 4,
  "n26": 0,
  "paare": [
   "130201"
  ],
  "tru": "Все сотрудники, которые приезжают на работу на {s:велосипеде}, {u:должны} {u:получать} {s:доплату} на ремонт и обслуживание. {u:А} водители машин — {u:нет}.",
  "ae": {
   "sub": "nur Radfahrer",
   "mid": "einen Zuschuss",
   "vb": "bekommen",
   "post": "",
   "ru": "доплату получают только велосипедисты",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "kurzkleidung",
  "ex": [
   "130301"
  ],
  "de": "Kurze Kleidung ist verboten",
  "ru": "летом нельзя короткую одежду",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:dürfen} im Sommer {u:keine} zu kurze {s:Kleidung} bei der Arbeit tragen. Kurze Hosen, Miniröcke und ärmellose Oberteile sind {u:nicht erlaubt}.",
  "g": "G-F",
  "u": "die Änderung",
  "ua": [
   "? das Verbot"
  ],
  "uw": "nicht erlaubt → новое правило → die Änderung",
  "s": "Kleidung",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "одежды",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 9,
  "n26": 6,
  "paare": [
   "130301"
  ],
  "tru": "Всем сотрудникам вашей фирмы летом {u:нельзя} носить на работе слишком короткую {s:одежду}. Шорты, мини-юбки и топы без рукавов {u:не разрешены}.",
  "ae": {
   "sub": "wir",
   "mid": "im Sommer keine kurze Kleidung mehr tragen",
   "vb": "dürfen",
   "post": "",
   "ru": "нам больше нельзя летом носить короткую одежду",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "azubi",
  "ex": [
   "130321"
  ],
  "de": "Azubi-Betreuung",
  "ru": "опекать учеников и составить план задач",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} ab sofort aktiver in die {s:Betreuung} der {s:Auszubildenden} eingebunden werden und dazu einen Plan {u:erstellen}, wer welche Aufgaben übernimmt.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … erstellen → die Pflicht",
  "s": "Azubi-Betreuung",
  "st": "Z",
  "sa": [],
  "sw": "Betreuung der Auszubildenden → Azubi + Betreuung (так и в названии темы)",
  "sru": "опеки над учениками",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 12,
  "n26": 11,
  "paare": [
   "130321"
  ],
  "tru": "Всех сотрудников вашей фирмы {u:должны} с этого момента активнее привлекать к {s:опеке} над {s:учениками}, и для этого нужно {u:составить} план, кто какие задачи берёт на себя.",
  "ae": {
   "sub": "wir",
   "mid": "uns mehr um die Azubis kümmern",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны больше заниматься учениками",
   "skip": true
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "pausenhof",
  "ex": [
   "130321"
  ],
  "de": "Pausenhof statt Parkplatz",
  "ru": "во дворе — место для перерывов, а не парковка",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} demnächst {u:nicht mehr} im Innenhof {s:parken} können. Die Fläche soll bepflanzt und mit Sitzgelegenheiten für die Pausen ausgestattet werden.",
  "g": "G-G",
  "u": "die Änderung",
  "ua": [
   "? die Streichung"
  ],
  "uw": "nicht mehr parken → die Änderung",
  "s": "Parkplätze",
  "st": "Z",
  "sa": [],
  "sw": "parken → места для парковки → Parkplätze",
  "sru": "парковочных мест",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 12,
  "n26": 11,
  "paare": [
   "130321"
  ],
  "tru": "Все сотрудники вашей фирмы {u:скоро больше не} смогут {s:парковаться} во внутреннем дворе. Площадку должны озеленить и оборудовать местами для сидения на время перерывов.",
  "ae": {
   "sub": "wir",
   "mid": "nicht mehr im Innenhof parken",
   "vb": "dürfen",
   "post": "",
   "ru": "нам больше нельзя парковаться во дворе",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "punkte",
  "ex": [
   "140301"
  ],
  "de": "Mehr Fortbildungen gegen Punkte",
  "ru": "больше обучения — за баллы на купоны",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} {u:mehr} {s:Fortbildungen} {u:besuchen}. Für jede absolvierte Fortbildung erhalten sie Punkte, die später gegen Gutscheine eingetauscht werden können.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [
   "die Erhöhung"
  ],
  "uw": "sollen … besuchen → die Pflicht (mehr → можно die Erhöhung)",
  "s": "Fortbildung",
  "st": "A",
  "sa": [
   "Weiterbildung"
  ],
  "sw": "слово есть в задании (ед. ч.: in Sachen Fortbildung)",
  "sru": "обучения",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 5,
  "n26": 4,
  "paare": [
   "140301"
  ],
  "tru": "Все сотрудники {u:должны} {u:посещать} {u:больше} {s:курсов повышения квалификации}. За каждый пройденный курс они получают баллы, которые потом можно обменять на купоны.",
  "ae": {
   "sub": "wir",
   "mid": "noch mehr Fortbildungen besuchen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны посещать ещё больше курсов",
   "skip": true
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "einsatzorte",
  "ex": [
   "140301"
  ],
  "de": "Verschiedene Einsatzorte",
  "ru": "летом работать в разных филиалах — проезд не оплачивают",
  "txt": "In Ihrer Firma ist geplant, dass alle Mitarbeiterinnen und Mitarbeiter im Sommer an verschiedenen {s:Einsatzorten} arbeiten {u:sollen}. Die {s:Fahrkosten} werden jedoch {u:nicht erstattet}.",
  "g": "G-G",
  "u": "die Änderung",
  "ua": [
   "die Pflicht"
  ],
  "uw": "новый порядок работы → die Änderung",
  "s": "Einsatzorte",
  "st": "A",
  "sa": [
   "Fahrtkosten"
  ],
  "sw": "слово есть в задании (Nominativ: Einsatzorte)",
  "sru": "мест работы",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 5,
  "n26": 4,
  "paare": [
   "140301"
  ],
  "tru": "В вашей фирме планируется, что летом все сотрудники {u:должны} работать на разных {s:объектах}. Однако {s:расходы на дорогу} {u:не возмещаются}.",
  "ae": {
   "sub": "wir",
   "mid": "die Fahrkosten selbst bezahlen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны сами оплачивать дорогу",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "kita_freitag",
  "ex": [
   "140321"
  ],
  "de": "Kita am Freitag geschlossen",
  "ru": "детсад фирмы по пятницам закрыт",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} freitags selbst für eine private {s:Kinderbetreuung} {u:sorgen}. Die Firmen-Kita ist ab sofort an diesem Tag wegen Personalmangels {u:geschlossen}.",
  "g": "G-S",
  "u": "die Änderung",
  "ua": [
   "? die Schließung"
  ],
  "uw": "geschlossen → die Änderung",
  "s": "Kinderbetreuung",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "присмотра за детьми",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 13,
  "n26": 8,
  "paare": [
   "140321"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} по пятницам сами {u:заботиться} о частном {s:присмотре за детьми}. Детский сад фирмы с этого момента в этот день {u:закрыт} из-за нехватки персонала.",
  "ae": {
   "sub": "die Firmen-Kita",
   "mid": "freitags geschlossen",
   "vb": "ist",
   "post": "",
   "ru": "детский сад фирмы по пятницам закрыт",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "hunde",
  "ex": [
   "140321"
  ],
  "de": "Hunde im Büro erlaubt",
  "ru": "собаки в офисе разрешены",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:dürfen} ihre {s:Hunde} ins {s:Büro} mitbringen. Diese Regelung dient der Förderung des Betriebsklimas. Allerdings dürfen die Hunde andere Kolleginnen und Kollegen nicht stören.",
  "g": "G-P",
  "u": "die Änderung",
  "ua": [],
  "uw": "новое правило → die Änderung",
  "s": "Bürohunde",
  "st": "Z",
  "sa": [],
  "sw": "Hunde im Büro → Büro + Hunde → Bürohunde",
  "sru": "собак в офисе",
  "note": "Блок 4: утверждённая вставка «viel Geduld von allen Kollegen».",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 13,
  "n26": 8,
  "paare": [
   "140321"
  ],
  "tru": "Всем сотрудникам вашей фирмы {u:можно} приводить своих {s:собак} в {s:офис}. Это правило служит улучшению атмосферы на работе. Однако собаки не должны мешать другим коллегам.",
  "ae": {
   "sub": "einige Kollegen",
   "mid": "jetzt ihre Hunde ins Büro mitbringen",
   "vb": "dürfen",
   "post": "",
   "ru": "некоторым коллегам теперь можно приводить собак в офис",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "gleitzeit",
  "ex": [
   "150301"
  ],
  "de": "Gleitzeit wird abgeschafft",
  "ru": "скользящий график отменяют",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} {u:fest} von 8:30 bis 17 Uhr arbeiten. Die {s:Gleitzeit} wird {u:abgeschafft}.",
  "g": "G-F",
  "u": "die Änderung",
  "ua": [
   "? die Abschaffung"
  ],
  "uw": "abgeschafft → die Änderung",
  "s": "Gleitzeit",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "скользящего графика",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 10,
  "n26": 9,
  "paare": [
   "150301"
  ],
  "tru": "Все сотрудники {u:должны} работать {u:строго} с 8:30 до 17 часов. {s:Скользящий график} {u:отменяется}.",
  "ae": {
   "sub": "unsere Gleitzeit",
   "mid": "abgeschafft",
   "vb": "wird",
   "post": "",
   "ru": "наш скользящий график отменяют",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "dienstreisen_online",
  "ex": [
   "150301"
  ],
  "de": "Kurze Dienstreisen nur online",
  "ru": "короткие командировки — только онлайн",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter Ihrer Firma {u:sollen} kurze {s:Dienstreisen} zu Kunden in anderen Städten {u:nur noch} virtuell durchführen.",
  "g": "G-P",
  "u": "die Änderung",
  "ua": [
   "? die Umstellung"
  ],
  "uw": "nur noch online → die Änderung",
  "s": "Dienstreisen",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "командировок",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 10,
  "n26": 9,
  "paare": [
   "150301"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} короткие {s:командировки} к клиентам в другие города проводить {u:только} виртуально.",
  "ae": {
   "sub": "wir",
   "mid": "unsere Kunden nur noch online treffen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны встречаться с клиентами только онлайн",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "wb_online",
  "ex": [
   "150321"
  ],
  "de": "Weiterbildungen nur online",
  "ru": "обучение — только онлайн",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} auch im nächsten Jahr wieder an {s:Weiterbildungen} teilnehmen. Diese werden aber {u:ausschließlich} online angeboten.",
  "g": "G-P",
  "u": "die Änderung",
  "ua": [
   "? die Umstellung"
  ],
  "uw": "ausschließlich online → die Änderung",
  "s": "Weiterbildung",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании (ед. ч.)",
  "sru": "повышения квалификации",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 9,
  "n26": 6,
  "paare": [
   "150321"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} и в следующем году снова участвовать в {s:курсах повышения квалификации}. Но предлагаются они {u:исключительно} онлайн.",
  "ae": {
   "sub": "wir",
   "mid": "an Weiterbildungen nur noch online teilnehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны участвовать в обучении только онлайн",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "baeume",
  "ex": [
   "150321"
  ],
  "de": "Einsatz für die Umwelt: Bäume pflanzen",
  "ru": "в выходные — сажать деревья в лесу",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} nach Möglichkeit am kommenden Wochenende an einer {s:Baumpflanzaktion} im Stadtwald {u:teilnehmen}, um das {s:Umweltengagement} der Firma zu unterstützen.",
  "g": "Y3",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … teilnehmen → die Pflicht",
  "s": "Umweltschutz",
  "st": "E",
  "sa": [],
  "sw": "деревья, природа → Umwelt + Schutz",
  "sru": "защиты природы",
  "note": "Акция в выходные → пример 5б-1 (Aktion).",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 9,
  "n26": 6,
  "paare": [
   "150321"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} по возможности в ближайшие выходные {u:принять участие} в {s:акции по посадке деревьев} в городском лесу, чтобы поддержать {s:экологическую деятельность} фирмы.",
  "ae": {
   "sub": "wir",
   "mid": "am Wochenende Bäume pflanzen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны в выходные сажать деревья",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "ausflug_samstag",
  "ex": [
   "160201"
  ],
  "de": "Betriebsausflug am Samstag",
  "ru": "корпоративная поездка в субботу — обязательно",
  "txt": "Der diesjährige {s:Betriebsausflug} soll an einem Samstag stattfinden. Die Teilnahme ist {u:Pflicht}. Dafür können alle Mitarbeiterinnen und Mitarbeiter innerhalb der folgenden zwei Wochen einen freien Tag unter der Woche nehmen.",
  "g": "Y3",
  "u": "die Pflicht",
  "ua": [],
  "uw": "слово Pflicht прямо в задании",
  "s": "Betriebsausflug",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "корпоративной поездки",
  "note": "",
  "comp": true,
  "uRu": "об обязанности",
  "uEigen": false,
  "n": 11,
  "n26": 6,
  "paare": [
   "160201"
  ],
  "tru": "{s:Корпоративная поездка} в этом году должна состояться в субботу. Участие {u:обязательно}. За это все сотрудники могут в течение следующих двух недель взять один свободный день среди недели.",
  "ae": {
   "sub": "wir",
   "mid": "am Samstag zum Betriebsausflug fahren",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны в субботу ехать в корпоративную поездку",
   "skip": true
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "ho_laptop",
  "ex": [
   "160201"
  ],
  "de": "Homeoffice mit privatem Laptop",
  "ru": "удалёнка 1–2 дня — на своём ноутбуке",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} die Möglichkeit bekommen, zukünftig ein bis zwei Tage pro Woche von zu Hause ({s:Homeoffice}) zu arbeiten. Sie {u:sollen} dafür aber ihre privaten {s:Laptops} {u:benutzen}.",
  "g": "G-G",
  "u": "die Änderung",
  "ua": [
   "die Pflicht"
  ],
  "uw": "новое правило работы из дома → die Änderung",
  "s": "Homeoffice",
  "st": "A",
  "sa": [],
  "sw": "слово в названии темы",
  "sru": "удалённой работы",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 11,
  "n26": 6,
  "paare": [
   "160201"
  ],
  "tru": "Все сотрудники {u:должны} получить возможность в будущем один-два дня в неделю работать из дома ({s:удалёнка}). Но для этого они {u:должны} {u:использовать} свои личные {s:ноутбуки}.",
  "ae": {
   "sub": "wir",
   "mid": "im Homeoffice unsere privaten Laptops benutzen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны на удалёнке пользоваться своими личными ноутбуками",
   "skip": false
  },
  "b6": [
   "der hohe Preis",
   "высокая цена"
  ]
 },
 {
  "id": "kamera",
  "ex": [
   "160221"
  ],
  "de": "Videokamera immer an",
  "ru": "на видеоконференциях камера всегда включена",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} die {s:Videokamera} bei {s:Videokonferenzen} {u:immer eingeschaltet} lassen.",
  "g": "G-F",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … eingeschaltet lassen → die Pflicht",
  "s": "Videokonferenzen",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "видеоконференций",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 9,
  "n26": 7,
  "paare": [
   "160221"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} на {s:видеоконференциях} оставлять {s:камеру} {u:всегда включённой}.",
  "ae": {
   "sub": "wir",
   "mid": "die Kamera immer eingeschaltet lassen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны всегда держать камеру включённой",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "urlaubssperre",
  "ex": [
   "160221"
  ],
  "de": "Urlaubssperre wegen Großauftrag",
  "ru": "в августе-сентябре отпуск запрещён (за это 500 €)",
  "txt": "Ihre Firma hat im August und September eine {s:Urlaubs}{u:sperre} wegen eines Großauftrags. Als Ausgleich für den Urlaub wurde vorgeschlagen, eine Geldprämie von 500 Euro zu zahlen.",
  "g": "G-T",
  "u": "die Änderung",
  "ua": [
   "? das Verbot"
  ],
  "uw": "Sperre (запрет) → правило меняют → die Änderung",
  "s": "Urlaub",
  "st": "Z",
  "sa": [],
  "sw": "Urlaubssperre → берёшь первую часть: Urlaub",
  "sru": "отпуска",
  "note": "",
  "comp": true,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 9,
  "n26": 7,
  "paare": [
   "160221"
  ],
  "tru": "В вашей фирме в августе и сентябре действует {u:запрет} {s:отпусков} из-за крупного заказа. В качестве компенсации за отпуск предложили выплатить денежную премию 500 евро.",
  "ae": {
   "sub": "wir",
   "mid": "im August und September keinen Urlaub nehmen",
   "vb": "dürfen",
   "post": "",
   "ru": "нам нельзя брать отпуск в августе и сентябре",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "ueberst_freizeit",
  "ex": [
   "170101",
   "170201"
  ],
  "de": "Überstunden nur als Freizeit",
  "ru": "сверхурочные — только отгулами, без выплаты",
  "txt": "Die Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} ihre {s:Überstunden} zukünftig {u:nur noch} in Form von Freizeit ausgleichen. Die Absprache mit der Abteilungsleitung ist erforderlich. Eine Auszahlung ist {u:nicht mehr} möglich.",
  "g": "G-G",
  "u": "die Änderung",
  "ua": [],
  "uw": "nicht mehr → die Änderung",
  "s": "Überstunden",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "сверхурочных",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 7,
  "n26": 2,
  "paare": [
   "170101"
  ],
  "tru": "Сотрудники вашей фирмы {u:должны} в будущем компенсировать свои {s:сверхурочные} {u:только} свободным временем. Необходимо согласование с руководством отдела. Выплата {u:больше не} возможна.",
  "ae": {
   "sub": "wir",
   "mid": "für Überstunden kein Geld mehr bekommen",
   "vb": "sollen",
   "post": "",
   "ru": "мы больше не должны получать деньги за сверхурочные",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "kurzarbeit",
  "ex": [
   "170101",
   "170201"
  ],
  "de": "Kurzarbeit",
  "ru": "сокращённая работа: на 50 % меньше часов",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} aufgrund der schlechten Auftragslage ab sofort in {s:Kurzarbeit} gehen. Die {s:Arbeitszeit} wird für die gesamte Belegschaft um 50 % {u:verringert}.",
  "g": "G-S",
  "u": "die Verkürzung",
  "ua": [
   "die Senkung"
  ],
  "uw": "verringert (время) → короче → die Verkürzung",
  "s": "Arbeitszeit",
  "st": "A",
  "sa": [
   "Kurzarbeit"
  ],
  "sw": "слово есть в задании",
  "sru": "рабочего времени",
  "note": "",
  "comp": false,
  "uRu": "о сокращении",
  "uEigen": true,
  "n": 7,
  "n26": 2,
  "paare": [
   "170101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} из-за малого числа заказов сразу перейти на {s:сокращённую работу}. {s:Рабочее время} для всего персонала {u:уменьшается} на 50 %.",
  "ae": {
   "sub": "wir",
   "mid": "nur noch halb so viel arbeiten",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны работать вдвое меньше",
   "skip": false
  },
  "b6": [
   "der Verlust unseres Einkommens",
   "потеря нашего дохода"
  ]
 },
 {
  "id": "weihnachten_neujahr",
  "ex": [
   "170221"
  ],
  "de": "Zwei Urlaubstage für Weihnachten–Neujahr",
  "ru": "отдать 2 дня отпуска на каникулы между праздниками",
  "txt": "Alle Mitarbeitenden Ihrer Firma {u:sollen} {u:auf} zwei Tage ihres {s:Urlaubs} {u:verzichten}, damit die Betriebsferien zwischen Weihnachten und Neujahr abgedeckt sind.",
  "g": "G-F",
  "u": "die Pflicht",
  "ua": [
   "die Änderung"
  ],
  "uw": "sollen … verzichten → die Pflicht",
  "s": "Urlaub",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании (Nominativ: Urlaub, без -s)",
  "sru": "отпуска",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 10,
  "n26": 8,
  "paare": [
   "170221"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} {u:отказаться от} двух дней своего {s:отпуска}, чтобы покрыть каникулы предприятия между Рождеством и Новым годом.",
  "ae": {
   "sub": "wir",
   "mid": "auf zwei Urlaubstage verzichten",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны отказаться от двух дней отпуска",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "innenhof",
  "ex": [
   "170221"
  ],
  "de": "Innenhof gestalten und pflegen",
  "ru": "обустроить двор и ухаживать за ним в выходные",
  "txt": "Alle Mitarbeitenden Ihrer Firma {u:sollen} helfen, den {s:Innenhof} zu einem Aufenthaltsbereich für die Pausen zu {u:gestalten}. Sie {u:sollen} ihn in ihrer Freizeit am Wochenende {u:pflegen}.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … gestalten / pflegen → die Pflicht",
  "s": "Gartenarbeit",
  "st": "E",
  "sa": [
   "Innenhof"
  ],
  "sw": "ухаживать за двором = работа в саду → Garten + Arbeit",
  "sru": "работы в саду",
  "note": "Похоже на образец №27 (Firmengarten).",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 10,
  "n26": 8,
  "paare": [
   "170221"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} помочь {u:превратить} {s:внутренний двор} в зону отдыха для перерывов. Они {u:должны} {u:ухаживать} за ним в своё свободное время по выходным.",
  "ae": {
   "sub": "wir",
   "mid": "am Wochenende den Innenhof pflegen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны в выходные ухаживать за двором",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "umwelt_abo",
  "ex": [
   "180101",
   "180201"
  ],
  "de": "Umweltschutz: Auto stehen lassen",
  "ru": "оставить машину — за это бесплатный проездной",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} {u:motiviert} werden, aus Gründen des {s:Umweltschutzes} ab sofort das Auto stehen zu lassen. Dafür erhalten sie ein kostenloses Jahresabo für Bus und Bahn.",
  "g": "R1",
  "u": "die Änderung",
  "ua": [],
  "uw": "новое правило → die Änderung",
  "s": "Mobilität",
  "st": "E",
  "sa": [
   "Umweltschutz"
  ],
  "sw": "как добираться на работу → Mobilität",
  "sru": "проезда на работу",
  "note": "Подарок + экология, добровольно — бери «Ein Urlaubstag für Fortbildungen».",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 8,
  "n26": 4,
  "paare": [
   "180101"
  ],
  "tru": "Всех сотрудников вашей фирмы {u:должны} {u:мотивировать} ради {s:защиты окружающей среды} с этого момента не пользоваться машиной. За это они получают бесплатный годовой проездной на автобус и поезд."
 },
 {
  "id": "urlaubstag_fortb",
  "ex": [
   "180101",
   "180201"
  ],
  "de": "Ein Urlaubstag für Fortbildungen",
  "ru": "на обучение — брать день отпуска",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} ab dem kommenden Jahr für {s:Fortbildungen} einen Urlaubstag {u:nehmen}. Die Fortbildungen werden aber weiterhin von der Firma bezahlt.",
  "g": "G-T",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … nehmen → die Pflicht",
  "s": "Fortbildung",
  "st": "A",
  "sa": [
   "Urlaub"
  ],
  "sw": "слово есть в задании (ед. ч.)",
  "sru": "обучения",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 8,
  "n26": 4,
  "paare": [
   "180101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} со следующего года для {s:курсов повышения квалификации} {u:брать} день отпуска. Но сами курсы по-прежнему оплачивает фирма.",
  "ae": {
   "sub": "wir",
   "mid": "für Fortbildungen einen Urlaubstag nehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны ради обучения брать день отпуска",
   "skip": false
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 },
 {
  "id": "papier",
  "ex": [
   "180221"
  ],
  "de": "Papierverbrauch begrenzen",
  "ru": "меньше бумаги и копий — ради экологии",
  "txt": "Das Unternehmen hat beschlossen, aus Gründen des Umweltschutzes den {s:Papierverbrauch} zu {u:minimieren} und die Anzahl der Kopien pro Mitarbeiter zu {u:begrenzen}.",
  "g": "Y4",
  "u": "die Senkung",
  "ua": [
   "die Änderung",
   "? die Einschränkung"
  ],
  "uw": "minimieren / begrenzen → меньше → die Senkung",
  "s": "Papierverbrauch",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "расхода бумаги",
  "note": "",
  "comp": false,
  "uRu": "о снижении",
  "uEigen": true,
  "n": 8,
  "n26": 6,
  "paare": [
   "180221"
  ],
  "tru": "Компания решила ради защиты окружающей среды {u:свести к минимуму} {s:расход бумаги} и {u:ограничить} число копий на одного сотрудника.",
  "ae": {
   "sub": "wir",
   "mid": "weniger drucken und kopieren",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны меньше печатать и копировать",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "spenden",
  "ex": [
   "180221"
  ],
  "de": "Kleidung spenden",
  "ru": "добровольно сдать детскую одежду на благотворительность",
  "txt": "Alle Mitarbeitenden Ihrer Firma können sich {u:auf Wunsch} an einer {s:Sammelaktion} für Kinderkleidung beteiligen. Der gesamte Erlös kommt einer {s:Spende} zugute.",
  "g": "R4",
  "u": "die Änderung",
  "ua": [],
  "uw": "новая акция → die Änderung",
  "s": "Spenden",
  "st": "Z",
  "sa": [],
  "sw": "Spende → мн. ч. Spenden",
  "sru": "пожертвований",
  "note": "Добровольно — против нечего сказать. Бери Papierverbrauch.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 8,
  "n26": 6,
  "paare": [
   "180221"
  ],
  "tru": "Все сотрудники вашей фирмы могут {u:по желанию} участвовать в {s:сборе} детской одежды. Вся выручка идёт на {s:пожертвование}."
 },
 {
  "id": "ausflug_essen",
  "ex": [
   "190101",
   "190201"
  ],
  "de": "Betriebsausflug mit eigenem Essen",
  "ru": "на корпоративную поездку — своя еда",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:müssen} ihr {s:Essen} für einen {s:Betriebsausflug} selbst {u:mitbringen}, weil die Firma Geld sparen möchte.",
  "g": "Y3",
  "u": "die Pflicht",
  "ua": [],
  "uw": "müssen … mitbringen → die Pflicht",
  "s": "Verpflegung",
  "st": "E",
  "sa": [
   "Betriebsausflug"
  ],
  "sw": "еда в поездке = питание → Verpflegung (проще: Betriebsausflug из задания)",
  "sru": "питания",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 7,
  "n26": 4,
  "paare": [
   "190101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:обязаны} сами {u:принести} себе {s:еду} на {s:корпоративную поездку}, потому что фирма хочет сэкономить.",
  "ae": {
   "sub": "wir",
   "mid": "unser Essen selbst mitbringen",
   "vb": "müssen",
   "post": "",
   "ru": "мы обязаны сами приносить себе еду",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "freizeitbad",
  "ex": [
   "190101",
   "190201"
  ],
  "de": "Kostenlose Freizeitbadkarte",
  "ru": "бесплатный годовой абонемент в бассейн",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:bekommen} von der Firma eine {u:kostenlose} Jahreskarte für das {s:Freizeitbad} der Stadt, um Alltagsstress abzubauen.",
  "g": "R1",
  "u": "die Änderung",
  "ua": [
   "? die Einführung"
  ],
  "uw": "новое предложение → die Änderung",
  "s": "Freizeitangebote",
  "st": "E",
  "sa": [],
  "sw": "бассейн = досуг → Freizeit + Angebote",
  "sru": "досуга",
  "note": "Подарок — бери Betriebsausflug mit eigenem Essen.",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 7,
  "n26": 4,
  "paare": [
   "190101"
  ],
  "tru": "Все сотрудники вашей фирмы {u:получают} от фирмы {u:бесплатный} годовой абонемент в городской {s:аквапарк}, чтобы снимать повседневный стресс."
 },
 {
  "id": "bahn_reisen",
  "ex": [
   "190221"
  ],
  "de": "Geschäftsreisen mit der Bahn statt mit dem Auto",
  "ru": "командировки — на поезде, а не на машине",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sind angehalten}, für {s:Geschäftsreisen} vermehrt die Bahn {u:anstelle} des eigenen Autos zu nutzen.",
  "g": "Y4",
  "u": "die Änderung",
  "ua": [],
  "uw": "anstelle → одно вместо другого → die Änderung",
  "s": "Dienstreisen",
  "st": "E",
  "sa": [
   "Geschäftsreisen"
  ],
  "sw": "Geschäftsreisen = Dienstreisen (можно и слово из задания)",
  "sru": "командировок",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 7,
  "n26": 5,
  "paare": [
   "190221"
  ],
  "tru": "Всем сотрудникам вашей фирмы {u:предписано} в {s:командировках} чаще пользоваться поездом {u:вместо} собственной машины.",
  "ae": {
   "sub": "wir",
   "mid": "auf Dienstreisen die Bahn statt des Autos nehmen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны ездить в командировки на поезде, а не на машине",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "getraenke",
  "ex": [
   "190221"
  ],
  "de": "Getränke nicht mehr bereitgestellt",
  "ru": "кофе и напитки — теперь приносить из дома",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma {u:sollen} Kaffee und andere {s:Getränke} ab sofort von zu Hause {u:mitbringen}, da die Firma diese {u:nicht mehr} bereitstellt.",
  "g": "G-S",
  "u": "die Änderung",
  "ua": [
   "? die Streichung"
  ],
  "uw": "nicht mehr → die Änderung",
  "s": "Getränke",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "напитков",
  "note": "",
  "comp": false,
  "uRu": "об изменении",
  "uEigen": true,
  "n": 7,
  "n26": 5,
  "paare": [
   "190221"
  ],
  "tru": "Все сотрудники вашей фирмы {u:должны} с этого момента {u:приносить} кофе и другие {s:напитки} из дома, так как фирма их {u:больше не} предоставляет.",
  "ae": {
   "sub": "wir",
   "mid": "unseren Kaffee von zu Hause mitbringen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны приносить кофе из дома",
   "skip": false
  },
  "b6": [
   "der zusätzliche Stress",
   "дополнительный стресс"
  ]
 },
 {
  "id": "energie",
  "ex": [
   "200221"
  ],
  "de": "Energie sparen: weniger heizen",
  "ru": "меньше топить — работать в флисовых куртках",
  "txt": "In der Firma soll {s:Energie} gespart und {u:nicht mehr so viel} {s:geheizt} werden. Wenn ihnen zu kalt ist, können die Mitarbeitenden im Winter in Fleecejacken arbeiten, die sie kostenlos von der Firma bekommen.",
  "g": "G-S",
  "u": "die Senkung",
  "ua": [
   "die Änderung"
  ],
  "uw": "nicht mehr so viel → меньше → die Senkung",
  "s": "Heiztemperatur",
  "st": "Z",
  "sa": [
   "Energie"
  ],
  "sw": "heizen + Temperatur → Heiztemperatur (или Energie из задания)",
  "sru": "температуры отопления",
  "note": "Есть образец №15. Пример: 5б-3.",
  "comp": false,
  "uRu": "о снижении",
  "uEigen": true,
  "n": 1,
  "n26": 0,
  "paare": [
   "200221"
  ],
  "tru": "В фирме нужно экономить {s:энергию} и {u:не так сильно} {s:топить}, как раньше. Если сотрудникам слишком холодно, зимой они могут работать во флисовых куртках, которые бесплатно получают от фирмы.",
  "ae": {
   "sub": "wir",
   "mid": "im Winter weniger heizen",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны зимой меньше топить",
   "skip": false
  },
  "b6": [
   "die strenge Kontrolle",
   "строгий контроль"
  ]
 },
 {
  "id": "teambuilding",
  "ex": [
   "200221"
  ],
  "de": "Teambuilding-Event am Wochenende",
  "ru": "тимбилдинг в другом городе в выходные",
  "txt": "Alle Mitarbeiterinnen und Mitarbeiter {u:sollen} an einem {s:Teambuilding}-Event in einer anderen Stadt {u:am Wochenende} {u:teilnehmen}.",
  "g": "Y3",
  "u": "die Pflicht",
  "ua": [],
  "uw": "sollen … teilnehmen → die Pflicht",
  "s": "Teambuilding",
  "st": "A",
  "sa": [],
  "sw": "слово есть в задании",
  "sru": "тимбилдинга",
  "note": "",
  "comp": false,
  "uRu": "об обязанности",
  "uEigen": true,
  "n": 1,
  "n26": 0,
  "paare": [
   "200221"
  ],
  "tru": "Все сотрудники {u:должны} {u:в выходные} {u:принять участие} в {s:тимбилдинге} в другом городе.",
  "ae": {
   "sub": "wir",
   "mid": "am Wochenende zum Teambuilding in eine andere Stadt fahren",
   "vb": "sollen",
   "post": "",
   "ru": "мы должны в выходные ехать на тимбилдинг в другой город",
   "skip": true
  },
  "b6": [
   "der Verlust unserer Freizeit",
   "потеря нашего свободного времени"
  ]
 }
];
const PAARE = [
 {
  "nr": "010301",
  "a": "zusatz",
  "b": "krank",
  "n": 5,
  "n26": 0
 },
 {
  "nr": "010321",
  "a": "jobticket",
  "b": "zeitmgmt",
  "n": 8,
  "n26": 1
 },
 {
  "nr": "010401",
  "a": "zusatz",
  "b": "krank",
  "n": 20,
  "n26": 20
 },
 {
  "nr": "010421",
  "a": "jobticket",
  "b": "zeitmgmt",
  "n": 19,
  "n26": 16
 },
 {
  "nr": "020201",
  "a": "handy_pause",
  "b": "urlaub_eltern",
  "n": 4,
  "n26": 0
 },
 {
  "nr": "020301",
  "a": "zeitmgmt",
  "b": "keine_ueberst",
  "n": 22,
  "n26": 17
 },
 {
  "nr": "020321",
  "a": "ueberst_unbezahlt",
  "b": "handy_pause",
  "n": 24,
  "n26": 16
 },
 {
  "nr": "030201",
  "a": "wb_2x",
  "b": "parken_50",
  "n": 6,
  "n26": 0
 },
 {
  "nr": "030301",
  "a": "chat",
  "b": "parken_kunden",
  "n": 5,
  "n26": 1
 },
 {
  "nr": "030302",
  "a": "umzug",
  "b": "parken_kunden",
  "n": 19,
  "n26": 16
 },
 {
  "nr": "030321",
  "a": "wb_2x",
  "b": "fitness15",
  "n": 9,
  "n26": 0
 },
 {
  "nr": "030421",
  "a": "erreichbar",
  "b": "fitness15",
  "n": 10,
  "n26": 10
 },
 {
  "nr": "040201",
  "a": "fruehstueck",
  "b": "vegan",
  "n": 3,
  "n26": 0
 },
 {
  "nr": "040301",
  "a": "umzug",
  "b": "fitness35",
  "n": 24,
  "n26": 19
 },
 {
  "nr": "040321",
  "a": "handy_chefs",
  "b": "weihnachten_reise",
  "n": 21,
  "n26": 13
 },
 {
  "nr": "050201",
  "a": "grossraum",
  "b": null,
  "n": 5,
  "n26": 0
 },
 {
  "nr": "050301",
  "a": "mda",
  "b": "spanisch",
  "n": 17,
  "n26": 14
 },
 {
  "nr": "050321",
  "a": "italien",
  "b": "leih",
  "n": 23,
  "n26": 14
 },
 {
  "nr": "060201",
  "a": "kita247",
  "b": "samstag_essen",
  "n": 8,
  "n26": 0
 },
 {
  "nr": "060301",
  "a": "kantine",
  "b": "heizen",
  "n": 16,
  "n26": 15
 },
 {
  "nr": "060321",
  "a": "resturlaub",
  "b": "geraete",
  "n": 19,
  "n26": 15
 },
 {
  "nr": "070201",
  "a": "fortb_samstag",
  "b": "bindung",
  "n": 6,
  "n26": 0
 },
 {
  "nr": "070301",
  "a": "bonus_urlaub",
  "b": "sozial",
  "n": 15,
  "n26": 14
 },
 {
  "nr": "070321",
  "a": "erstehilfe",
  "b": "kommtraining",
  "n": 21,
  "n26": 17
 },
 {
  "nr": "080101",
  "a": "firmenhandy",
  "b": "we_feiertage",
  "n": 10,
  "n26": 0
 },
 {
  "nr": "080201",
  "a": "urlaub_okt",
  "b": "dienstkleidung",
  "n": 14,
  "n26": 11
 },
 {
  "nr": "080221",
  "a": "privattel",
  "b": "homeoffice1",
  "n": 14,
  "n26": 12
 },
 {
  "nr": "090101",
  "a": "wb_kunden",
  "b": "homeoffice_mehr",
  "n": 5,
  "n26": 0
 },
 {
  "nr": "090202",
  "a": "bueromoebel",
  "b": "gesundheit",
  "n": 6,
  "n26": 5
 },
 {
  "nr": "090222",
  "a": "elternzeit",
  "b": "chat_kuendigung",
  "n": 11,
  "n26": 10
 },
 {
  "nr": "100101",
  "a": "samstag120",
  "b": "laptop",
  "n": 3,
  "n26": 0
 },
 {
  "nr": "100201",
  "a": "schulen",
  "b": "raucher",
  "n": 11,
  "n26": 8
 },
 {
  "nr": "100221",
  "a": "lohnabrechnung",
  "b": "betriebsferien",
  "n": 5,
  "n26": 4
 },
 {
  "nr": "110101",
  "a": "desksharing",
  "b": "parken20",
  "n": 9,
  "n26": 0
 },
 {
  "nr": "110201",
  "a": "obst",
  "b": "glas",
  "n": 4,
  "n26": 3
 },
 {
  "nr": "110221",
  "a": "dresscode",
  "b": "aufraeumen",
  "n": 10,
  "n26": 8
 },
 {
  "nr": "120101",
  "a": "fortb5",
  "b": "firmenraeume",
  "n": 6,
  "n26": 0
 },
 {
  "nr": "120201",
  "a": "englisch",
  "b": "geburtstag",
  "n": 7,
  "n26": 5
 },
 {
  "nr": "120221",
  "a": "viertage",
  "b": "essverbot",
  "n": 8,
  "n26": 7
 },
 {
  "nr": "130101",
  "a": "handy_kueche",
  "b": "fahrgemeinschaft",
  "n": 1,
  "n26": 0
 },
 {
  "nr": "130201",
  "a": "konflikt",
  "b": "fahrrad",
  "n": 4,
  "n26": 0
 },
 {
  "nr": "130301",
  "a": "kurzkleidung",
  "b": "chat",
  "n": 9,
  "n26": 6
 },
 {
  "nr": "130321",
  "a": "azubi",
  "b": "pausenhof",
  "n": 12,
  "n26": 11
 },
 {
  "nr": "140301",
  "a": "punkte",
  "b": "einsatzorte",
  "n": 5,
  "n26": 4
 },
 {
  "nr": "140321",
  "a": "kita_freitag",
  "b": "hunde",
  "n": 13,
  "n26": 8
 },
 {
  "nr": "150301",
  "a": "gleitzeit",
  "b": "dienstreisen_online",
  "n": 10,
  "n26": 9
 },
 {
  "nr": "150321",
  "a": "wb_online",
  "b": "baeume",
  "n": 9,
  "n26": 6
 },
 {
  "nr": "160201",
  "a": "ausflug_samstag",
  "b": "ho_laptop",
  "n": 11,
  "n26": 6
 },
 {
  "nr": "160221",
  "a": "kamera",
  "b": "urlaubssperre",
  "n": 9,
  "n26": 7
 },
 {
  "nr": "170101",
  "a": "ueberst_freizeit",
  "b": "kurzarbeit",
  "n": 7,
  "n26": 2
 },
 {
  "nr": "170221",
  "a": "weihnachten_neujahr",
  "b": "innenhof",
  "n": 10,
  "n26": 8
 },
 {
  "nr": "180101",
  "a": "umwelt_abo",
  "b": "urlaubstag_fortb",
  "n": 8,
  "n26": 4
 },
 {
  "nr": "180221",
  "a": "papier",
  "b": "spenden",
  "n": 8,
  "n26": 6
 },
 {
  "nr": "190101",
  "a": "ausflug_essen",
  "b": "freizeitbad",
  "n": 7,
  "n26": 4
 },
 {
  "nr": "190221",
  "a": "bahn_reisen",
  "b": "getraenke",
  "n": 7,
  "n26": 5
 },
 {
  "nr": "200201",
  "a": "handy_kueche",
  "b": "fahrgemeinschaft",
  "n": 15,
  "n26": 11
 },
 {
  "nr": "200221",
  "a": "energie",
  "b": "teambuilding",
  "n": 1,
  "n26": 0
 }
];
