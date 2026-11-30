# Полный перечень проверенных уроков

Порядок учебного маршрута и причины дополнительной проверки. Педагогическая экспертиза всех редакций ещё не выполнена. Термины и границы: [CURRICULUM_AUDIT.md](CURRICULUM_AUDIT.md). Этот файл формирует `npm run audit:curriculum`.

## Пианино


### 1. Ориентиры и отдельные пальцы

Найти опоры C/F, спокойно нажать и отпустить звук каждой рукой отдельно.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course01-01 | Правая: найди C4 / До | 8 | 54 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course01-02 | Левая: найди C3 / До | 8 | 54 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course01-03 | Правая: C–D пальцами 1–2 | 8 | 56 | MIDI-челлендж | сначала course01-01 |
| course01-05 | Ориентиры C и F правой рукой | 8 | 52 | MIDI-челлендж | сначала course01-01 |
| course01-04 | Левая: C–D пальцами 5–4 | 8 | 56 | MIDI-челлендж | сначала course01-02 |
| detail-p-release-01 | Правая: окончание одного звука | 4 | 56 | MIDI-челлендж | сначала course01-01 |

### 2. Пять пальцев и простой пульс

Соседние ноты, возврат, повтор и пауза без смещения кисти.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course04-01 | Четверти: раз-и, два-и | 8 | 60 | MIDI-челлендж | сначала course01-01; сначала detail-p-release-01 |
| course04-02 | Половинные: держим две доли | 4 | 60 | MIDI-челлендж | сначала course04-01; сначала detail-p-release-01 |
| detail-p-left-half-01 | Левая: половинные мизинцем | 4 | 56 | MIDI-челлендж | сначала course01-02 |
| course04-03 | Целые: держим четыре доли | 2 | 56 | MIDI-челлендж | сначала course04-02 |
| detail-p-left-whole-01 | Левая: целые мизинцем | 2 | 56 | MIDI-челлендж | сначала detail-p-left-half-01 |

### 1. Ориентиры и отдельные пальцы

Найти опоры C/F, спокойно нажать и отпустить звук каждой рукой отдельно.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-release-02 | Левая: окончание одного звука | 4 | 56 | MIDI-челлендж | сначала course01-02 |
| detail-p-release-03 | Правая: две ноты с просветом | 6 | 56 | MIDI-челлендж | сначала detail-p-release-01 |
| detail-p-release-04 | Левая: две ноты с просветом | 6 | 56 | MIDI-челлендж | сначала detail-p-release-02 |

### 2. Пять пальцев и простой пульс

Соседние ноты, возврат, повтор и пауза без смещения кисти.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course03-01 | Пальцы 5–4: C–D | 8 | 56 | MIDI-челлендж | сначала course01-04; сначала detail-p-release-04 |
| course03-02 | Пальцы 5–4–3: C–D–E | 10 | 58 | MIDI-челлендж | сначала course03-01; сначала detail-p-release-02 |
| detail-p-left-eighth-pairs-01 | Левая: две ровные восьмые на «два-и» | 10 | 48 | MIDI-челлендж | сначала course03-02; сначала course04-01; сначала detail-p-release-02 |
| detail-p-left-upper-position-01 | Левая: ми–фа–соль пальцами 3–2–1 | 10 | 52 | MIDI-челлендж | сначала course03-02; сначала detail-p-release-02 |
| course03-03 | Пять пальцев вверх | 10 | 58 | MIDI-челлендж | сначала detail-p-left-upper-position-01; сначала course03-02 |
| course03-04 | Пять пальцев вниз | 10 | 58 | MIDI-челлендж | сначала course03-03; сначала detail-p-left-upper-position-01 |
| course03-05 | Вверх и вниз без остановки | 18 | 62 | MIDI-челлендж | сначала course03-04; сначала course03-03; сначала detail-p-left-upper-position-01 |
| course03-06 | Соседние пары левой | 16 | 60 | MIDI-челлендж | сначала course03-05; сначала detail-p-left-upper-position-01; сначала detail-p-release-02 |
| course03-07 | Скачки C–E–G | 10 | 60 | MIDI-челлендж | сначала course03-06; сначала course03-05; сначала detail-p-left-upper-position-01 |
| course03-08 | Мини-экзамен левой руки | 18 | 64 | MIDI-челлендж | сначала course03-07; сначала course03-06; сначала course03-05; сначала detail-p-left-upper-position-01 |

### 3. Простые мелодии и перенос позиции

Короткие знакомые фразы, отдельно каждой рукой; переносить кисть после отпускания.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-left-triple-pulse-01 | Левая: две доли звука и пауза в 3/4 | 3 | 48 | MIDI-челлендж | сначала course03-08; сначала detail-p-release-02 |
| detail-p-cross-03 | Левая: 1 → 3 на G3–A3 | 4 | 44 | MIDI-челлендж | сначала course03-08; сначала detail-p-release-02 |
| detail-p-cross-04 | Левая: 3 → 1 на A3–G3 | 4 | 44 | MIDI-челлендж | сначала detail-p-cross-03 |

### 2. Пять пальцев и простой пульс

Соседние ноты, возврат, повтор и пауза без смещения кисти.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-legato-01 | Правая: соединить C4 и D4 | 6 | 56 | MIDI-челлендж | сначала course01-03; сначала detail-p-release-03 |
| detail-p-legato-02 | Левая: соединить C3 и D3 | 6 | 56 | MIDI-челлендж | сначала detail-p-legato-01 |
| detail-p-legato-03 | Правая: дуга из трёх нот | 5 | 56 | MIDI-челлендж | сначала detail-p-legato-01 |
| detail-p-legato-04 | Левая: дуга из трёх нот | 5 | 56 | MIDI-челлендж | сначала detail-p-legato-03 |
| detail-p-legato-pairs-03 | Левая: передача 3–2 на E3–F3 | 4 | 52 | MIDI-челлендж | сначала detail-p-legato-04; сначала course03-03 |
| detail-p-legato-pairs-04 | Левая: передача 2–1 на F3–G3 | 4 | 52 | MIDI-челлендж | сначала detail-p-legato-pairs-03; сначала course03-03 |
| detail-p-position-skips-03 | Левая: C3–E3 пальцами 5–3 | 4 | 52 | MIDI-челлендж | сначала course03-03; сначала detail-p-legato-04 |
| detail-p-improv-three-key-answer-left-01 | Левая: свой басовый ответ к C3 | 8 | 48 | Практика | сначала detail-p-legato-04; сначала detail-p-position-skips-03; сначала course04-01; сначала detail-p-release-02 |
| detail-p-position-skips-04 | Левая: D3–F3 пальцами 4–2 | 4 | 52 | MIDI-челлендж | сначала detail-p-position-skips-03; сначала detail-p-legato-pairs-03 |
| detail-p-improv-rhythm-choice-left-01 | Левая: выбери долю для двух восьмых | 9 | 48 | Практика | сначала detail-p-left-eighth-pairs-01; сначала detail-p-improv-three-key-answer-left-01; сначала detail-p-release-02 |
| detail-p-position-skips-05 | Левая: E3–G3 пальцами 3–1 | 4 | 52 | MIDI-челлендж | сначала detail-p-position-skips-04; сначала detail-p-legato-pairs-04 |
| detail-p-improv-quarter-rest-choice-left-01 | Левая: выбери долю тишины в ответе | 7 | 48 | Практика | сначала course01-02; сначала course03-02; сначала detail-p-improv-three-key-answer-left-01; сначала detail-p-release-02 |
| detail-p-staccato-01 | Правая: короткое C4 | 4 | 56 | MIDI-челлендж | сначала course03-04; сначала detail-p-legato-04 |
| detail-p-staccato-02 | Левая: короткое C3 | 4 | 56 | MIDI-челлендж | сначала detail-p-staccato-01 |
| detail-p-staccato-03 | Правая: короткие соседние ноты | 5 | 56 | MIDI-челлендж | сначала detail-p-staccato-02 |
| detail-p-staccato-04 | Левая: короткие соседние ноты | 5 | 56 | MIDI-челлендж | сначала detail-p-staccato-03 |
| course02-01 | Пальцы 1–2: C–D | 8 | 58 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course02-02 | Пальцы 1–2–3: C–D–E | 10 | 60 | MIDI-челлендж | сначала course02-01; сначала detail-p-release-01 |
| detail-p-right-upper-position-01 | Правая: ми–фа–соль пальцами 3–4–5 | 10 | 52 | MIDI-челлендж | сначала course02-02; сначала detail-p-release-01 |
| course02-03 | Пять пальцев вверх | 10 | 60 | MIDI-челлендж | сначала detail-p-right-upper-position-01; сначала course02-02 |
| detail-p-legato-pairs-01 | Правая: передача 3–4 на E4–F4 | 4 | 52 | MIDI-челлендж | сначала detail-p-legato-03; сначала course02-03 |
| detail-p-legato-pairs-02 | Правая: передача 4–5 на F4–G4 | 4 | 52 | MIDI-челлендж | сначала detail-p-legato-pairs-01; сначала course02-03 |
| detail-p-position-skips-01 | Правая: D4–F4 пальцами 2–4 | 4 | 52 | MIDI-челлендж | сначала course02-03; сначала detail-p-legato-pairs-01 |
| detail-p-position-skips-02 | Правая: E4–G4 пальцами 3–5 | 4 | 52 | MIDI-челлендж | сначала detail-p-position-skips-01; сначала detail-p-legato-pairs-02 |
| course02-04 | Пять пальцев вниз | 10 | 60 | MIDI-челлендж | сначала course02-03; сначала detail-p-right-upper-position-01 |
| course02-05 | Вверх и вниз без остановки | 18 | 64 | MIDI-челлендж | сначала course02-04; сначала course02-03; сначала detail-p-right-upper-position-01 |
| detail-p-staccato-right-outer-01 | Правая: короткие соль–фа–ми | 5 | 48 | MIDI-челлендж | сначала detail-p-staccato-03; сначала detail-p-right-upper-position-01; сначала course02-04 |

### 3. Простые мелодии и перенос позиции

Короткие знакомые фразы, отдельно каждой рукой; переносить кисть после отпускания.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course04-07 | Размер 3/4: вальсовый счёт | 12 | 66 | MIDI-челлендж | сначала course04-01; сначала course02-05 |

### 2. Пять пальцев и простой пульс

Соседние ноты, возврат, повтор и пауза без смещения кисти.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course02-06 | Соседние пары | 16 | 62 | MIDI-челлендж | сначала course02-05; сначала detail-p-right-upper-position-01; сначала detail-p-release-01 |
| course02-07 | Шаги и скачки C–E–G | 9 | 62 | MIDI-челлендж | сначала course02-06; сначала course02-05; сначала detail-p-right-upper-position-01 |
| detail-p-improv-three-key-answer-right-01 | Правая: свой ответ из C4–D4–E4 | 8 | 48 | Практика | сначала course02-02; сначала course02-07; сначала course04-01; сначала detail-p-release-01 |
| course02-08 | Мини-экзамен правой руки | 18 | 66 | MIDI-челлендж | сначала course02-07; сначала course02-06; сначала course02-05; сначала detail-p-right-upper-position-01 |

### 4. Согласование рук

Сначала чередовать руки, затем соединять простые одновременные движения.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course01-06 | Две руки: опорные C и G по очереди | 8 | 56 | MIDI-челлендж | сначала course01-01; сначала course01-02; сначала course02-08; сначала course03-08 |
| course01-07 | Две руки: C одновременно | 8 | 52 | MIDI-челлендж | сначала course01-06; сначала course02-08; сначала course03-08 |
| detail-p-hands-01 | Чередование опор C3 и C4 | 6 | 56 | MIDI-челлендж | сначала course01-07 |
| detail-p-hands-02 | Два C вместе | 8 | 56 | MIDI-челлендж | сначала detail-p-hands-01 |
| detail-p-hands-03 | Противоположное движение двух рук | 10 | 56 | MIDI-челлендж | сначала detail-p-hands-02 |
| detail-p-hands-04 | Бас и ответ правой руки | 8 | 56 | MIDI-челлендж | сначала detail-p-hands-03 |
| course01-08 | Проверка ориентиров без взгляда | 10 | 58 | MIDI-челлендж | сначала course01-03; сначала course01-04; сначала course01-06; сначала course01-07 |

### 2. Пять пальцев и простой пульс

Соседние ноты, возврат, повтор и пауза без смещения кисти.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-improv-quarter-rest-choice-right-01 | Правая: выбери долю тишины в ответе | 7 | 48 | Практика | сначала course01-01; сначала course02-02; сначала detail-p-improv-three-key-answer-right-01; сначала detail-p-release-01 |

### 3. Простые мелодии и перенос позиции

Короткие знакомые фразы, отдельно каждой рукой; переносить кисть после отпускания.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-cross-01 | Правая: 3 → 1 на E4–F4 | 4 | 44 | MIDI-челлендж | сначала course02-08; сначала detail-p-release-01 |
| detail-p-cross-02 | Правая: 1 → 3 на F4–E4 | 4 | 44 | MIDI-челлендж | сначала detail-p-cross-01 |

### 2. Пять пальцев и простой пульс

Соседние ноты, возврат, повтор и пауза без смещения кисти.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-dyads-01 | Правая: терция 1–3 | 8 | 56 | MIDI-челлендж | сначала course02-08; сначала detail-p-release-01 |
| detail-p-dyads-02 | Правая: терция 2–4 | 8 | 56 | MIDI-челлендж | сначала detail-p-dyads-01; сначала course02-08 |
| detail-p-dyads-03 | Левая: терция 5–3 | 8 | 56 | MIDI-челлендж | сначала course03-08; сначала detail-p-release-02 |
| detail-p-dyads-04 | Левая: терция 4–2 | 8 | 56 | MIDI-челлендж | сначала detail-p-dyads-03; сначала course03-08 |
| course04-05 | Пауза в одну долю | 6 | 60 | MIDI-челлендж | сначала course04-01; сначала course02-02; сначала detail-p-release-01 |
| detail-p-rhythm-01 | Длинный звук на четыре доли | 2 | 56 | MIDI-челлендж | сначала course04-03 |
| detail-p-rhythm-02 | Половинные и четверти | 6 | 56 | MIDI-челлендж | сначала detail-p-rhythm-01 |
| detail-p-rhythm-03 | Пауза — тоже доля | 4 | 56 | MIDI-челлендж | сначала detail-p-rhythm-02 |
| detail-p-rhythm-final-rest-01 | Полная доля тишины после последней ноты | 2 | 56 | MIDI-челлендж | сначала detail-p-rhythm-03; сначала detail-p-release-01 |
| detail-p-rhythm-04 | Две восьмые на одну долю | 8 | 48 | MIDI-челлендж | сначала detail-p-rhythm-03 |

### 3. Простые мелодии и перенос позиции

Короткие знакомые фразы, отдельно каждой рукой; переносить кисть после отпускания.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course04-06 | Восьмые парами | 16 | 60 | MIDI-челлендж | сначала detail-p-rhythm-04; сначала course02-05; сначала course04-05 |
| detail-p-improv-rhythm-choice-right-01 | Правая: выбери долю для двух восьмых | 9 | 48 | Практика | сначала course04-06; сначала detail-p-improv-three-key-answer-right-01; сначала course02-02; сначала detail-p-release-01 |
| detail-p-eighth-rest-offbeat-right-01 | Правая: вступление после восьмой паузы | 8 | 48 | MIDI-челлендж | сначала detail-p-rhythm-04; сначала course04-05; сначала course02-02 |
| detail-p-eighth-rest-repeat-right-01 | Правая: повтор до после восьмой паузы | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-offbeat-right-01; сначала detail-p-release-01 |
| detail-p-eighth-rest-thumb-middle-right-01 | Правая: смена 1→3 на ми после паузы | 4 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-repeat-right-01; сначала course02-02 |
| detail-p-eighth-rest-middle-thumb-right-01 | Правая: смена 3→1 на ми перед подъёмом | 4 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-thumb-middle-right-01; сначала course02-02 |
| detail-p-syncopation-hold-right-01 | Правая: синкопа через «три» | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-offbeat-right-01; сначала course04-02 |
| detail-p-barline-hold-right-01 | Правая: удержание через тактовую черту | 7 | 48 | MIDI-челлендж | сначала detail-p-syncopation-hold-right-01; сначала course04-02 |
| detail-p-eighth-rest-offbeat-left-01 | Левая: пауза на «три», вступление на «три-и» | 8 | 48 | MIDI-челлендж | сначала course03-02; сначала detail-p-release-02; сначала detail-p-rhythm-04; сначала course04-05 |
| detail-p-dotted-quarter-eighth-rest-left-01 | Левая: мизинец отпускает на «два-и» | 6 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-offbeat-left-01; сначала course03-02; сначала detail-p-release-02 |
| detail-p-eighth-rest-repeat-left-01 | Левая: повтор ре после восьмой паузы | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-offbeat-left-01; сначала detail-p-release-02 |
| detail-p-eighth-rest-thumb-middle-left-01 | Левая: смена 1→3 на до после паузы | 4 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-repeat-left-01; сначала detail-p-left-upper-position-01 |
| detail-p-syncopation-hold-left-01 | Левая: синкопа через «четыре» | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-offbeat-left-01; сначала detail-p-left-half-01 |
| detail-p-barline-hold-left-01 | Левая: безымянный держит через тактовую черту | 7 | 48 | MIDI-челлендж | сначала detail-p-syncopation-hold-left-01; сначала detail-p-left-half-01 |
| detail-p-dotted-quarter-01 | Правая: полторы доли и восьмая | 6 | 48 | MIDI-челлендж | сначала course04-06; сначала course04-02; сначала course02-02 |
| detail-p-dotted-quarter-eighth-rest-right-01 | Правая: полторы доли, затем полдоли тишины | 6 | 48 | MIDI-челлендж | сначала detail-p-dotted-quarter-01; сначала detail-p-eighth-rest-offbeat-right-01; сначала course02-02 |
| course09-01 | Ода к радости · фраза 1 | 15 | 64 | MIDI-челлендж | сначала detail-p-dotted-quarter-01; сначала course02-05 |
| course09-02 | Ода к радости · продолжение | 15 | 64 | MIDI-челлендж | сначала course09-01; сначала course02-01 |
| course09-07 | Из памяти: Ода к радости | 30 | 66 | MIDI-челлендж | сначала course09-01; сначала course09-02 |

### 2. Пять пальцев и простой пульс

Соседние ноты, возврат, повтор и пауза без смещения кисти.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course04-04 | Четверть + четверть + половина | 12 | 60 | MIDI-челлендж | сначала course04-03; сначала course02-02; сначала course04-02 |

### 3. Простые мелодии и перенос позиции

Короткие знакомые фразы, отдельно каждой рукой; переносить кисть после отпускания.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course04-08 | Экзамен ритма 4/4 | 12 | 64 | MIDI-челлендж | сначала course04-04; сначала course04-06; сначала course02-03 |
| course09-05 | Мелодия левой рукой | 13 | 56 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course05-01 | Правая: соседние шаги вслепую | 9 | 60 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course05-02 | Левая: соседние шаги вслепую | 9 | 58 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course05-03 | Правая: секунды и терции | 11 | 58 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course05-04 | Правая: квинта C–G | 9 | 56 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course05-05 | Левая: терции и квинта | 10 | 56 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course05-06 | Перенос правой позиции C → G | 10 | 56 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course05-07 | Перенос левой позиции C → F | 10 | 54 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| detail-p-relocate-01 | Правая: большой палец C4 → G4 | 4 | 56 | MIDI-челлендж | сначала course02-08; сначала detail-p-release-01 |
| detail-p-right-lower-b-position-01 | Правая: B3–F4 с си под большим | 10 | 52 | MIDI-челлендж | сначала course02-04; сначала detail-p-right-upper-position-01; сначала detail-p-relocate-01 |
| detail-p-eighth-rest-ring-little-right-01 | Правая: фа 4→5 перед спуском к си | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-repeat-right-01; сначала detail-p-right-upper-position-01; сначала detail-p-right-lower-b-position-01 |
| detail-p-position-return-01 | Правая: к A4 и обратно без растяжения | 5 | 48 | MIDI-челлендж | сначала detail-p-relocate-01; сначала detail-p-legato-pairs-02; сначала course04-02 |
| course09-03 | Twinkle · две фразы | 14 | 60 | MIDI-челлендж | сначала detail-p-position-return-01; сначала course02-02; сначала course05-06 |
| course09-04 | Mary Had a Little Lamb | 26 | 64 | MIDI-челлендж | сначала course04-03; сначала course02-02; сначала detail-p-position-skips-02; сначала course05-06 |
| detail-p-a-minor-third-thumb-prep-right-01 | Правая: C4–D4 пальцами 3→1 в ля миноре | 9 | 44 | MIDI-челлендж | сначала detail-p-relocate-01; сначала detail-p-cross-01; сначала course02-08 |
| detail-p-relocate-02 | Левая: мизинец C3 → F3 | 4 | 56 | MIDI-челлендж | сначала course03-08; сначала detail-p-release-02 |
| detail-p-relocate-03 | Правая: новая опора G4–B4–D5 | 5 | 56 | MIDI-челлендж | сначала detail-p-relocate-01; сначала course02-08 |
| detail-p-shifted-right-five-01 | Правая: G4 после мизинца — большим | 10 | 56 | MIDI-челлендж | сначала detail-p-relocate-03; сначала detail-p-legato-pairs-01; сначала detail-p-release-01 |
| detail-p-relocate-04 | Левая: новая опора F3–A3–C4 | 5 | 56 | MIDI-челлендж | сначала detail-p-relocate-02; сначала course03-08 |
| detail-p-shifted-left-five-01 | Левая: F3–C4 с белой си | 10 | 56 | MIDI-челлендж | сначала detail-p-relocate-04; сначала detail-p-left-upper-position-01; сначала detail-p-legato-pairs-04 |
| detail-p-left-g-position-01 | Левая: G3–B3–D4 вокруг среднего до | 5 | 48 | MIDI-челлендж | сначала detail-p-relocate-04; сначала detail-p-position-skips-05 |
| detail-p-eighth-rest-middle-ring-left-g-01 | Левая: ля 3→4 перед подъёмом к ре | 5 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-thumb-middle-left-01; сначала detail-p-shifted-left-five-01; сначала detail-p-left-g-position-01 |
| course05-08 | Экзамен ориентирования на ощупь | 16 | 60 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| detail-p-black-01 | Правая: группа из двух чёрных | 4 | 56 | MIDI-челлендж | сначала course02-08; сначала detail-p-release-03 |
| detail-p-hearing-01 | Большая терция C4–E4 | 4 | 56 | MIDI-челлендж | сначала course05-03; сначала course02-03; сначала course04-01 |
| detail-p-hearing-02 | Малая терция C4–E♭4 | 4 | 56 | MIDI-челлендж | сначала detail-p-hearing-01; сначала detail-p-black-01 |
| detail-p-hearing-03 | Кварта C4–F4 | 4 | 56 | MIDI-челлендж | сначала detail-p-hearing-02; сначала course02-03 |
| detail-p-hearing-04 | Квинта C4–G4 | 4 | 56 | MIDI-челлендж | сначала detail-p-hearing-03; сначала course05-04 |
| detail-p-black-02 | Левая: группа из двух чёрных | 4 | 56 | MIDI-челлендж | сначала course03-08; сначала detail-p-release-04 |
| detail-p-black-03 | Правая: группа из трёх чёрных | 5 | 56 | MIDI-челлендж | сначала detail-p-black-01 |
| detail-p-g-major-upper-right-01 | Правая: F♯4 безымянным между E4 и G4 | 5 | 48 | MIDI-челлендж | сначала detail-p-right-upper-position-01; сначала detail-p-black-03 |
| detail-p-black-position-right-01 | Правая: F♯4 средним в D-позиции | 14 | 52 | MIDI-челлендж | сначала detail-p-relocate-03; сначала detail-p-black-03; сначала detail-p-legato-pairs-01 |
| detail-p-eighth-rest-ring-middle-right-01 | Правая: фа 4→3 перед подъёмом к ля | 4 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-thumb-middle-right-01; сначала detail-p-right-upper-position-01; сначала detail-p-black-position-right-01 |
| detail-p-black-position-right-02 | Правая: B♭4 безымянным в F-позиции | 14 | 52 | MIDI-челлендж | сначала detail-p-black-position-right-01; сначала detail-p-right-upper-position-01; сначала detail-p-black-03 |
| detail-p-f-major-fourth-thumb-prep-right-01 | Правая: B♭4 → C5 через тихую долю | 8 | 44 | MIDI-челлендж | сначала detail-p-black-position-right-02; сначала detail-p-cross-01 |
| detail-p-f-major-fourth-thumb-connected-right-01 | Правая: связный 4→1 на B♭4–C5 | 8 | 44 | MIDI-челлендж | сначала detail-p-f-major-fourth-thumb-prep-right-01 |
| detail-p-f-major-thumb-fourth-prep-right-01 | Правая: C5 → B♭4 через тихую долю | 8 | 44 | MIDI-челлендж | сначала detail-p-f-major-fourth-thumb-connected-right-01; сначала detail-p-cross-02 |
| detail-p-f-major-thumb-fourth-connected-right-01 | Правая: связный 1→4 на C5–B♭4 | 8 | 44 | MIDI-челлендж | сначала detail-p-f-major-thumb-fourth-prep-right-01 |
| detail-p-d-major-thumb-third-connected-right-01 | Правая: связный G4/1 → F♯4/3 и возврат к D4 | 8 | 44 | MIDI-челлендж | сначала detail-p-cross-02; сначала detail-p-black-position-right-01; сначала detail-p-f-major-thumb-fourth-connected-right-01 |
| detail-p-f-major-descent-checkpoint-right-01 | Контроль: фа мажор правой вниз F5–F4 | 8 | 44 | MIDI-челлендж | сначала detail-p-f-major-thumb-fourth-connected-right-01 |
| detail-p-f-major-ascent-checkpoint-right-01 | Контроль: фа мажор правой вверх F4–F5 | 8 | 44 | MIDI-челлендж | сначала detail-p-f-major-fourth-thumb-connected-right-01 |
| detail-p-black-04 | Левая: три чёрные сверху вниз | 5 | 56 | MIDI-челлендж | сначала detail-p-black-02 |
| detail-p-g-major-upper-left-01 | Левая: F♯3 указательным между E3 и G3 | 5 | 48 | MIDI-челлендж | сначала detail-p-left-upper-position-01; сначала detail-p-black-04 |
| detail-p-black-position-left-01 | Левая: B♭3 указательным в F-позиции | 14 | 52 | MIDI-челлендж | сначала detail-p-shifted-left-five-01; сначала detail-p-black-04; сначала detail-p-legato-pairs-04 |
| detail-p-black-position-left-02 | Левая: F♯3 средним в D-позиции | 14 | 52 | MIDI-челлендж | сначала detail-p-black-position-left-01; сначала detail-p-left-upper-position-01; сначала detail-p-black-04 |
| detail-p-eighth-rest-middle-thumb-left-d-01 | Левая: ля 3→1 перед спуском к ре | 6 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-thumb-middle-left-01; сначала detail-p-black-position-left-02; сначала detail-p-shifted-left-five-01 |
| course06-01 | Правая: пальцы 4–5 | 10 | 56 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| detail-p-bflat-thumb-second-descent-right-01 | Правая: C4/1→B♭3/2 после D4/2 | 3 | 40 | MIDI-челлендж | сначала detail-p-black-03; сначала detail-p-d-major-thumb-third-connected-right-01 |
| detail-p-bflat-thumb-second-terminal-left-01 | Левая: A3/1→B♭3/2 после G3/2 | 3 | 40 | MIDI-челлендж | сначала detail-p-legato-pairs-04; сначала detail-p-black-position-left-01; сначала detail-p-cross-03 |
| course06-02 | Левая: пальцы 5–4 | 10 | 54 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| detail-p-bflat-second-thumb-right-01 | Правая: B♭3/2→C4/1, начало с чёрной | 3 | 40 | MIDI-челлендж | сначала detail-p-black-03; сначала detail-p-cross-01 |
| detail-p-bflat-thumb-fourth-left-01 | Левая: D3/1→E♭3/4 после C3/2 | 3 | 40 | MIDI-челлендж | сначала detail-p-black-02; сначала detail-p-cross-03 |

### 4. Согласование рук

Сначала чередовать руки, затем соединять простые одновременные движения.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course07-01 | C левой и правой по очереди | 8 | 56 | MIDI-челлендж | сначала detail-p-hands-01 |
| course07-02 | Зеркальная лесенка по очереди | 10 | 58 | MIDI-челлендж | сначала course07-01; сначала course02-03; сначала course03-03 |
| course07-03 | Пары C–D–E одновременно | 10 | 54 | MIDI-челлендж | сначала course07-02; сначала course01-07; сначала course02-02; сначала course03-02 |
| detail-p-eighth-rest-repeat-paired-01 | Две руки: повтор после восьмой паузы | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-repeat-right-01; сначала detail-p-eighth-rest-repeat-left-01; сначала course01-07 |
| course07-04 | Пять пар одновременно | 20 | 54 | MIDI-челлендж | сначала course07-03; сначала course02-03; сначала course03-03 |
| detail-p-staccato-paired-01 | Две руки: короткое до вместе | 8 | 48 | MIDI-челлендж | сначала detail-p-staccato-01; сначала detail-p-staccato-02; сначала course01-07; сначала detail-p-eighth-rest-repeat-paired-01 |
| course07-05 | Противоположное движение | 18 | 52 | MIDI-челлендж | сначала course07-04; сначала course02-03; сначала course03-03 |
| detail-p-staccato-moving-paired-01 | Две руки: короткая дуга C–D–E | 10 | 48 | MIDI-челлендж | сначала detail-p-staccato-03; сначала detail-p-staccato-04; сначала course07-03; сначала detail-p-staccato-paired-01 |
| course07-06 | Левая опора, правая фраза | 12 | 58 | MIDI-челлендж | сначала course07-02; сначала course02-08; сначала course03-01; сначала course04-01 |
| detail-p-staccato-contrary-paired-01 | Две руки: коротко навстречу и обратно | 10 | 48 | MIDI-челлендж | сначала detail-p-staccato-04; сначала detail-p-staccato-right-outer-01; сначала course07-05; сначала detail-p-staccato-moving-paired-01 |
| course09-06 | Мелодия с басовыми ответами | 15 | 58 | MIDI-челлендж | сначала course07-06; сначала course04-02 |

### 5. Гамма, арпеджио и трезвучие

Подкладывание, поворот кисти и компактный аккорд после освоения позиции.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-scale-03 | Левая: 5 + 3 ноты гаммы | 8 | 56 | MIDI-челлендж | сначала detail-p-cross-03 |
| detail-p-scale-04 | Левая: гамма вверх и обратно | 15 | 48 | MIDI-челлендж | сначала detail-p-scale-03; сначала detail-p-cross-04 |

### 3. Простые мелодии и перенос позиции

Короткие знакомые фразы, отдельно каждой рукой; переносить кисть после отпускания.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-f-major-descent-checkpoint-left-01 | Контроль: фа мажор левой вниз F4–F3 | 8 | 44 | MIDI-челлендж | сначала detail-p-black-position-left-01; сначала detail-p-scale-04 |
| detail-p-f-major-ascent-checkpoint-left-01 | Контроль: фа мажор левой вверх F3–F4 | 8 | 44 | MIDI-челлендж | сначала detail-p-black-position-left-01; сначала detail-p-scale-04 |

### 5. Гамма, арпеджио и трезвучие

Подкладывание, поворот кисти и компактный аккорд после освоения позиции.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-g-major-split-left-01 | Соль мажор левой: 5 + 3 с паузой | 8 | 48 | MIDI-челлендж | сначала detail-p-scale-04; сначала detail-p-g-major-upper-left-01 |
| detail-p-g-major-continuous-left-01 | Соль мажор левой: переход без остановки | 8 | 48 | MIDI-челлендж | сначала detail-p-g-major-split-left-01; сначала detail-p-scale-04 |
| detail-p-d-major-ascent-left-01 | Ре мажор левой: F♯3 и C♯4, D3–D4 | 8 | 44 | MIDI-челлендж | сначала detail-p-black-position-left-02; сначала detail-p-g-major-upper-left-01; сначала detail-p-black-02; сначала detail-p-cross-03; сначала detail-p-g-major-continuous-left-01 |
| detail-p-g-major-descent-split-left-01 | Соль мажор левой: спуск 3 + 5 с паузой | 8 | 48 | MIDI-челлендж | сначала detail-p-g-major-continuous-left-01; сначала detail-p-cross-04 |
| detail-p-g-major-descent-continuous-left-01 | Соль мажор левой: непрерывный спуск | 8 | 48 | MIDI-челлендж | сначала detail-p-g-major-descent-split-left-01; сначала detail-p-scale-04 |
| detail-p-d-major-descent-left-01 | Ре мажор левой вниз: C♯4 и F♯3, D4–D3 | 8 | 44 | MIDI-челлендж | сначала detail-p-d-major-ascent-left-01; сначала detail-p-g-major-descent-continuous-left-01; сначала detail-p-cross-04 |
| detail-p-g-major-roundtrip-left-01 | Проверка: Соль мажор левой вверх и обратно | 15 | 48 | MIDI-челлендж | сначала detail-p-g-major-continuous-left-01; сначала detail-p-g-major-descent-continuous-left-01 |
| detail-p-scale-01 | Правая: 3 + 5 нот гаммы | 8 | 56 | MIDI-челлендж | сначала detail-p-cross-01 |
| detail-p-scale-02 | Правая: гамма вверх и обратно | 15 | 48 | MIDI-челлендж | сначала detail-p-scale-01; сначала detail-p-cross-02 |
| detail-p-g-major-split-right-01 | Соль мажор правой: 3 + 5 с паузой | 8 | 48 | MIDI-челлендж | сначала detail-p-scale-02; сначала detail-p-g-major-upper-right-01 |
| detail-p-g-major-continuous-right-01 | Соль мажор правой: переход без остановки | 8 | 48 | MIDI-челлендж | сначала detail-p-g-major-split-right-01; сначала detail-p-scale-02 |
| detail-p-d-major-ascent-right-01 | Ре мажор правой: F♯4 и C♯5, D4–D5 | 8 | 44 | MIDI-челлендж | сначала detail-p-black-position-right-01; сначала detail-p-g-major-upper-right-01; сначала detail-p-black-01; сначала detail-p-f-major-fourth-thumb-connected-right-01; сначала detail-p-g-major-continuous-right-01 |
| detail-p-g-major-descent-split-right-01 | Соль мажор правой: спуск 5 + 3 с паузой | 8 | 48 | MIDI-челлендж | сначала detail-p-g-major-continuous-right-01; сначала detail-p-cross-02 |
| detail-p-g-major-descent-continuous-right-01 | Соль мажор правой: непрерывный спуск | 8 | 48 | MIDI-челлендж | сначала detail-p-g-major-descent-split-right-01; сначала detail-p-scale-02 |
| detail-p-d-major-descent-right-01 | Ре мажор правой вниз: C♯5 и F♯4, D5–D4 | 8 | 44 | MIDI-челлендж | сначала detail-p-d-major-thumb-third-connected-right-01; сначала detail-p-d-major-ascent-right-01; сначала detail-p-g-major-descent-continuous-right-01 |
| detail-p-g-major-roundtrip-right-01 | Проверка: Соль мажор правой вверх и обратно | 15 | 48 | MIDI-челлендж | сначала detail-p-g-major-continuous-right-01; сначала detail-p-g-major-descent-continuous-right-01 |
| course06-03 | Правая: гамма C4–C5 | 8 | 56 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course06-04 | Правая: гамма C5–C4 | 8 | 56 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course06-05 | Левая: гамма C3–C4 | 8 | 54 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course06-06 | Левая: гамма C4–C3 | 8 | 54 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course06-07 | Арпеджио C правой рукой | 8 | 56 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| course06-08 | Экзамен: гаммы и арпеджио | 20 | 60 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |
| detail-p-triads-01 | Правая: собрать C major | 6 | 56 | MIDI-челлендж | сначала course06-08; сначала detail-p-black-04 |
| course08-01 | C major правой: C–E–G | 12 | 50 | MIDI-челлендж | сначала detail-p-triads-01; сначала course02-08; сначала course04-02 |
| detail-p-c-first-inversion-shape-right-01 | Правая: первое обращение C major по звукам | 4 | 44 | MIDI-челлендж | сначала detail-p-triads-01; сначала course08-01 |
| detail-p-c-first-inversion-block-right-01 | Правая: первое обращение C major вместе | 12 | 44 | MIDI-челлендж | сначала detail-p-c-first-inversion-shape-right-01; сначала course08-01 |
| detail-p-c-second-inversion-shape-right-01 | Правая: второе обращение C major по звукам | 4 | 44 | MIDI-челлендж | сначала detail-p-c-first-inversion-block-right-01; сначала detail-p-relocate-03 |
| detail-p-c-second-inversion-block-right-01 | Правая: второе обращение C major вместе | 12 | 44 | MIDI-челлендж | сначала detail-p-c-second-inversion-shape-right-01; сначала detail-p-c-first-inversion-block-right-01 |
| detail-p-c-first-second-inversion-right-01 | Правая: первое → второе обращение C major | 12 | 44 | MIDI-челлендж | сначала detail-p-c-first-inversion-block-right-01; сначала detail-p-c-second-inversion-block-right-01; сначала detail-p-relocate-03 |
| detail-p-c-root-first-inversion-right-01 | Правая: C major → первое обращение | 12 | 44 | MIDI-челлендж | сначала course08-01; сначала detail-p-c-first-inversion-block-right-01; сначала detail-p-relocate-01 |
| detail-p-triads-02 | Левая: собрать C major | 6 | 56 | MIDI-челлендж | сначала course03-08; сначала detail-p-release-04 |
| course08-02 | C major левой: C–E–G | 12 | 50 | MIDI-челлендж | сначала detail-p-triads-02; сначала course03-08; сначала detail-p-left-half-01 |
| course07-07 | Басовый аккорд + правая нота | 16 | 52 | MIDI-челлендж | сначала course08-02; сначала course07-06; сначала course04-02 |
| course08-07 | Левый аккорд + правая мелодия | 18 | 54 | MIDI-челлендж | сначала course07-06; сначала course07-07; сначала course08-02; сначала course04-01 |
| course07-08 | Экзамен двух рук | 18 | 58 | MIDI-челлендж | сначала course07-02; сначала course07-03; сначала course07-06; сначала course08-02; сначала course07-07; сначала course04-01 |
| detail-p-minor-triads-04 | Левая: C major → C minor | 12 | 52 | MIDI-челлендж | сначала course08-02; сначала detail-p-black-02; сначала detail-p-left-triple-pulse-01 |
| detail-p-c-first-inversion-shape-left-01 | Левая: первое обращение C major по звукам | 4 | 44 | MIDI-челлендж | сначала detail-p-triads-02; сначала course08-02 |
| detail-p-c-first-inversion-block-left-01 | Левая: первое обращение C major вместе | 12 | 44 | MIDI-челлендж | сначала detail-p-c-first-inversion-shape-left-01; сначала course08-02 |
| detail-p-c-second-inversion-shape-left-01 | Левая: второе обращение C major по звукам | 4 | 44 | MIDI-челлендж | сначала detail-p-c-first-inversion-block-left-01; сначала detail-p-relocate-02 |
| detail-p-c-second-inversion-block-left-01 | Левая: второе обращение C major вместе | 12 | 44 | MIDI-челлендж | сначала detail-p-c-second-inversion-shape-left-01; сначала detail-p-c-first-inversion-block-left-01 |
| detail-p-c-first-second-inversion-left-01 | Левая: первое → второе обращение C major | 12 | 44 | MIDI-челлендж | сначала detail-p-c-first-inversion-block-left-01; сначала detail-p-c-second-inversion-block-left-01; сначала detail-p-relocate-02 |
| detail-p-c-root-first-inversion-left-01 | Левая: C major → первое обращение | 12 | 44 | MIDI-челлендж | сначала course08-02; сначала detail-p-c-first-inversion-block-left-01; сначала detail-p-relocate-02 |
| detail-p-left-position-triad-01 | Левая: собрать F major из трёх звуков | 6 | 48 | MIDI-челлендж | сначала detail-p-triads-02; сначала detail-p-relocate-04 |
| detail-p-left-position-triad-02 | Левая: собрать G major из трёх звуков | 6 | 48 | MIDI-челлендж | сначала detail-p-left-position-triad-01; сначала detail-p-left-g-position-01 |
| detail-p-minor-triads-02 | Левая: собрать A minor | 12 | 52 | MIDI-челлендж | сначала course08-02; сначала detail-p-left-position-triad-02; сначала detail-p-position-skips-05 |
| detail-p-a-natural-minor-ascent-left-01 | Ля минор левой: натуральная октава A2–A3 | 8 | 44 | MIDI-челлендж | сначала detail-p-cross-03; сначала detail-p-scale-04; сначала detail-p-minor-triads-02 |
| detail-p-a-harmonic-minor-upper-left-01 | Левая: верх гармонического ля минора | 4 | 40 | MIDI-челлендж | сначала detail-p-a-natural-minor-ascent-left-01; сначала detail-p-d-major-ascent-left-01 |
| detail-p-e-natural-minor-ascent-left-01 | Ми минор левой: F♯3 четвёртым, октава E3–E4 | 8 | 44 | MIDI-челлендж | сначала detail-p-a-natural-minor-ascent-left-01; сначала detail-p-black-04; сначала detail-p-cross-03 |
| detail-p-e-major-thumb-third-connected-left-01 | Левая: B3/1 → C♯4/3 и окончание к E4 | 8 | 48 | MIDI-челлендж | сначала detail-p-e-natural-minor-ascent-left-01; сначала detail-p-d-major-ascent-left-01; сначала detail-p-black-04; сначала detail-p-cross-03 |
| detail-p-a-natural-minor-descent-left-01 | Ля минор левой: натуральный спуск A3–A2 | 8 | 44 | MIDI-челлендж | сначала detail-p-a-natural-minor-ascent-left-01; сначала detail-p-cross-04; сначала detail-p-scale-04 |
| detail-p-e-major-lower-connected-left-01 | Левая: E3–B3 через F♯3/4 и G♯3/3 | 10 | 48 | MIDI-челлендж | сначала detail-p-e-natural-minor-ascent-left-01; сначала detail-p-black-04; сначала detail-p-d-major-ascent-left-01 |
| detail-p-e-natural-minor-descent-left-01 | Ми минор левой: спуск E4–E3 через F♯3 | 8 | 44 | MIDI-челлендж | сначала detail-p-e-natural-minor-ascent-left-01; сначала detail-p-a-natural-minor-descent-left-01; сначала detail-p-cross-04 |
| detail-p-e-major-ascent-left-01 | Ми мажор левой: четыре диеза, E3–E4 | 8 | 48 | MIDI-челлендж | сначала detail-p-e-natural-minor-ascent-left-01; сначала detail-p-d-major-ascent-left-01; сначала detail-p-black-04; сначала detail-p-e-major-lower-connected-left-01; сначала detail-p-e-major-thumb-third-connected-left-01 |
| detail-p-triads-03 | Правая: собрать F major | 6 | 56 | MIDI-челлендж | сначала detail-p-triads-02 |
| detail-p-e-major-upper-descent-left-01 | Левая вниз: E4–B3 и C♯4/3 → B3/1 | 8 | 48 | MIDI-челлендж | сначала detail-p-e-major-ascent-left-01; сначала detail-p-e-natural-minor-descent-left-01; сначала detail-p-d-major-descent-left-01; сначала detail-p-cross-04 |
| course08-03 | F major правой: F–A–C | 12 | 50 | MIDI-челлендж | сначала course08-01; сначала detail-p-triads-03; сначала detail-p-relocate-01; сначала course04-02 |
| detail-p-e-major-lower-descent-left-01 | Левая вниз: B3–E3 через G♯3/3 и F♯3/4 | 10 | 48 | MIDI-челлендж | сначала detail-p-e-major-ascent-left-01; сначала detail-p-e-natural-minor-descent-left-01; сначала detail-p-black-04 |
| course08-04 | G major правой: G–B–D | 12 | 50 | MIDI-челлендж | сначала course08-03; сначала detail-p-relocate-03; сначала course04-02 |
| detail-p-e-major-descent-left-01 | Ми мажор левой вниз: четыре диеза, E4–E3 | 8 | 48 | MIDI-челлендж | сначала detail-p-e-major-ascent-left-01; сначала detail-p-e-natural-minor-descent-left-01; сначала detail-p-e-major-upper-descent-left-01; сначала detail-p-e-major-lower-descent-left-01 |
| detail-p-triads-04 | Правая: собрать C minor | 6 | 56 | MIDI-челлендж | сначала detail-p-triads-03 |
| detail-p-minor-triads-03 | Правая: C major → C minor | 12 | 52 | MIDI-челлендж | сначала course08-01; сначала detail-p-triads-04; сначала detail-p-black-01; сначала course04-07 |
| detail-p-minor-triads-01 | Правая: собрать A minor | 12 | 52 | MIDI-челлендж | сначала detail-p-triads-04; сначала detail-p-relocate-03; сначала course04-02; сначала detail-p-position-skips-02 |
| detail-p-a-natural-minor-ascent-right-01 | Ля минор правой: натуральная октава A3–A4 | 8 | 44 | MIDI-челлендж | сначала detail-p-a-minor-third-thumb-prep-right-01; сначала detail-p-scale-02; сначала detail-p-minor-triads-01 |
| detail-p-a-harmonic-minor-upper-right-01 | Правая: верх гармонического ля минора | 4 | 40 | MIDI-челлендж | сначала detail-p-a-natural-minor-ascent-right-01; сначала detail-p-d-major-ascent-right-01 |
| detail-p-e-natural-minor-ascent-right-01 | Ми минор правой: F♯4 вторым, октава E4–E5 | 8 | 44 | MIDI-челлендж | сначала detail-p-a-natural-minor-ascent-right-01; сначала detail-p-black-03; сначала detail-p-cross-01 |
| detail-p-a-harmonic-minor-ascent-right-01 | Ля минор правой: гармоническая октава A3–A4 | 8 | 40 | MIDI-челлендж | сначала detail-p-a-natural-minor-ascent-right-01; сначала detail-p-a-harmonic-minor-upper-right-01 |
| detail-p-a-harmonic-minor-ascent-left-01 | Ля минор левой: гармоническая октава A2–A3 | 8 | 40 | MIDI-челлендж | сначала detail-p-a-natural-minor-ascent-left-01; сначала detail-p-a-harmonic-minor-upper-left-01 |
| detail-p-e-major-ascent-right-01 | Ми мажор правой: четыре диеза, E4–E5 | 8 | 48 | MIDI-челлендж | сначала detail-p-e-natural-minor-ascent-right-01; сначала detail-p-black-03; сначала detail-p-d-major-ascent-right-01 |
| detail-p-a-natural-minor-descent-right-01 | Ля минор правой: натуральный спуск A4–A3 | 8 | 44 | MIDI-челлендж | сначала detail-p-a-natural-minor-ascent-right-01; сначала detail-p-cross-02; сначала detail-p-scale-02 |
| detail-p-a-harmonic-minor-upper-descent-right-01 | Правая вниз: A4–G♯4–F4–E4 | 4 | 40 | MIDI-челлендж | сначала detail-p-a-natural-minor-descent-right-01; сначала detail-p-a-harmonic-minor-ascent-right-01 |
| detail-p-a-harmonic-minor-upper-descent-left-01 | Левая вниз: A3–G♯3–F3–E3 | 4 | 40 | MIDI-челлендж | сначала detail-p-a-natural-minor-descent-left-01; сначала detail-p-a-harmonic-minor-ascent-left-01 |
| detail-p-e-natural-minor-descent-right-01 | Ми минор правой: спуск E5–E4 через F♯4 | 8 | 44 | MIDI-челлендж | сначала detail-p-e-natural-minor-ascent-right-01; сначала detail-p-a-natural-minor-descent-right-01; сначала detail-p-cross-02 |
| detail-p-a-harmonic-minor-descent-right-01 | Ля минор правой: гармонический спуск A4–A3 | 8 | 40 | MIDI-челлендж | сначала detail-p-a-natural-minor-descent-right-01; сначала detail-p-a-harmonic-minor-upper-descent-right-01 |
| detail-p-a-harmonic-minor-descent-left-01 | Ля минор левой: гармонический спуск A3–A2 | 8 | 40 | MIDI-челлендж | сначала detail-p-a-natural-minor-descent-left-01; сначала detail-p-a-harmonic-minor-upper-descent-left-01 |
| detail-p-e-major-descent-right-01 | Ми мажор правой вниз: четыре диеза, E5–E4 | 8 | 48 | MIDI-челлендж | сначала detail-p-e-major-ascent-right-01; сначала detail-p-d-major-descent-right-01; сначала detail-p-e-natural-minor-descent-right-01 |
| detail-p-chordmove-01 | Правая: C major → F major с паузой | 12 | 56 | MIDI-челлендж | сначала course08-04; сначала detail-p-triads-04 |
| detail-p-e-major-paired-preparation-01 | Две руки: E–F♯–G♯ с отпусканием | 12 | 48 | MIDI-челлендж | сначала course07-03; сначала detail-p-e-major-ascent-right-01; сначала detail-p-e-major-ascent-left-01 |
| detail-p-chordmove-02 | Правая: F major → G major с паузой | 12 | 56 | MIDI-челлендж | сначала detail-p-chordmove-01 |
| detail-p-e-major-asymmetric-thumb-paired-01 | Две руки: G♯–A–B с большим правой | 12 | 48 | MIDI-челлендж | сначала detail-p-e-major-paired-preparation-01; сначала detail-p-e-major-ascent-right-01; сначала detail-p-e-major-ascent-left-01 |
| course08-05 | Смена C–F–G–C | 12 | 52 | MIDI-челлендж | сначала course08-03; сначала course08-04; сначала detail-p-chordmove-01; сначала detail-p-chordmove-02; сначала course04-07 |
| detail-p-d-natural-minor-ascent-right-01 | Ре минор правой: B♭4 третьим, октава D4–D5 | 8 | 40 | MIDI-челлендж | сначала detail-p-d-major-ascent-right-01; сначала detail-p-e-natural-minor-ascent-right-01; сначала detail-p-black-position-right-01 |
| detail-p-d-natural-minor-ascent-left-01 | Ре минор левой: A3/1→B♭3/3, октава D3–D4 | 8 | 40 | MIDI-челлендж | сначала detail-p-d-major-ascent-left-01; сначала detail-p-e-major-thumb-third-connected-left-01 |
| detail-p-chordmove-04 | Правая: C–F–G–C | 12 | 56 | MIDI-челлендж | сначала course08-05 |
| course08-06 | Разложенные аккорды | 18 | 56 | MIDI-челлендж | сначала course08-05; сначала course04-05; сначала course04-06 |
| course08-08 | Экзамен аккордов | 27 | 56 | MIDI-челлендж | сначала course08-05; сначала course08-06; сначала course08-07; сначала course04-01 |
| detail-p-e-harmonic-minor-ascent-right-01 | Ми минор правой: гармонический E4–E5 | 8 | 40 | MIDI-челлендж | сначала detail-p-e-natural-minor-ascent-right-01; сначала detail-p-e-major-ascent-right-01 |
| detail-p-e-harmonic-minor-ascent-left-01 | Ми минор левой: гармонический E3–E4 | 8 | 40 | MIDI-челлендж | сначала detail-p-e-natural-minor-ascent-left-01; сначала detail-p-e-major-ascent-left-01 |
| detail-p-chordmove-03 | Левая: C major → F major с паузой | 12 | 56 | MIDI-челлендж | сначала detail-p-chordmove-02 |
| detail-p-c-f-common-bass-left-01 | Левая: C → F → C с общей нижней опорой | 15 | 44 | MIDI-челлендж | сначала detail-p-triads-02; сначала detail-p-chordmove-03; сначала detail-p-c-second-inversion-block-left-01; сначала detail-p-c-first-second-inversion-left-01 |
| detail-p-g-natural-minor-ascent-right-01 | Соль минор правой: B♭3/3→C4/1 и E♭4/3, G3–G4 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-major-continuous-right-01; сначала detail-p-d-natural-minor-ascent-right-01; сначала detail-p-d-major-ascent-right-01 |
| detail-p-g-natural-minor-ascent-left-01 | Соль минор левой: B♭2/3 и D3/1→E♭3/3, G2–G3 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-major-continuous-left-01; сначала detail-p-d-natural-minor-ascent-left-01; сначала detail-p-d-major-ascent-left-01 |
| detail-p-c-g7-common-tone-left-01 | Левая: C → G7/B → C через тишину | 15 | 44 | MIDI-челлендж | сначала detail-p-triads-02; сначала detail-p-c-f-common-bass-left-01; сначала detail-p-relocate-02 |
| detail-p-d-natural-minor-descent-right-01 | Ре минор правой: B♭4 третьим, спуск D5–D4 | 8 | 40 | MIDI-челлендж | сначала detail-p-d-natural-minor-ascent-right-01; сначала detail-p-d-major-descent-right-01; сначала detail-p-e-natural-minor-descent-right-01 |
| detail-p-d-natural-minor-descent-left-01 | Ре минор левой: B♭3/3→A3/1, спуск D4–D3 | 8 | 40 | MIDI-челлендж | сначала detail-p-d-natural-minor-ascent-left-01; сначала detail-p-d-major-descent-left-01; сначала detail-p-e-major-upper-descent-left-01 |
| detail-p-c-direct-cadence-left-01 | Левая: C → F/C → G7/B → C | 12 | 44 | MIDI-челлендж | сначала detail-p-c-f-common-bass-left-01; сначала detail-p-c-g7-common-tone-left-01; сначала detail-p-relocate-02 |
| detail-p-e-harmonic-minor-descent-right-01 | Ми минор правой: гармонический спуск E5–E4 | 8 | 40 | MIDI-челлендж | сначала detail-p-e-natural-minor-descent-right-01; сначала detail-p-e-harmonic-minor-ascent-right-01 |
| detail-p-e-harmonic-minor-descent-left-01 | Ми минор левой: гармонический спуск E4–E3 | 8 | 40 | MIDI-челлендж | сначала detail-p-e-natural-minor-descent-left-01; сначала detail-p-e-harmonic-minor-ascent-left-01 |

### 6. Закрепление начального курса

Соединить знакомые движения; повторить без подсказок и на следующий день.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course09-08 | Экзамен первых мелодий | 21 | 66 | MIDI-челлендж | Машинных замечаний нет; редактура педагогом впереди |

### 5. Гамма, арпеджио и трезвучие

Подкладывание, поворот кисти и компактный аккорд после освоения позиции.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-e-major-asymmetric-cross-paired-left-01 | Две руки: B–C♯–D♯ с переходом левой | 12 | 48 | MIDI-челлендж | сначала detail-p-e-major-asymmetric-thumb-paired-01; сначала detail-p-e-major-thumb-third-connected-left-01; сначала detail-p-e-major-ascent-right-01 |

### 6. Закрепление начального курса

Соединить знакомые движения; повторить без подсказок и на следующий день.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course10-01 | Правая позиция вслепую | 14 | 66 | MIDI-челлендж | сначала course02-05; сначала course02-07; сначала course04-01 |
| detail-p-g-natural-minor-descent-right-01 | Соль минор правой: C4/1→B♭3/3, спуск G4–G3 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-natural-minor-ascent-right-01; сначала detail-p-d-natural-minor-descent-right-01; сначала detail-p-d-major-descent-right-01 |
| detail-p-g-natural-minor-descent-left-01 | Соль минор левой: E♭3/3→D3/1, спуск G3–G2 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-natural-minor-ascent-left-01; сначала detail-p-d-natural-minor-descent-left-01; сначала detail-p-d-major-descent-left-01 |
| course10-02 | Левая позиция вслепую | 14 | 62 | MIDI-челлендж | сначала course03-05; сначала course03-07; сначала course04-01 |
| detail-p-g-harmonic-minor-ascent-right-01 | Гармонический соль минор правой: E♭4/3→F♯4/4→G4/5 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-natural-minor-ascent-right-01; сначала detail-p-e-major-ascent-right-01; сначала detail-p-e-harmonic-minor-ascent-right-01 |
| detail-p-g-harmonic-minor-ascent-left-01 | Гармонический соль минор левой: E♭3/3→F♯3/2→G3/1 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-natural-minor-ascent-left-01; сначала detail-p-e-major-ascent-left-01; сначала detail-p-e-harmonic-minor-ascent-left-01 |
| course10-03 | Переносы рук вслепую | 20 | 58 | MIDI-челлендж | сначала detail-p-relocate-03; сначала detail-p-relocate-04; сначала course10-01; сначала course10-02; сначала detail-p-shifted-right-five-01; сначала detail-p-shifted-left-five-01 |
| detail-p-g-harmonic-minor-descent-right-01 | Гармонический соль минор вниз правой: F♯4/4→E♭4/3 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-natural-minor-descent-right-01; сначала detail-p-g-harmonic-minor-ascent-right-01; сначала detail-p-e-major-descent-right-01; сначала detail-p-e-harmonic-minor-descent-right-01 |
| detail-p-g-harmonic-minor-descent-left-01 | Гармонический соль минор вниз левой: F♯3/2→E♭3/3 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-natural-minor-descent-left-01; сначала detail-p-g-harmonic-minor-ascent-left-01; сначала detail-p-e-major-descent-left-01; сначала detail-p-e-harmonic-minor-descent-left-01 |
| course10-04 | Ритм вслепую | 12 | 66 | MIDI-челлендж | сначала course04-08 |
| detail-p-g-melodic-minor-ascent-right-01 | Мелодический соль минор правой: B♭3/3 и E4/3→F♯4/4 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-major-continuous-right-01; сначала detail-p-g-harmonic-minor-ascent-right-01 |
| detail-p-g-melodic-minor-ascent-left-01 | Мелодический соль минор левой: B♭2/3 и D3/1→E3/3 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-major-continuous-left-01; сначала detail-p-g-harmonic-minor-ascent-left-01 |
| detail-p-transfer-01 | Правая: перенести трёхнотную фигуру | 6 | 56 | MIDI-челлендж | сначала course10-04 |
| detail-p-e-major-connected-paired-ascent-01 | Ми мажор двумя руками: два перехода без пауз | 16 | 48 | MIDI-челлендж | сначала detail-p-e-major-paired-preparation-01; сначала detail-p-e-major-asymmetric-thumb-paired-01; сначала detail-p-e-major-asymmetric-cross-paired-left-01; сначала detail-p-e-major-ascent-right-01; сначала detail-p-e-major-ascent-left-01 |
| detail-p-transfer-02 | Левая: перенести трёхнотную фигуру | 6 | 56 | MIDI-челлендж | сначала detail-p-transfer-01 |
| detail-p-e-major-asymmetric-thumb-paired-left-descent-01 | Две руки: C♯–B–A с большим левой вниз | 12 | 48 | MIDI-челлендж | сначала detail-p-e-major-descent-left-01; сначала detail-p-e-major-descent-right-01; сначала detail-p-e-major-paired-preparation-01 |
| detail-p-transfer-03 | Правая: повторная нота разными пальцами | 4 | 56 | MIDI-челлендж | сначала detail-p-transfer-02 |
| detail-p-bflat-major-ascent-right-01 | Си-бемоль мажор правой: группы 1+3+4, B♭3–B♭4 | 8 | 40 | MIDI-челлендж | сначала detail-p-bflat-second-thumb-right-01; сначала detail-p-g-natural-minor-ascent-right-01; сначала detail-p-f-major-fourth-thumb-connected-right-01 |
| detail-p-bflat-fourth-third-left-01 | Левая: E♭3/4→F3/3 после D3/1 | 3 | 40 | MIDI-челлендж | сначала detail-p-bflat-thumb-fourth-left-01; сначала detail-p-g-major-continuous-left-01 |
| detail-p-transfer-04 | Левая: повторная нота разными пальцами | 4 | 56 | MIDI-челлендж | сначала detail-p-transfer-03 |
| detail-p-e-major-asymmetric-cross-paired-right-descent-01 | Две руки: B–A–G♯ с переходом правой вниз | 12 | 48 | MIDI-челлендж | сначала detail-p-e-major-asymmetric-cross-paired-left-01; сначала detail-p-e-major-descent-right-01; сначала detail-p-e-major-descent-left-01 |
| course10-05 | Две руки вслепую | 16 | 58 | MIDI-челлендж | сначала course07-02; сначала course07-04; сначала course10-01; сначала course10-02 |
| detail-p-bflat-major-descent-right-01 | Си-бемоль мажор правой: спуск 4+3+1, B♭4–B♭3 | 8 | 40 | MIDI-челлендж | сначала detail-p-f-major-thumb-fourth-connected-right-01; сначала detail-p-g-natural-minor-descent-right-01; сначала detail-p-bflat-thumb-second-descent-right-01 |
| detail-p-bflat-major-ascent-left-01 | Си-бемоль мажор левой: группы 3+4+1, B♭2–B♭3 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-natural-minor-ascent-left-01; сначала detail-p-bflat-fourth-third-left-01; сначала detail-p-bflat-thumb-second-terminal-left-01 |

### Расширение техники · дополнительная практика

Новые позиции, чёрные клавиши, бас и мелодия, аккордовый аккомпанемент.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-bflat-major-prepared-paired-lower-ascent-01 | Си-бемоль мажор двумя руками. Первые три пары | 6 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-ascent-left-01; сначала detail-p-bflat-second-thumb-right-01 |
| detail-p-bflat-major-prepared-paired-middle-ascent-01 | Си-бемоль мажор двумя руками. От ре до фа | 6 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-prepared-paired-lower-ascent-01; сначала detail-p-bflat-fourth-third-left-01; сначала detail-p-bflat-major-ascent-right-01 |
| detail-p-bflat-major-prepared-paired-joined-ascent-01 | Си-бемоль мажор двумя руками. Одна пара ре | 10 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-prepared-paired-lower-ascent-01; сначала detail-p-bflat-major-prepared-paired-middle-ascent-01 |
| detail-p-bflat-major-prepared-paired-upper-ascent-01 | Си-бемоль мажор двумя руками. От фа до си-бемоля | 8 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-prepared-paired-joined-ascent-01; сначала detail-p-bflat-thumb-second-terminal-left-01; сначала detail-p-bflat-major-ascent-right-01 |
| detail-p-bflat-major-prepared-paired-full-ascent-01 | Си-бемоль мажор двумя руками. Октава вверх | 16 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-prepared-paired-joined-ascent-01; сначала detail-p-bflat-major-prepared-paired-upper-ascent-01 |

### 6. Закрепление начального курса

Соединить знакомые движения; повторить без подсказок и на следующий день.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| course10-06 | Аккорды вслепую | 15 | 54 | MIDI-челлендж | сначала course08-05; сначала course08-02; сначала detail-p-left-triple-pulse-01 |
| detail-p-bflat-second-thumb-descent-left-01 | Левая: B♭3/2→A3/1 перед G3/2 | 3 | 40 | MIDI-челлендж | сначала detail-p-black-position-left-01; сначала detail-p-d-natural-minor-descent-left-01 |
| course10-07 | Мелодия вслепую | 30 | 68 | MIDI-челлендж | сначала course09-01; сначала course09-02; сначала course09-07; сначала course10-01 |
| detail-p-e-major-connected-paired-descent-01 | Ми мажор двумя руками: связный спуск | 16 | 48 | MIDI-челлендж | сначала detail-p-e-major-asymmetric-cross-paired-right-descent-01; сначала detail-p-e-major-asymmetric-thumb-paired-left-descent-01 |
| course10-08 | Финальный экзамен 1–10 | 30 | 64 | MIDI-челлендж | сначала course07-03; сначала course08-07; сначала course08-01; сначала course04-04 |

### Расширение техники · дополнительная практика

Новые позиции, чёрные клавиши, бас и мелодия, аккордовый аккомпанемент.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-p-fsharp-major-upper-three-ascent-left-01 | Фа-диез мажор левой вверх: верхняя связка 2–1–2 | 3 | 40 | MIDI-челлендж | сначала detail-p-f-major-ascent-checkpoint-left-01; сначала detail-p-bflat-major-ascent-left-01 |
| detail-p-eflat-middle-descent-right-01 | Правая вниз: B♭4–A♭4–G4–F4 под 4–3–2–1 | 4 | 40 | MIDI-челлендж | сначала detail-p-black-03; сначала detail-p-g-natural-minor-descent-right-01 |
| detail-p-eflat-major-descent-right-01 | Ми-бемоль мажор правой вниз: 3+4+1, E♭5–E♭4 | 8 | 40 | MIDI-челлендж | сначала detail-p-g-natural-minor-descent-right-01; сначала detail-p-f-major-thumb-fourth-connected-right-01; сначала detail-p-eflat-middle-descent-right-01; сначала detail-p-bflat-major-descent-right-01 |
| detail-p-eflat-white-black-pair-right-01 | Правая: G4–A♭4–B♭4, белая и две чёрные | 3 | 40 | MIDI-челлендж | сначала detail-p-black-03; сначала detail-p-bflat-major-ascent-right-01 |
| detail-p-eflat-upper-exit-right-01 | Правая: после B♭4/4–C5/1 прийти к E♭5/3 | 4 | 40 | MIDI-челлендж | сначала detail-p-f-major-fourth-thumb-connected-right-01; сначала detail-p-g-natural-minor-ascent-right-01 |
| detail-p-eflat-major-ascent-right-01 | Ми-бемоль мажор правой: 1+4+3, E♭4–E♭5 | 8 | 40 | MIDI-челлендж | сначала detail-p-bflat-second-thumb-right-01; сначала detail-p-eflat-white-black-pair-right-01; сначала detail-p-eflat-upper-exit-right-01 |
| detail-p-bflat-third-fourth-descent-left-01 | Левая: F3/3→E♭3/4 после G3/2 | 3 | 40 | MIDI-челлендж | сначала detail-p-d-natural-minor-descent-left-01; сначала detail-p-bflat-fourth-third-left-01 |
| detail-p-bflat-fourth-thumb-descent-left-01 | Левая: E♭3/4→D3/1 после F3/3 | 3 | 40 | MIDI-челлендж | сначала detail-p-bflat-third-fourth-descent-left-01; сначала detail-p-g-natural-minor-descent-left-01 |
| detail-p-bflat-major-descent-left-01 | Си-бемоль мажор левой: спуск 1+4+3, B♭3–B♭2 | 8 | 40 | MIDI-челлендж | сначала detail-p-bflat-second-thumb-descent-left-01; сначала detail-p-bflat-fourth-thumb-descent-left-01; сначала detail-p-d-natural-minor-descent-left-01; сначала detail-p-g-natural-minor-descent-left-01 |
| detail-p-fsharp-major-upper-three-descent-left-01 | Фа-диез мажор левой вниз: верхняя связка 2–1–2 | 3 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-descent-left-01; сначала detail-p-f-major-descent-checkpoint-left-01 |
| detail-p-eflat-middle-descent-left-01 | Левая вниз: C4–B♭3–A♭3 под 2–3–4 | 3 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-descent-left-01; сначала detail-p-e-major-descent-left-01 |
| detail-p-eflat-major-descent-left-01 | Ми-бемоль мажор левой вниз: 1+4+3, E♭4–E♭3 | 8 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-descent-left-01; сначала detail-p-eflat-middle-descent-left-01 |
| detail-p-bflat-major-prepared-paired-upper-descent-01 | Си-бемоль мажор двумя руками. Спуск до фа | 8 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-descent-left-01; сначала detail-p-bflat-major-descent-right-01 |
| detail-p-bflat-major-prepared-paired-middle-descent-01 | Си-бемоль мажор двумя руками. Через ми-бемоль вниз | 8 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-prepared-paired-upper-descent-01; сначала detail-p-bflat-major-descent-left-01; сначала detail-p-bflat-major-descent-right-01 |
| detail-p-bflat-major-prepared-paired-lower-descent-01 | Си-бемоль мажор двумя руками. Окончание спуска | 8 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-prepared-paired-middle-descent-01; сначала detail-p-bflat-major-descent-left-01; сначала detail-p-bflat-major-descent-right-01 |
| detail-p-bflat-major-prepared-paired-full-descent-01 | Си-бемоль мажор двумя руками. Октава вниз | 16 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-prepared-paired-upper-descent-01; сначала detail-p-bflat-major-prepared-paired-middle-descent-01; сначала detail-p-bflat-major-prepared-paired-lower-descent-01 |
| detail-p-bflat-major-prepared-paired-upper-turn-01 | Си-бемоль мажор двумя руками. Разворот на вершине | 10 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-prepared-paired-upper-ascent-01; сначала detail-p-bflat-major-prepared-paired-upper-descent-01 |
| detail-p-bflat-major-prepared-roundtrip-paired-01 | Си-бемоль мажор двумя руками. Вверх и вниз | 30 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-prepared-paired-full-ascent-01; сначала detail-p-bflat-major-prepared-paired-upper-turn-01; сначала detail-p-bflat-major-prepared-paired-full-descent-01 |
| detail-p-left-waltz-bass-01 | Левая: вальсовый бас и два созвучия | 10 | 48 | MIDI-челлендж | сначала course04-07; сначала detail-p-left-triple-pulse-01; сначала detail-p-left-position-triad-01 |
| detail-p-left-waltz-c-f-01 | Левая: смена до и фа в вальсе | 10 | 48 | MIDI-челлендж | сначала detail-p-triads-02; сначала detail-p-left-position-triad-01; сначала detail-p-left-waltz-bass-01 |
| detail-p-left-waltz-common-bass-01 | Левая: вальс со сменой созвучий над басом до | 10 | 48 | MIDI-челлендж | сначала detail-p-triads-02; сначала detail-p-c-f-common-bass-left-01; сначала detail-p-left-waltz-c-f-01 |
| detail-p-left-waltz-cadence-01 | Левая: три доли в конце вальса | 8 | 48 | MIDI-челлендж | сначала detail-p-triads-02; сначала detail-p-c-g7-common-tone-left-01; сначала detail-p-left-waltz-common-bass-01 |
| detail-p-left-waltz-pair-to-c-major-01 | Левая: от фа–ля к до–ми–соль | 8 | 48 | MIDI-челлендж | сначала detail-p-left-waltz-common-bass-01; сначала detail-p-left-waltz-cadence-01; сначала detail-p-triads-02 |
| detail-p-right-waltz-f-to-c-after-rest-01 | Правая: фа–до после восьмой паузы | 4 | 48 | MIDI-челлендж | сначала course04-07; сначала detail-p-eighth-rest-offbeat-right-01; сначала detail-p-hearing-03 |
| detail-p-left-waltz-root-fifth-01 | Левая: смена баса до–соль в вальсе | 10 | 48 | MIDI-челлендж | сначала detail-p-triads-02; сначала detail-p-g-major-split-left-01; сначала detail-p-left-waltz-common-bass-01 |
| detail-p-left-waltz-passing-bass-01 | Левая: си перед новым басом вальса | 5 | 48 | MIDI-челлендж | сначала detail-p-left-triple-pulse-01; сначала detail-p-g-major-split-left-01; сначала detail-p-eighth-rest-offbeat-left-01 |
| detail-p-paired-waltz-bass-upbeat-01 | Вальс: подведи басом к «раз» | 5 | 48 | MIDI-челлендж | сначала detail-p-left-waltz-passing-bass-01; сначала detail-p-bflat-major-prepared-paired-lower-ascent-01 |
| detail-p-left-waltz-approach-chord-01 | Левая: короткая си перед аккордом до мажора | 7 | 48 | MIDI-челлендж | сначала detail-p-triads-02; сначала detail-p-left-waltz-passing-bass-01; сначала detail-p-left-waltz-cadence-01 |
| detail-p-e-major-prepared-roundtrip-right-01 | Ми мажор правой: один разворот E4–E5–E4 | 15 | 40 | MIDI-челлендж | сначала detail-p-e-major-ascent-right-01; сначала detail-p-e-major-descent-right-01; сначала detail-p-g-major-upper-right-01 |
| detail-p-e-major-prepared-roundtrip-left-01 | Ми мажор левой: один разворот E3–E4–E3 | 15 | 40 | MIDI-челлендж | сначала detail-p-e-major-ascent-left-01; сначала detail-p-e-major-descent-left-01; сначала detail-p-g-major-upper-left-01 |
| detail-p-e-major-prepared-roundtrip-paired-01 | Ми мажор двумя руками: один разворот и возврат | 30 | 40 | MIDI-челлендж | сначала detail-p-e-major-connected-paired-ascent-01; сначала detail-p-e-major-connected-paired-descent-01; сначала detail-p-e-major-prepared-roundtrip-left-01; сначала detail-p-e-major-prepared-roundtrip-right-01 |
| detail-p-fsharp-major-thumb-half-step-right-01 | Правая: E♯5/1 → F♯5/2 через полутон | 2 | 40 | MIDI-челлендж | сначала detail-p-e-major-ascent-right-01 |
| detail-p-fsharp-major-upper-ascent-right-01 | Правая: D♯5/3 → E♯5/1 → F♯5/2 | 3 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-thumb-half-step-right-01; сначала detail-p-bflat-major-ascent-right-01 |
| detail-p-fsharp-major-four-thumb-right-01 | Правая: A♯4/4 → B4/1 через полутон | 2 | 40 | MIDI-челлендж | сначала detail-p-f-major-fourth-thumb-connected-right-01 |
| detail-p-b-major-upper-descent-right-01 | Правая: B4–A♯4–G♯4–F♯4–E4 под 5–4–3–2–1 | 5 | 40 | MIDI-челлендж | сначала detail-p-e-major-descent-right-01 |
| detail-p-b-major-thumb-exit-descent-right-01 | Правая: F♯4/2 → E4/1 → D♯4/3 | 3 | 40 | MIDI-челлендж | сначала detail-p-e-major-descent-right-01 |
| detail-p-b-major-descent-right-01 | Си мажор правой вниз: группы 5+3, B4–B3 | 8 | 40 | MIDI-челлендж | сначала detail-p-e-major-descent-right-01; сначала detail-p-b-major-upper-descent-right-01; сначала detail-p-b-major-thumb-exit-descent-right-01 |
| detail-p-b-major-thumb-exit-right-01 | Правая: D♯4/3 → E4/1 → F♯4/2 | 3 | 40 | MIDI-челлендж | сначала detail-p-e-major-ascent-right-01 |
| detail-p-b-major-upper-ascent-right-01 | Правая: E4–F♯4–G♯4–A♯4–B4 под 1–2–3–4–5 | 5 | 40 | MIDI-челлендж | сначала detail-p-e-major-ascent-right-01 |
| detail-p-b-major-ascent-right-01 | Си мажор правой: группы 3+5, B3–B4 | 8 | 40 | MIDI-челлендж | сначала detail-p-e-major-ascent-right-01; сначала detail-p-b-major-thumb-exit-right-01; сначала detail-p-b-major-upper-ascent-right-01 |
| detail-p-fsharp-major-thumb-exit-right-01 | Правая: A♯4/4 → B4/1 → C♯5/2 | 3 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-four-thumb-right-01; сначала detail-p-b-major-ascent-right-01 |
| detail-p-fsharp-major-ascent-right-01 | Фа-диез мажор правой: группы3+3+2, F♯4–F♯5 | 8 | 40 | MIDI-челлендж | сначала detail-p-b-major-ascent-right-01; сначала detail-p-fsharp-major-thumb-exit-right-01; сначала detail-p-fsharp-major-upper-ascent-right-01 |
| detail-p-fsharp-major-top-half-step-descent-right-01 | Правая: F♯5/2 → E♯5/1 через полутон | 2 | 40 | MIDI-челлендж | сначала detail-p-e-major-descent-right-01; сначала detail-p-fsharp-major-ascent-right-01 |
| detail-p-fsharp-major-upper-three-descent-right-01 | Правая вниз: F♯5–E♯5–D♯5 под 2–1–3 | 3 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-top-half-step-descent-right-01; сначала detail-p-bflat-major-descent-right-01 |
| detail-p-fsharp-major-upper-descent-right-01 | Правая вниз: F♯5–B4, связка 2–1–3–2–1 | 5 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-upper-three-descent-right-01; сначала detail-p-b-major-descent-right-01 |
| detail-p-fsharp-major-thumb-fourth-descent-right-01 | Правая: B4/1 → A♯4/4 через полутон | 2 | 40 | MIDI-челлендж | сначала detail-p-f-major-thumb-fourth-connected-right-01; сначала detail-p-fsharp-major-ascent-right-01 |
| detail-p-fsharp-major-lower-descent-right-01 | Правая вниз: B4–A♯4–G♯4 под 1–4–3 | 3 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-thumb-fourth-descent-right-01; сначала detail-p-eflat-major-descent-right-01 |
| detail-p-fsharp-major-lower-four-descent-right-01 | Правая вниз: B4–F♯4, связка 1–4–3–2 | 4 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-lower-descent-right-01; сначала detail-p-e-major-descent-right-01 |
| detail-p-fsharp-major-descent-right-01 | Фа-диез мажор правой вниз: группы 2+3+3, F♯5–F♯4 | 8 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-upper-descent-right-01; сначала detail-p-fsharp-major-lower-four-descent-right-01 |
| detail-p-fsharp-major-prepared-roundtrip-right-01 | Фа-диез мажор правой: октава вверх и обратно | 15 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-right-01; сначала detail-p-fsharp-major-descent-right-01 |
| detail-p-csharp-major-upper-four-descent-right-01 | Правая: C♯5–B♯4–A♯4–G♯4 под 2–1–4–3 | 4 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-descent-right-01; сначала detail-p-f-major-descent-checkpoint-right-01 |
| detail-p-csharp-major-descent-right-01 | До-диез мажор правой вниз: две готовые группы C♯5–C♯4 | 8 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-descent-right-01; сначала detail-p-csharp-major-upper-four-descent-right-01 |
| detail-p-csharp-major-upper-four-ascent-right-01 | Правая: G♯4–A♯4–B♯4–C♯5 под 3–4–1–2 | 4 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-right-01; сначала detail-p-f-major-ascent-checkpoint-right-01 |
| detail-p-csharp-major-ascent-right-01 | До-диез мажор правой вверх: две готовые группы C♯4–C♯5 | 8 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-right-01; сначала detail-p-csharp-major-upper-four-ascent-right-01 |
| detail-p-csharp-major-apex-turn-right-01 | Правая: C5–C♯5–C5 с одним разворотом | 3 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-ascent-right-01; сначала detail-p-csharp-major-descent-right-01 |
| detail-p-csharp-major-prepared-roundtrip-right-01 | До-диез мажор правой: один разворот C♯4–C♯5–C♯4 | 15 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-ascent-right-01; сначала detail-p-csharp-major-descent-right-01; сначала detail-p-csharp-major-apex-turn-right-01 |
| detail-p-b-major-prepared-roundtrip-right-01 | Си мажор правой: октава вверх и обратно | 15 | 40 | MIDI-челлендж | сначала detail-p-b-major-ascent-right-01; сначала detail-p-b-major-descent-right-01 |
| detail-p-b-major-upper-descent-left-01 | Левая вниз: B3–A♯3–G♯3–F♯3 под 1–2–3–4 | 4 | 40 | MIDI-челлендж | сначала detail-p-e-major-descent-left-01 |
| detail-p-eflat-middle-ascent-left-01 | Левая: G3–A♭3–B♭3 под 1–4–3 | 3 | 40 | MIDI-челлендж | сначала detail-p-bflat-thumb-fourth-left-01; сначала detail-p-e-major-ascent-left-01 |
| detail-p-eflat-major-ascent-left-01 | Ми-бемоль мажор левой: 3+4+1, E♭3–E♭4 | 8 | 40 | MIDI-челлендж | сначала detail-p-bflat-major-ascent-left-01; сначала detail-p-eflat-middle-ascent-left-01; сначала detail-p-g-natural-minor-ascent-left-01; сначала detail-p-bflat-thumb-second-terminal-left-01 |
| detail-p-b-major-lower-combination-left-01 | Левая: B2–C♯3–D♯3 пальцами 4–3–2 | 3 | 40 | MIDI-челлендж | сначала detail-p-d-major-ascent-left-01; сначала detail-p-e-major-ascent-left-01 |
| detail-p-b-major-thumb-fourth-left-01 | Левая: E3/1 → F♯3/4 через целый тон | 3 | 40 | MIDI-челлендж | сначала detail-p-bflat-thumb-fourth-left-01; сначала detail-p-e-major-ascent-left-01 |
| detail-p-b-major-thumb-first-left-01 | Левая вниз: F♯3/4 → E3/1 через целый тон | 3 | 40 | MIDI-челлендж | сначала detail-p-b-major-upper-descent-left-01; сначала detail-p-b-major-thumb-fourth-left-01; сначала detail-p-eflat-major-descent-left-01 |
| detail-p-b-major-lower-descent-left-01 | Левая вниз: E3–D♯3–C♯3–B2 под 1–2–3–4 | 4 | 40 | MIDI-челлендж | сначала detail-p-e-major-descent-left-01; сначала detail-p-d-major-descent-left-01 |
| detail-p-b-major-descent-left-01 | Си мажор левой вниз: группы 4+4, B3–B2 | 8 | 40 | MIDI-челлендж | сначала detail-p-b-major-upper-descent-left-01; сначала detail-p-b-major-thumb-first-left-01; сначала detail-p-b-major-lower-descent-left-01 |
| detail-p-fsharp-major-descent-left-01 | Фа-диез мажор левой вниз: группы 2+3+3, F♯4–F♯3 | 8 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-upper-three-descent-left-01; сначала detail-p-e-major-descent-left-01; сначала detail-p-b-major-descent-left-01 |
| detail-p-csharp-major-lower-four-descent-left-01 | Левая: F♯3–E♯3–D♯3–C♯3 под 4–1–2–3 | 4 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-descent-left-01; сначала detail-p-bflat-major-descent-left-01 |
| detail-p-csharp-major-descent-left-01 | До-диез мажор левой вниз: две готовые группы C♯4–C♯3 | 8 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-descent-left-01; сначала detail-p-csharp-major-lower-four-descent-left-01 |
| detail-p-b-major-ascent-left-01 | Си мажор левой: группы 4+4, B2–B3 | 8 | 40 | MIDI-челлендж | сначала detail-p-b-major-lower-combination-left-01; сначала detail-p-b-major-thumb-fourth-left-01; сначала detail-p-e-major-ascent-left-01 |
| detail-p-b-major-prepared-roundtrip-left-01 | Си мажор левой: октава вверх и обратно | 15 | 40 | MIDI-челлендж | сначала detail-p-b-major-ascent-left-01; сначала detail-p-b-major-descent-left-01 |
| detail-p-fsharp-major-ascent-left-01 | Фа-диез мажор левой вверх: группы 4+3+1, F♯3–F♯4 | 8 | 40 | MIDI-челлендж | сначала detail-p-b-major-ascent-left-01; сначала detail-p-e-major-ascent-left-01; сначала detail-p-fsharp-major-upper-three-ascent-left-01 |
| detail-p-fsharp-major-prepared-roundtrip-left-01 | Фа-диез мажор левой: октава вверх и обратно | 15 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-left-01; сначала detail-p-fsharp-major-descent-left-01 |
| detail-p-fsharp-major-lower-three-paired-ascent-01 | Две руки: три чёрные пары F♯–G♯–A♯, левая 4–3–2 / правая 2–3–4 | 6 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-left-01; сначала detail-p-fsharp-major-ascent-right-01; сначала detail-p-e-major-connected-paired-ascent-01 |
| detail-p-b-major-prepared-paired-upper-turn-01 | Си мажор двумя руками: три чёрные пары и разворот | 14 | 40 | MIDI-челлендж | сначала detail-p-b-major-prepared-roundtrip-left-01; сначала detail-p-b-major-prepared-roundtrip-right-01; сначала detail-p-fsharp-major-lower-three-paired-ascent-01 |
| detail-p-b-major-prepared-paired-middle-descent-01 | Си мажор двумя руками. Спуск через ми | 6 | 40 | MIDI-челлендж | сначала detail-p-b-major-descent-left-01; сначала detail-p-b-major-thumb-exit-descent-right-01; сначала detail-p-b-major-prepared-paired-upper-turn-01 |
| detail-p-b-major-prepared-paired-lower-descent-01 | Си мажор двумя руками. Окончание на си | 6 | 40 | MIDI-челлендж | сначала detail-p-b-major-lower-descent-left-01; сначала detail-p-b-major-descent-right-01; сначала detail-p-b-major-prepared-paired-middle-descent-01 |
| detail-p-b-major-prepared-paired-joined-descent-01 | Си мажор двумя руками. Один ре-диез на стыке | 10 | 40 | MIDI-челлендж | сначала detail-p-b-major-prepared-paired-middle-descent-01; сначала detail-p-b-major-prepared-paired-lower-descent-01; сначала detail-p-b-major-descent-left-01; сначала detail-p-b-major-descent-right-01 |
| detail-p-b-major-prepared-paired-full-descent-01 | Си мажор двумя руками. Октава вниз | 16 | 40 | MIDI-челлендж | сначала detail-p-b-major-prepared-paired-upper-turn-01; сначала detail-p-b-major-prepared-paired-joined-descent-01; сначала detail-p-b-major-descent-left-01; сначала detail-p-b-major-descent-right-01 |
| detail-p-b-major-prepared-paired-lower-ascent-01 | Си мажор двумя руками. Начало с белых си | 6 | 40 | MIDI-челлендж | сначала detail-p-b-major-lower-combination-left-01; сначала detail-p-b-major-ascent-right-01; сначала detail-p-fsharp-major-lower-three-paired-ascent-01 |
| detail-p-fsharp-major-middle-three-paired-ascent-01 | Две руки: A♯–B–C♯, левая 2–1–3 / правая 4–1–2 | 6 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-left-01; сначала detail-p-fsharp-major-ascent-right-01; сначала detail-p-fsharp-major-lower-three-paired-ascent-01 |
| detail-p-b-major-prepared-paired-middle-01 | Си мажор двумя руками. Два больших на ми | 6 | 40 | MIDI-челлендж | сначала detail-p-b-major-prepared-roundtrip-left-01; сначала detail-p-b-major-prepared-roundtrip-right-01; сначала detail-p-fsharp-major-middle-three-paired-ascent-01 |
| detail-p-b-major-prepared-paired-joined-ascent-01 | Си мажор двумя руками. Один фа-диез на стыке | 10 | 40 | MIDI-челлендж | сначала detail-p-b-major-prepared-paired-middle-01; сначала detail-p-b-major-prepared-paired-upper-turn-01; сначала detail-p-b-major-prepared-roundtrip-left-01; сначала detail-p-b-major-prepared-roundtrip-right-01 |
| detail-p-b-major-prepared-paired-full-ascent-01 | Си мажор двумя руками. Октава вверх | 16 | 40 | MIDI-челлендж | сначала detail-p-b-major-prepared-paired-lower-ascent-01; сначала detail-p-b-major-prepared-paired-joined-ascent-01; сначала detail-p-b-major-prepared-paired-upper-turn-01; сначала detail-p-b-major-ascent-left-01; сначала detail-p-b-major-ascent-right-01 |
| detail-p-b-major-prepared-roundtrip-paired-01 | Си мажор двумя руками. Вверх и обратно | 30 | 40 | MIDI-челлендж | сначала detail-p-b-major-prepared-paired-full-ascent-01; сначала detail-p-b-major-prepared-paired-full-descent-01; сначала detail-p-b-major-prepared-paired-upper-turn-01; сначала detail-p-b-major-prepared-roundtrip-left-01; сначала detail-p-b-major-prepared-roundtrip-right-01 |
| detail-p-fsharp-major-upper-three-paired-ascent-01 | Две руки: D♯–E♯–F♯, левая 2–1–2 / правая 3–1–2 | 6 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-left-01; сначала detail-p-fsharp-major-ascent-right-01; сначала detail-p-fsharp-major-middle-three-paired-ascent-01 |
| detail-p-fsharp-major-connected-paired-ascent-01 | Фа-диез мажор двумя руками: три связки в одной фразе | 16 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-left-01; сначала detail-p-fsharp-major-ascent-right-01; сначала detail-p-fsharp-major-lower-three-paired-ascent-01; сначала detail-p-fsharp-major-middle-three-paired-ascent-01; сначала detail-p-fsharp-major-upper-three-paired-ascent-01 |
| detail-p-fsharp-major-upper-three-paired-descent-01 | Две руки вниз: F♯–E♯–D♯, левая2–1–2 / правая2–1–3 | 6 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-descent-left-01; сначала detail-p-fsharp-major-descent-right-01; сначала detail-p-fsharp-major-connected-paired-ascent-01 |
| detail-p-fsharp-major-prepared-paired-apex-01 | Фа-диез мажор: разворот двумя руками | 10 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-prepared-roundtrip-left-01; сначала detail-p-fsharp-major-prepared-roundtrip-right-01; сначала detail-p-fsharp-major-upper-three-paired-ascent-01; сначала detail-p-fsharp-major-upper-three-paired-descent-01 |
| detail-p-fsharp-major-middle-three-paired-descent-01 | Две руки вниз: D♯–C♯–B, левая2–3–1 / правая3–2–1 | 6 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-descent-left-01; сначала detail-p-fsharp-major-descent-right-01; сначала detail-p-fsharp-major-connected-paired-ascent-01; сначала detail-p-fsharp-major-upper-three-paired-descent-01 |
| detail-p-fsharp-major-lower-four-paired-descent-01 | Две руки вниз: B–A♯–G♯–F♯, левая1–2–3–4 / правая1–4–3–2 | 8 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-descent-left-01; сначала detail-p-fsharp-major-descent-right-01; сначала detail-p-fsharp-major-connected-paired-ascent-01; сначала detail-p-fsharp-major-middle-three-paired-descent-01 |
| detail-p-fsharp-major-connected-paired-descent-01 | Фа-диез мажор двумя руками вниз: три связки в одной фразе | 16 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-descent-left-01; сначала detail-p-fsharp-major-descent-right-01; сначала detail-p-fsharp-major-upper-three-paired-descent-01; сначала detail-p-fsharp-major-middle-three-paired-descent-01; сначала detail-p-fsharp-major-lower-four-paired-descent-01 |
| detail-p-fsharp-major-prepared-roundtrip-paired-01 | Фа-диез мажор двумя руками: октава вверх и обратно | 30 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-connected-paired-ascent-01; сначала detail-p-fsharp-major-connected-paired-descent-01; сначала detail-p-fsharp-major-prepared-roundtrip-left-01; сначала detail-p-fsharp-major-prepared-roundtrip-right-01; сначала detail-p-fsharp-major-prepared-paired-apex-01 |
| detail-p-csharp-major-upper-four-paired-descent-01 | Две руки: C♯4+C♯5 → G♯3+G♯4 | 8 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-descent-left-01; сначала detail-p-csharp-major-descent-right-01; сначала detail-p-fsharp-major-connected-paired-descent-01 |
| detail-p-csharp-major-lower-four-paired-descent-01 | Две руки: F♯3+F♯4 → C♯3+C♯4 | 8 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-descent-left-01; сначала detail-p-csharp-major-descent-right-01; сначала detail-p-fsharp-major-connected-paired-descent-01 |
| detail-p-csharp-major-connected-paired-descent-01 | До-диез мажор двумя руками: две готовые группы вниз | 16 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-descent-left-01; сначала detail-p-csharp-major-descent-right-01; сначала detail-p-csharp-major-upper-four-paired-descent-01; сначала detail-p-csharp-major-lower-four-paired-descent-01; сначала detail-p-fsharp-major-connected-paired-descent-01 |
| detail-p-csharp-major-lower-four-ascent-left-01 | Левая: C♯3–D♯3–E♯3–F♯3 под 3–2–1–4 | 4 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-left-01; сначала detail-p-bflat-major-ascent-left-01 |
| detail-p-csharp-major-ascent-left-01 | До-диез мажор левой вверх: две готовые группы C♯3–C♯4 | 8 | 40 | MIDI-челлендж | сначала detail-p-fsharp-major-ascent-left-01; сначала detail-p-csharp-major-lower-four-ascent-left-01 |
| detail-p-csharp-major-apex-turn-left-01 | Левая: C4–C♯4–C4 с одним разворотом | 3 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-ascent-left-01; сначала detail-p-csharp-major-descent-left-01 |
| detail-p-csharp-major-prepared-roundtrip-left-01 | До-диез мажор левой: один разворот C♯3–C♯4–C♯3 | 15 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-ascent-left-01; сначала detail-p-csharp-major-descent-left-01; сначала detail-p-csharp-major-apex-turn-left-01 |
| detail-p-csharp-major-lower-four-paired-ascent-01 | Две руки: C♯3+C♯4 → F♯3+F♯4 | 8 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-ascent-left-01; сначала detail-p-csharp-major-ascent-right-01; сначала detail-p-fsharp-major-connected-paired-ascent-01 |
| detail-p-csharp-major-upper-four-paired-ascent-01 | Две руки: G♯3+G♯4 → C♯4+C♯5 | 8 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-ascent-left-01; сначала detail-p-csharp-major-ascent-right-01; сначала detail-p-fsharp-major-connected-paired-ascent-01 |
| detail-p-csharp-major-connected-paired-ascent-01 | До-диез мажор двумя руками: две готовые группы вверх | 16 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-ascent-left-01; сначала detail-p-csharp-major-ascent-right-01; сначала detail-p-csharp-major-lower-four-paired-ascent-01; сначала detail-p-csharp-major-upper-four-paired-ascent-01; сначала detail-p-fsharp-major-connected-paired-ascent-01 |
| detail-p-csharp-major-apex-turn-paired-01 | Две руки: C4+C5 → C♯4+C♯5 → C4+C5 | 6 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-apex-turn-left-01; сначала detail-p-csharp-major-apex-turn-right-01; сначала detail-p-csharp-major-connected-paired-ascent-01; сначала detail-p-csharp-major-connected-paired-descent-01 |
| detail-p-csharp-major-prepared-roundtrip-paired-01 | До-диез мажор двумя руками: один разворот и возврат | 30 | 40 | MIDI-челлендж | сначала detail-p-csharp-major-prepared-roundtrip-left-01; сначала detail-p-csharp-major-prepared-roundtrip-right-01; сначала detail-p-csharp-major-apex-turn-paired-01; сначала detail-p-csharp-major-connected-paired-ascent-01; сначала detail-p-csharp-major-connected-paired-descent-01 |
| detail-p-paired-waltz-pulse-01 | Две руки: мелодия над вальсовым пульсом | 12 | 48 | MIDI-челлендж | сначала course01-02; сначала course04-07; сначала course01-07 |
| detail-p-paired-waltz-bass-shift-01 | Две руки: смена баса до–фа в вальсе | 12 | 48 | MIDI-челлендж | сначала detail-p-relocate-02; сначала course04-07; сначала course01-07 |
| detail-p-paired-waltz-shared-rest-01 | Две руки: общая пауза в вальсе | 10 | 48 | MIDI-челлендж | сначала detail-p-left-triple-pulse-01; сначала detail-p-relocate-02; сначала course01-07 |
| detail-p-paired-waltz-right-rest-01 | Вальс: левая играет на «три» | 11 | 48 | MIDI-челлендж | сначала course01-02; сначала detail-p-relocate-02; сначала course01-07 |
| detail-p-paired-waltz-delayed-melody-01 | Вальс: мелодия вступает на «два» | 6 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-bass-upbeat-01; сначала detail-p-paired-waltz-right-rest-01 |
| detail-p-paired-waltz-dyad-entry-01 | Вальс: мелодия над двумя нотами левой | 6 | 48 | MIDI-челлендж | сначала detail-p-left-waltz-c-f-01; сначала detail-p-paired-waltz-delayed-melody-01; сначала course04-06 |
| detail-p-paired-waltz-common-bass-01 | Вальс: меняем созвучие над тем же басом | 12 | 48 | MIDI-челлендж | сначала detail-p-left-waltz-common-bass-01; сначала detail-p-paired-waltz-dyad-entry-01; сначала course04-06 |
| detail-p-paired-waltz-root-fifth-01 | Вальс: смена баса под прежним созвучием | 12 | 48 | MIDI-челлендж | сначала detail-p-left-waltz-root-fifth-01; сначала detail-p-paired-waltz-common-bass-01 |
| detail-p-paired-waltz-pickup-dyad-01 | Вальс: от подводящей си к созвучию | 9 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-delayed-melody-01; сначала detail-p-paired-waltz-root-fifth-01 |
| detail-p-paired-waltz-shared-cadence-01 | Вальс: заключительный аккорд обеими руками | 8 | 48 | MIDI-челлендж | сначала detail-p-left-waltz-approach-chord-01; сначала detail-p-paired-waltz-bass-upbeat-01 |
| detail-p-paired-waltz-chord-to-bass-01 | Вальс с паузой и новым басом | 5 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-shared-cadence-01; сначала detail-p-paired-waltz-shared-rest-01; сначала detail-p-paired-waltz-bass-upbeat-01 |
| detail-p-paired-waltz-left-rest-01 | Вальс: правая играет на «три» | 11 | 48 | MIDI-челлендж | сначала course04-07; сначала detail-p-relocate-02; сначала course01-07 |
| detail-p-paired-waltz-handoff-01 | Вальс: передай пульс другой руке | 10 | 48 | MIDI-челлендж | сначала course01-02; сначала course04-07; сначала detail-p-relocate-02; сначала course01-07 |
| detail-p-paired-waltz-eighth-handoff-01 | Вальс: передай пульс на «два-и» | 12 | 48 | MIDI-челлендж | сначала detail-p-left-eighth-pairs-01; сначала detail-p-eighth-rest-offbeat-right-01; сначала course04-07; сначала course01-07 |
| detail-p-paired-waltz-right-after-bass-01 | Правая отвечает басу в вальсе | 6 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-chord-to-bass-01; сначала detail-p-paired-waltz-delayed-melody-01; сначала detail-p-paired-waltz-eighth-handoff-01 |
| detail-p-paired-waltz-shared-return-01 | Аккорд возвращается после тихой доли | 10 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-right-after-bass-01; сначала detail-p-paired-waltz-shared-rest-01; сначала detail-p-paired-waltz-shared-cadence-01 |
| detail-p-paired-waltz-altered-voicing-01 | Вальс: новое созвучие после тихой доли | 9 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-shared-return-01; сначала detail-p-paired-waltz-common-bass-01 |
| detail-p-paired-waltz-double-reply-01 | Вальс с ответом до–ре перед аккордом | 10 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-altered-voicing-01; сначала detail-p-paired-waltz-right-rest-01 |
| detail-p-paired-waltz-right-entry-01 | Вальс с фа на «раз» и басом на «два» | 6 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-chord-to-bass-01; сначала detail-p-paired-waltz-double-reply-01 |
| detail-p-left-waltz-eighth-relocate-01 | Левая: смени бас за восьмую паузу | 6 | 48 | MIDI-челлендж | сначала detail-p-relocate-02; сначала detail-p-left-eighth-pairs-01; сначала detail-p-eighth-rest-repeat-left-01; сначала course04-07 |
| detail-p-paired-waltz-joined-third-01 | Вальс с общим созвучием на «три» | 9 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-right-entry-01; сначала detail-p-left-waltz-eighth-relocate-01; сначала detail-p-paired-waltz-double-reply-01 |
| detail-p-paired-waltz-bass-melody-third-01 | Вальс с коротким до перед созвучием | 9 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-right-after-bass-01; сначала detail-p-paired-waltz-double-reply-01; сначала detail-p-paired-waltz-joined-third-01 |
| detail-p-paired-waltz-right-downbeat-01 | Вальс: мелодия продолжается на новом «раз» | 10 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-bass-melody-third-01; сначала detail-p-paired-waltz-left-rest-01; сначала course04-07 |
| detail-p-paired-waltz-left-downbeat-01 | Вальс: левая продолжает на новом «раз» | 10 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-bass-melody-third-01; сначала detail-p-paired-waltz-right-rest-01; сначала course03-06 |
| detail-p-paired-waltz-right-then-left-01 | Вальс: соль правой, ми левой | 11 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-right-downbeat-01; сначала detail-p-paired-waltz-left-downbeat-01; сначала detail-p-paired-waltz-right-entry-01 |
| detail-p-paired-waltz-rejoin-third-01 | Вальс: руки снова вместе на «три» | 14 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-right-then-left-01; сначала detail-p-paired-waltz-joined-third-01; сначала course03-06; сначала course04-07 |
| detail-p-paired-waltz-f-to-c-after-rest-01 | Вальс: от фа–ля–фа к до мажору | 9 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-rejoin-third-01; сначала detail-p-left-waltz-pair-to-c-major-01; сначала detail-p-right-waltz-f-to-c-after-rest-01 |
| detail-p-paired-waltz-c-major-right-continues-01 | Вальс: левая отпускает, правая продолжает | 6 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-f-to-c-after-rest-01; сначала course04-07 |
| detail-p-paired-waltz-right-melody-to-g-bass-01 | Вальс: от ми правой к басу соль | 7 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-c-major-right-continues-01; сначала detail-p-paired-waltz-right-downbeat-01 |
| detail-p-left-waltz-g-major-bass-top-middle-01 | Левая: соль–ре–си в вальсе | 3 | 48 | MIDI-челлендж | сначала detail-p-left-waltz-passing-bass-01; сначала detail-p-paired-waltz-bass-upbeat-01; сначала detail-p-g-major-split-left-01 |
| detail-p-paired-waltz-right-melody-to-broken-g-major-01 | Вальс: от мелодии к соль–ре–си | 9 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-right-melody-to-g-bass-01; сначала detail-p-left-waltz-g-major-bass-top-middle-01 |
| detail-p-paired-waltz-two-c-after-full-b-01 | Вальс: два до после левого такта | 11 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-right-melody-to-broken-g-major-01; сначала detail-p-paired-waltz-bass-upbeat-01 |
| detail-p-right-black-groups-pentatonic-shift-01 | Правая: с двух чёрных на три | 5 | 48 | MIDI-челлендж | сначала detail-p-black-01; сначала detail-p-black-03 |
| detail-p-right-black-groups-leftward-return-01 | Правая: с трёх чёрных на две | 5 | 48 | MIDI-челлендж | сначала detail-p-black-03; сначала detail-p-black-01; сначала detail-p-right-black-groups-pentatonic-shift-01 |
| detail-p-left-black-groups-leftward-transfer-01 | Левая: с трёх чёрных на две | 5 | 48 | MIDI-челлендж | сначала detail-p-black-04; сначала detail-p-csharp-major-lower-four-descent-left-01 |
| detail-p-left-black-groups-rightward-transfer-01 | Левая: с двух чёрных на три | 5 | 48 | MIDI-челлендж | сначала detail-p-csharp-major-lower-four-ascent-left-01; сначала detail-p-black-04 |
| detail-p-paired-black-groups-rightward-transfer-01 | Обе руки: с двух чёрных на три | 10 | 48 | MIDI-челлендж | сначала detail-p-left-black-groups-rightward-transfer-01; сначала detail-p-right-black-groups-pentatonic-shift-01; сначала detail-p-paired-waltz-shared-rest-01 |
| detail-p-paired-black-groups-leftward-return-01 | Обе руки: с трёх чёрных на две | 10 | 48 | MIDI-челлендж | сначала detail-p-left-black-groups-leftward-transfer-01; сначала detail-p-right-black-groups-leftward-return-01; сначала detail-p-paired-black-groups-rightward-transfer-01 |
| detail-p-paired-black-groups-diverging-transfer-01 | Обе руки: перенос в разные стороны | 8 | 48 | MIDI-челлендж | сначала detail-p-left-black-groups-leftward-transfer-01; сначала detail-p-right-black-groups-pentatonic-shift-01; сначала detail-p-paired-black-groups-leftward-return-01 |
| detail-p-paired-black-groups-converging-transfer-01 | Обе руки: сближение после паузы | 8 | 48 | MIDI-челлендж | сначала detail-p-left-black-groups-rightward-transfer-01; сначала detail-p-right-black-groups-leftward-return-01; сначала detail-p-paired-black-groups-diverging-transfer-01 |
| detail-p-left-repeat-right-black-groups-transfer-01 | Левая повторяет ре, правая переносится | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-repeat-left-01; сначала detail-p-right-black-groups-pentatonic-shift-01; сначала detail-p-eighth-rest-repeat-paired-01 |
| detail-p-right-repeat-left-black-groups-transfer-01 | Правая повторяет до, левая переносится | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-repeat-right-01; сначала detail-p-left-black-groups-rightward-transfer-01; сначала detail-p-eighth-rest-repeat-paired-01 |
| detail-p-right-repeat-left-black-groups-return-01 | Правая повторяет до, левая возвращается | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-repeat-right-01; сначала detail-p-left-black-groups-leftward-transfer-01; сначала detail-p-eighth-rest-repeat-paired-01 |
| detail-p-left-repeat-right-black-groups-return-01 | Левая повторяет ре, правая возвращается | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-repeat-left-01; сначала detail-p-right-black-groups-leftward-return-01; сначала detail-p-eighth-rest-repeat-paired-01 |
| detail-p-left-finger-change-right-repeat-01 | Левая меняет палец, правая повторяет до | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-thumb-middle-left-01; сначала detail-p-eighth-rest-repeat-right-01; сначала detail-p-eighth-rest-repeat-paired-01 |
| detail-p-right-finger-change-left-repeat-01 | Правая меняет палец, левая повторяет ре | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-thumb-middle-right-01; сначала detail-p-eighth-rest-repeat-paired-01; сначала detail-p-scale-03 |
| detail-p-both-finger-change-after-rest-01 | Обе руки меняют пальцы после паузы | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-thumb-middle-left-01; сначала detail-p-eighth-rest-thumb-middle-right-01; сначала detail-p-left-finger-change-right-repeat-01; сначала detail-p-right-finger-change-left-repeat-01 |
| detail-p-both-thumbs-after-rest-01 | Обе руки возвращаются к большим пальцам | 8 | 48 | MIDI-челлендж | сначала detail-p-eighth-rest-middle-thumb-left-d-01; сначала detail-p-eighth-rest-middle-thumb-right-01; сначала detail-p-both-finger-change-after-rest-01 |
| detail-p-paired-waltz-left-then-right-01 | Вальс: ми левой, соль правой | 11 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-left-downbeat-01; сначала detail-p-paired-waltz-right-downbeat-01; сначала detail-p-paired-waltz-right-after-bass-01 |
| detail-p-paired-waltz-eighth-bass-shift-01 | Вальс: перенеси бас на «и» | 12 | 48 | MIDI-челлендж | сначала detail-p-left-waltz-eighth-relocate-01; сначала detail-p-paired-waltz-eighth-handoff-01 |
| detail-p-paired-waltz-upbeat-01 | Вальс: начни фразу с «три-и» | 11 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-eighth-handoff-01; сначала detail-p-paired-waltz-pulse-01 |
| detail-p-paired-waltz-barline-handoff-01 | Вальс: передай «три-и» к новому такту | 12 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-upbeat-01; сначала detail-p-paired-waltz-eighth-handoff-01 |
| detail-p-paired-waltz-bass-handoff-01 | Вальс: передай восьмую басу | 6 | 48 | MIDI-челлендж | сначала detail-p-paired-waltz-bass-upbeat-01; сначала detail-p-paired-waltz-barline-handoff-01 |
| oct201--2 | Семь ступеней C2–B2 | 65 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct202--2 | Через одну | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct203--2 | Диезы C2 | 48 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct204--2 | Интервалы | 70 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct205--2 | Быстрые группы | 105 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct206--2 | Скачки | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct207--2 | Длинная цепочка | 76 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct208--2 | Контрольная практика C2-B2 | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct301 | Семь ступеней C3–B3 | 65 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct302 | Через одну | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct303 | Диезы C3 | 48 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct304 | Интервалы | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct305 | Быстрые группы | 105 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct306 | Скачки | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct307 | Длинная цепочка | 76 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct308 | Контрольная практика C3-B3 | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct401 | Семь ступеней C4–B4 | 65 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct402 | Через одну | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct403 | Диезы C4 | 48 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct404 | Интервалы | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct405 | Быстрые группы | 105 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct406 | Скачки | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct407 | Длинная цепочка | 76 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct408 | Контрольная практика C4-B4 | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct501 | Гаммообразный ход C5–C6 | 75 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct502 | Через одну | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct503 | Диезы C5 | 56 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct504 | Интервалы | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct505 | Быстрые группы | 105 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct506 | Скачки | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct507 | Длинная цепочка | 76 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct508 | Контрольная практика C5-B5 | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct601 | Гамма C6 | 75 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct602 | Через одну | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct603 | Диезы C6 | 52 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct604 | Интервалы | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct605 | Быстрые группы | 105 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct606 | Скачки | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct607 | Длинная цепочка | 76 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct608 | Контрольная практика C6-C7 | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| pos01 | C вверх через несколько регистров | 15 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| pos02 | C вниз через несколько регистров | 15 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| pos03 | C и C# ориентиры | 18 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| pos04 | Левая-правая лесенка | 40 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| pos05 | Октава за октавой | 30 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| pos06 | Интервалы C | 40 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| pos07 | Контрольная практика ориентации | 54 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posr01 | Позиция C4-G4 | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posr02 | Позиция D4-A4 | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posr03 | Позиция E4-B4 | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posr04 | Позиция C5-G5 | 50 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posr05 | Плавный перенос позиции | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posr06 | Скачки между позициями | 90 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posr07 | Быстрые переносы | 125 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posr08 | Контрольная практика правой: позиции | 136 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posl01 | Позиция C3-G3 | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posl02 | Позиция D3-A3 | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posl03 | Позиция E3-B3 | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posl04 | Низкая позиция C2-G2 | 50 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posl05 | Плавный перенос левой | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posl06 | Басовые скачки | 90 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posl07 | Быстрые переносы левой | 125 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| posl08 | Контрольная практика левой: позиции | 116 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgr01 | Позиция C4-G4 | 75 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgr02 | Расширение и перенос до B4 | 75 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgr03 | Скачки через клавишу | 90 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgr04 | Белые + чёрные | 88 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgr05 | Быстрые группы и аккорды | 105 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgr06 | Фрагмент мелодии с аккордом | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgr07 | Длинная ровность пальцев | 104 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgr08 | Контрольная практика правой аппликатуры | 128 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgl01 | Позиция C3-G3 | 75 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgl02 | Расширение левой | 75 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgl03 | Скачки баса | 90 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgl04 | Левая с чёрными | 88 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgl05 | Быстрые группы и аккорды | 105 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgl06 | Фрагмент басовой мелодии | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgl07 | Длинная ровность левой | 104 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fgl08 | Контрольная практика левой аппликатуры | 128 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black201 | C-D с диезами | 24 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black202 | Средняя октава | 33 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black203 | Домашний ряд с диезами | 24 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black204 | Левая с диезами | 24 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black205 | Белая+чёрная пара | 36 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black206 | Контрольная практика чёрных клавиш | 48 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black301 | Чёрные ориентиры и хроматический проход C2–B2 | 63 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black302 | Чёрные ориентиры и хроматический проход C3–B3 | 63 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black303 | Чёрные ориентиры и хроматический проход C4–B4 | 63 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black304 | Чёрные ориентиры и хроматический проход C5–B5 | 63 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black305 | Чёрные ориентиры и хроматический проход C6–B6 | 63 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black306 | Музыкальные связки | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black307 | Пары белая+чёрная | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| black308 | Контрольная практика чёрных клавиш | 50 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| arp01 | Арпеджио C | 65 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| arp02 | Арпеджио F | 65 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| arp03 | Арпеджио G | 65 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| arp04 | Две руки арпеджио | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| arp05 | Быстро + аккорд | 108 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| arp06 | Аккорд затем разложение | 96 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| arp07 | Длинная цепочка | 54 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| arp08 | Контрольная практика арпеджио | 108 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| ch201 | Аккорд C + мелодия | 40 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| ch202 | Аккорд F + мелодия | 40 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| ch203 | Аккорд G + мелодия | 40 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| ch204 | Сопровождение двумя руками | 40 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| ch205 | Левая опора + правая | 48 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| ch206 | Аккорды с быстрыми группами | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| ch207 | Итог аккорды+мелодия | 38 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chordx01 | C: взять и разложить | 70 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chordx02 | F: взять и разложить | 70 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chordx03 | G: взять и разложить | 70 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chordx04 | Am: взять и разложить | 70 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chordx05 | Цепочка аккордов | 105 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chordx06 | Интервалы двумя руками | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chordx07 | Аккорд + быстрая группа | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chordx08 | Контрольная практика аккорды + мелодия | 105 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| hands01 | Повтор C3: бас и ответ правой | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| hands02 | Интервалы: видно руку | 90 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| hands03 | Левая+правая фразами | 100 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| hands04 | Аккорды левой + правая | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| hands05 | Параллельная лесенка двух рук | 100 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| hands06 | Интервал + проход | 125 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| hands07 | Быстрые группы через руки | 112 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| hands08 | Контрольная практика: распределение рук | 152 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| 2h201 | По очереди длинно | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| 2h202 | Интервал + мелодия | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| 2h203 | Бас держит темп | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| 2h204 | Левый аккорд + правая | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| 2h205 | Белые две руки | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| 2h206 | Группы через руки | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| 2h207 | Интервал + быстрая группа | 88 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| 2h208 | Контрольная практика две руки длинный | 87 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| bassmel01 | Бас на C + правая | 50 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| bassmel02 | Интервал и фраза | 75 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| bassmel03 | Лесенка двумя руками | 90 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| bassmel04 | Левый аккорд + правая | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| bassmel05 | Бас держит ритм | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| bassmel06 | Интервалы + группы | 88 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| bassmel07 | Фрагмент с сопровождением | 96 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| bassmel08 | Контрольная практика бас + мелодия | 128 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| r201 | Пятипальцевая фигура C4–G4 | 76 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| r202 | Скачки C-E-G / D-F-A | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| r203 | Быстрые тройки с опорой | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| r204 | Белые C4-B4 туда-обратно | 52 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| r205 | Возврат сверху вниз | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| r206 | Хроматика правой руки | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| r207 | Аккорд + проход | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| r208 | Контрольная практика правой руки длинный | 93 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| l201 | Пятипальцевая фигура C3–G3 | 76 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| l202 | Басовые скачки | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| l203 | Быстрые тройки левой | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| l204 | Возврат и опоры | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| l205 | Хроматика левой | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| l206 | Басовый аккорд + движение | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| l207 | Нижние белые ряды | 63 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| l208 | Контрольная практика левой руки длинный | 81 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |

### 8. Большие перемещения · дополнительная ветка

Далёкие регистры и длинные комбинации после ближних позиций.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| oct201 | C через несколько регистров | 45 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct202 | C и C# | 68 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct203 | Группы по октавам | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct204 | Интервалы C-C | 50 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct205 | Смешанная ориентация | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct206 | Фраза по октавам | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct207 | Белые + чёрные ориентиры | 63 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| oct208 | Контрольная практика ориентации по октавам | 100 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1001 | C через октавы | 45 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1002 | D через октавы | 45 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1003 | E через октавы | 45 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1004 | F через октавы | 45 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1005 | G через октавы | 45 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1006 | A через октавы | 45 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1007 | B через октавы | 45 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1008 | Интервалы переносов | 64 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1009 | Ряды целиком | 108 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| jumps1010 | Контрольная практика переносов | 108 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| combo01 | Правая: проход + аккорд | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| combo02 | Левая: проход + аккорд | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| combo03 | Две руки: интервал + группа | 125 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| combo04 | Правая: чёрные связки | 88 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| combo05 | Левая: чёрные связки | 88 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| combo06 | Аккорды + быстрые группы | 128 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| combo07 | Октавы + интервалы | 100 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| combo08 | Контрольная практика сложных комбинаций | 132 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam201 | Контрольная практика правая длинный | 56 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam202 | Контрольная практика левая длинный | 56 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam203 | Контрольная практика две руки длинный | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam204 | Контрольная практика белые+чёрные | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam205 | Итоговая мелодия + аккорды | 54 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam206 | Итоговая практика курса | 117 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam301 | Контрольная практика правая: длинная карта | 95 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam302 | Контрольная практика левая: длинная карта | 95 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam303 | Контрольная практика две руки: интервалы | 95 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam304 | Контрольная практика аккорды+быстрые | 156 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam305 | Контрольная практика хроматика правая | 96 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam306 | Контрольная практика бас+мелодия | 132 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam307 | Итоговая мелодия с аккордами | 59 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam308 | Итоговая практика всей раскладки | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam401 | Контрольная практика правая v6 | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam402 | Контрольная практика левая v6 | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam403 | Контрольная практика две руки v6 | 125 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam404 | Контрольная практика хроматика v6 | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam405 | Контрольная практика аккорды v6 | 195 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam406 | Контрольная практика бас+мелодия v6 | 175 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam407 | Итоговая мелодия v6 | 132 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam408 | Итоговая практика вся раскладка | 144 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| final701 | Финал: правая рука | 174 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| final702 | Финал: левая рука | 174 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| final703 | Финал: две руки | 185 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| final704 | Финал: белые+чёрные | 144 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| final705 | Финал: аккорды+группы | 234 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| final706 | Финал: мелодия с басом | 190 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| final707 | Финал: вся белая карта | 216 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| final708 | Итоговая практика курса v7 | 244 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam1001 | Вся белая карта вверх | 144 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam1002 | Вся белая карта вниз | 144 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam1003 | Переносы+группы | 145 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam1004 | Вся хроматика Virtual Piano | 148 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam1005 | Аккорды+беглость | 220 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| exam1006 | Итоговая практика v13 | 185 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |

### Репертуар · отдельная ветка

Выбирать пьесу по её требованиям, разбирать короткими фразами; название не задаёт сложность.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| mel201 | Фраза Twinkle 1 | 7 | — | Практика | NO_EXACT_RHYTHM |
| mel202 | Фраза Twinkle 2 | 7 | — | Практика | NO_EXACT_RHYTHM |
| mel203 | Twinkle целиком упрощённо | 42 | — | Практика | NO_EXACT_RHYTHM |
| mel204 | Мотив 1 | 8 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel205 | Мотив 2 | 16 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel206 | Итоговая мелодия 1 | 24 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel207 | Левая фраза 1 | 7 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel208 | Левая фраза 2 | 7 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel209 | Левая мелодия целиком | 21 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel301 | Фраза 1 | 18 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel302 | Фраза 1 длинно | 54 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel303 | Фраза 2 | 18 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel304 | Фраза 2 целиком | 69 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel305 | Левая фраза | 14 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel306 | Левая мелодия | 57 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel307 | Итоговая правая мелодия | 72 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mel308 | Мелодия с басом | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mfrag01 | Мелодия A: фраза 1 | 13 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mfrag02 | Фраза 1 длинно | 52 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mfrag03 | Мелодия A: фраза 2 | 15 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mfrag04 | Фраза 2 длинно | 60 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mfrag05 | Мелодия A: фраза 3 | 15 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mfrag06 | Фраза 3 длинно | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mfrag07 | Мелодия A почти целиком | 28 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| mfrag08 | Контрольная практика: мелодия A целиком | 99 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| folk01 | Мелодия B: фраза 1 | 14 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| folk02 | Фраза 1 длинно | 70 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| folk03 | Мелодия B: фраза 2 | 16 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| folk04 | Фраза 2 длинно | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| folk05 | Мелодия B: склейка | 23 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| folk06 | Контрольная практика: мелодия B целиком | 92 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| folk07 | Мелодия B с басом | 20 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| folk08 | Итоговая версия с басом | 120 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| classic01 | Мотив 1: фраза | 15 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| classic02 | Мотив 1 длинно | 75 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| classic03 | Арпеджированный мотив | 18 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| classic04 | Арпеджированный мотив длинно | 90 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| classic05 | Мотив верхней октавы | 20 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| classic06 | Мотив верхней октавы длинно | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| classic07 | Склейка мотивов | 27 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| classic08 | Контрольная практика: классический учебный мотив | 108 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| melody1001 | Фраза A длинно | 42 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| melody1002 | Фраза B длинно | 36 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| melody1003 | Фраза C длинно | 50 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| melody1004 | A+B | 65 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| melody1005 | B+C | 80 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| melody1006 | Полная правая | 115 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| melody1007 | С басом фраза | 100 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| melody1008 | Итоговая мелодия с басом | 140 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| fav-desperado-part-01 | Фрагмент 1 | 75 | — | Практика | NO_EXACT_RHYTHM |
| fav-desperado-part-02 | Фрагмент 2 | 89 | — | Практика | NO_EXACT_RHYTHM |
| fav-desperado-join-02 | Склейка фрагментов 1-2 | 164 | — | Практика | NO_EXACT_RHYTHM |
| fav-desperado-part-03 | Фрагмент 3 | 87 | — | Практика | NO_EXACT_RHYTHM |
| fav-desperado-part-04 | Фрагмент 4 | 70 | — | Практика | NO_EXACT_RHYTHM |
| fav-desperado-join-04 | Склейка фрагментов 3-4 | 157 | — | Практика | NO_EXACT_RHYTHM |
| fav-desperado-part-05 | Фрагмент 5 | 58 | — | Практика | NO_EXACT_RHYTHM |
| fav-desperado-exam | Итоговая мелодия / экзамен | 379 | — | Практика | NO_EXACT_RHYTHM |
| fav-photograph-part-01 | Фрагмент 1 | 78 | — | Практика | NO_EXACT_RHYTHM |
| fav-photograph-part-02 | Фрагмент 2 | 76 | — | Практика | NO_EXACT_RHYTHM |
| fav-photograph-join-02 | Склейка фрагментов 1-2 | 154 | — | Практика | NO_EXACT_RHYTHM |
| fav-photograph-part-03 | Фрагмент 3 | 74 | — | Практика | NO_EXACT_RHYTHM |
| fav-photograph-part-04 | Фрагмент 4 | 69 | — | Практика | NO_EXACT_RHYTHM |
| fav-photograph-join-04 | Склейка фрагментов 3-4 | 143 | — | Практика | NO_EXACT_RHYTHM |
| fav-photograph-part-05 | Фрагмент 5 | 42 | — | Практика | NO_EXACT_RHYTHM |
| fav-photograph-exam | Итоговая мелодия / экзамен | 339 | — | Практика | NO_EXACT_RHYTHM |
| fav-let-her-go-part-01 | Фрагмент 1 | 60 | — | Практика | NO_EXACT_RHYTHM |
| fav-let-her-go-part-02 | Фрагмент 2 | 58 | — | Практика | NO_EXACT_RHYTHM |
| fav-let-her-go-join-02 | Склейка фрагментов 1-2 | 118 | — | Практика | NO_EXACT_RHYTHM |
| fav-let-her-go-part-03 | Фрагмент 3 | 62 | — | Практика | NO_EXACT_RHYTHM |
| fav-let-her-go-part-04 | Фрагмент 4 | 39 | — | Практика | NO_EXACT_RHYTHM |
| fav-let-her-go-join-04 | Склейка фрагментов 3-4 | 101 | — | Практика | NO_EXACT_RHYTHM |
| fav-let-her-go-exam | Итоговая мелодия / экзамен | 219 | — | Практика | NO_EXACT_RHYTHM |
| fav-kiss-rain-part-01 | Фрагмент 1 | 49 | — | Практика | NO_EXACT_RHYTHM |
| fav-kiss-rain-part-02 | Фрагмент 2 | 50 | — | Практика | NO_EXACT_RHYTHM |
| fav-kiss-rain-join-02 | Склейка фрагментов 1-2 | 99 | — | Практика | NO_EXACT_RHYTHM |
| fav-kiss-rain-part-03 | Фрагмент 3 | 49 | — | Практика | NO_EXACT_RHYTHM |
| fav-kiss-rain-part-04 | Фрагмент 4 | 35 | — | Практика | NO_EXACT_RHYTHM |
| fav-kiss-rain-join-04 | Склейка фрагментов 3-4 | 84 | — | Практика | NO_EXACT_RHYTHM |
| fav-kiss-rain-exam | Итоговая мелодия / экзамен | 183 | — | Практика | NO_EXACT_RHYTHM |
| fav-pirates-part-01 | Фрагмент 1 | 42 | — | Практика | NO_EXACT_RHYTHM |
| fav-pirates-part-02 | Фрагмент 2 | 42 | — | Практика | NO_EXACT_RHYTHM |
| fav-pirates-join-02 | Склейка фрагментов 1-2 | 84 | — | Практика | NO_EXACT_RHYTHM |
| fav-pirates-part-03 | Фрагмент 3 | 42 | — | Практика | NO_EXACT_RHYTHM |
| fav-pirates-part-04 | Фрагмент 4 | 6 | — | Практика | NO_EXACT_RHYTHM |
| fav-pirates-join-04 | Склейка фрагментов 3-4 | 48 | — | Практика | NO_EXACT_RHYTHM |
| fav-pirates-exam | Итоговая мелодия / экзамен | 132 | — | Практика | NO_EXACT_RHYTHM |
| fav-warriors-part-01 | Фрагмент 1 | 42 | — | Практика | NO_EXACT_RHYTHM |
| fav-warriors-part-02 | Фрагмент 2 | 58 | — | Практика | NO_EXACT_RHYTHM |
| fav-warriors-join-02 | Склейка фрагментов 1-2 | 100 | — | Практика | NO_EXACT_RHYTHM |
| fav-warriors-part-03 | Фрагмент 3 | 33 | — | Практика | NO_EXACT_RHYTHM |
| fav-warriors-exam | Итоговая мелодия / экзамен | 133 | — | Практика | NO_EXACT_RHYTHM |
| fav-crazy-part-01 | Фрагмент 1 | 42 | — | Практика | NO_EXACT_RHYTHM |
| fav-crazy-part-02 | Фрагмент 2 | 60 | — | Практика | NO_EXACT_RHYTHM |
| fav-crazy-join-02 | Склейка фрагментов 1-2 | 102 | — | Практика | NO_EXACT_RHYTHM |
| fav-crazy-exam | Итоговая мелодия / экзамен | 102 | — | Практика | NO_EXACT_RHYTHM |
| fav-turkish-part-01 | Фрагмент 1 | 184 | — | Практика | NO_EXACT_RHYTHM |
| fav-turkish-part-02 | Фрагмент 2 | 33 | — | Практика | NO_EXACT_RHYTHM |
| fav-turkish-join-02 | Склейка фрагментов 1-2 | 217 | — | Практика | NO_EXACT_RHYTHM |
| fav-turkish-exam | Итоговая мелодия / экзамен | 217 | — | Практика | NO_EXACT_RHYTHM |
| fav-naruto-part-01 | Фрагмент 1 | 58 | — | Практика | NO_EXACT_RHYTHM |
| fav-naruto-part-02 | Фрагмент 2 | 83 | — | Практика | NO_EXACT_RHYTHM |
| fav-naruto-join-02 | Склейка фрагментов 1-2 | 141 | — | Практика | NO_EXACT_RHYTHM |
| fav-naruto-part-03 | Фрагмент 3 | 15 | — | Практика | NO_EXACT_RHYTHM |
| fav-naruto-exam | Итоговая мелодия / экзамен | 156 | — | Практика | NO_EXACT_RHYTHM |
| fav-all-of-me-part-01 | Фрагмент 1 | 110 | — | Практика | NO_EXACT_RHYTHM |
| fav-all-of-me-part-02 | Фрагмент 2 | 91 | — | Практика | NO_EXACT_RHYTHM |
| fav-all-of-me-join-02 | Склейка фрагментов 1-2 | 201 | — | Практика | NO_EXACT_RHYTHM |
| fav-all-of-me-part-03 | Фрагмент 3 | 4 | — | Практика | NO_EXACT_RHYTHM |
| fav-all-of-me-exam | Итоговая мелодия / экзамен | 205 | — | Практика | NO_EXACT_RHYTHM |
| fav-moonlight-part-01 | Фрагмент 1 | 47 | — | Практика | NO_EXACT_RHYTHM |
| fav-moonlight-part-02 | Фрагмент 2 | 48 | — | Практика | NO_EXACT_RHYTHM |
| fav-moonlight-join-02 | Склейка фрагментов 1-2 | 95 | — | Практика | NO_EXACT_RHYTHM |
| fav-moonlight-part-03 | Фрагмент 3 | 20 | — | Практика | NO_EXACT_RHYTHM |
| fav-moonlight-exam | Итоговая мелодия / экзамен | 115 | — | Практика | NO_EXACT_RHYTHM |
| fav-time-part-01 | Фрагмент 1 | 52 | — | Практика | NO_EXACT_RHYTHM |
| fav-time-part-02 | Фрагмент 2 | 53 | — | Практика | NO_EXACT_RHYTHM |
| fav-time-join-02 | Склейка фрагментов 1-2 | 105 | — | Практика | NO_EXACT_RHYTHM |
| fav-time-part-03 | Фрагмент 3 | 26 | — | Практика | NO_EXACT_RHYTHM |
| fav-time-exam | Итоговая мелодия / экзамен | 131 | — | Практика | NO_EXACT_RHYTHM |
| fav-nothing-part-01 | Фрагмент 1 | 48 | — | Практика | NO_EXACT_RHYTHM |
| fav-nothing-part-02 | Фрагмент 2 | 52 | — | Практика | NO_EXACT_RHYTHM |
| fav-nothing-join-02 | Склейка фрагментов 1-2 | 100 | — | Практика | NO_EXACT_RHYTHM |
| fav-nothing-part-03 | Фрагмент 3 | 27 | — | Практика | NO_EXACT_RHYTHM |
| fav-nothing-exam | Итоговая мелодия / экзамен | 127 | — | Практика | NO_EXACT_RHYTHM |
| fav-amelie-part-01 | Фрагмент 1 | 62 | — | Практика | NO_EXACT_RHYTHM |
| fav-amelie-part-02 | Фрагмент 2 | 57 | — | Практика | NO_EXACT_RHYTHM |
| fav-amelie-join-02 | Склейка фрагментов 1-2 | 119 | — | Практика | NO_EXACT_RHYTHM |
| fav-amelie-part-03 | Фрагмент 3 | 45 | — | Практика | NO_EXACT_RHYTHM |
| fav-amelie-exam | Итоговая мелодия / экзамен | 164 | — | Практика | NO_EXACT_RHYTHM |
| fav-river-part-01 | Фрагмент 1 | 64 | — | Практика | NO_EXACT_RHYTHM |
| fav-river-part-02 | Фрагмент 2 | 54 | — | Практика | NO_EXACT_RHYTHM |
| fav-river-join-02 | Склейка фрагментов 1-2 | 118 | — | Практика | NO_EXACT_RHYTHM |
| fav-river-part-03 | Фрагмент 3 | 10 | — | Практика | NO_EXACT_RHYTHM |
| fav-river-exam | Итоговая мелодия / экзамен | 128 | — | Практика | NO_EXACT_RHYTHM |
| fav-requiem-part-01 | Фрагмент 1 | 71 | — | Практика | NO_EXACT_RHYTHM |
| fav-requiem-part-02 | Фрагмент 2 | 51 | — | Практика | NO_EXACT_RHYTHM |
| fav-requiem-join-02 | Склейка фрагментов 1-2 | 122 | — | Практика | NO_EXACT_RHYTHM |
| fav-requiem-exam | Итоговая мелодия / экзамен | 122 | — | Практика | NO_EXACT_RHYTHM |
| fav-fallen-part-01 | Фрагмент 1 | 228 | — | Практика | NO_EXACT_RHYTHM |
| fav-fallen-exam | Итоговая мелодия / экзамен | 228 | — | Практика | NO_EXACT_RHYTHM |
| fav-skyrim-part-01 | Фрагмент 1 | 47 | — | Практика | NO_EXACT_RHYTHM |
| fav-skyrim-part-02 | Фрагмент 2 | 56 | — | Практика | NO_EXACT_RHYTHM |
| fav-skyrim-join-02 | Склейка фрагментов 1-2 | 103 | — | Практика | NO_EXACT_RHYTHM |
| fav-skyrim-part-03 | Фрагмент 3 | 5 | — | Практика | NO_EXACT_RHYTHM |
| fav-skyrim-exam | Итоговая мелодия / экзамен | 108 | — | Практика | NO_EXACT_RHYTHM |
| fav-harry-part-01 | Фрагмент 1 | 81 | — | Практика | NO_EXACT_RHYTHM |
| fav-harry-part-02 | Фрагмент 2 | 54 | — | Практика | NO_EXACT_RHYTHM |
| fav-harry-join-02 | Склейка фрагментов 1-2 | 135 | — | Практика | NO_EXACT_RHYTHM |
| fav-harry-exam | Итоговая мелодия / экзамен | 135 | — | Практика | NO_EXACT_RHYTHM |
| fav-imagine-part-01 | Фрагмент 1 | 72 | — | Практика | NO_EXACT_RHYTHM |
| fav-imagine-part-02 | Фрагмент 2 | 58 | — | Практика | NO_EXACT_RHYTHM |
| fav-imagine-join-02 | Склейка фрагментов 1-2 | 130 | — | Практика | NO_EXACT_RHYTHM |
| fav-imagine-exam | Итоговая мелодия / экзамен | 130 | — | Практика | NO_EXACT_RHYTHM |
| fav-chopin-safe-part-01 | Фрагмент 1 | 103 | — | Практика | NO_EXACT_RHYTHM |
| fav-chopin-safe-part-02 | Фрагмент 2 | 4 | — | Практика | NO_EXACT_RHYTHM |
| fav-chopin-safe-join-02 | Склейка фрагментов 1-2 | 107 | — | Практика | NO_EXACT_RHYTHM |
| fav-chopin-safe-exam | Итоговая мелодия / экзамен | 107 | — | Практика | NO_EXACT_RHYTHM |
| fav-severance-v3-beginner-part-01 | Beginner — часть 1 | 92 | — | Практика | NO_EXACT_RHYTHM |
| fav-severance-v3-beginner-part-02 | Beginner — часть 2 | 86 | — | Практика | NO_EXACT_RHYTHM |
| fav-severance-v3-beginner-exam | Beginner — полная версия / экзамен | 178 | — | Практика | NO_EXACT_RHYTHM |
| fav-severance-v3-intermediate-part-01 | Intermediate — часть 1 | 144 | — | Практика | NO_EXACT_RHYTHM |
| fav-severance-v3-intermediate-part-02 | Intermediate — часть 2 | 114 | — | Практика | NO_EXACT_RHYTHM |
| fav-severance-v3-intermediate-exam | Intermediate — полная версия / экзамен | 258 | — | Практика | NO_EXACT_RHYTHM |
| fav-severance-v3-advanced-part-01 | Advanced — часть 1 | 144 | — | Практика | NO_EXACT_RHYTHM |
| fav-severance-v3-advanced-part-02 | Advanced — часть 2 | 114 | — | Практика | NO_EXACT_RHYTHM |
| fav-severance-v3-advanced-exam | Advanced — полная версия / экзамен | 258 | — | Практика | NO_EXACT_RHYTHM |
| fav-detroit-easy-01 | Easy — часть 1 | 327 | — | Практика | NO_EXACT_RHYTHM |
| fav-detroit-easy-02 | Easy — часть 2 | 256 | — | Практика | NO_EXACT_RHYTHM |
| fav-detroit-easy-exam | Easy — полная версия / экзамен | 583 | — | Практика | NO_EXACT_RHYTHM |
| fav-detroit-normal-01 | Normal — часть 1 | 479 | — | Практика | NO_EXACT_RHYTHM |
| fav-detroit-normal-02 | Normal — часть 2 | 298 | — | Практика | NO_EXACT_RHYTHM |
| fav-detroit-normal-exam | Normal — полная версия / экзамен | 777 | — | Практика | NO_EXACT_RHYTHM |
| fav-hachiko-v3-part-01 | Фрагмент 1 | 82 | — | Практика | NO_EXACT_RHYTHM |
| fav-hachiko-v3-part-02 | Фрагмент 2 | 82 | — | Практика | NO_EXACT_RHYTHM |
| fav-hachiko-v3-part-03 | Фрагмент 3 | 82 | — | Практика | NO_EXACT_RHYTHM |
| fav-hachiko-v3-part-04 | Фрагмент 4 | 82 | — | Практика | NO_EXACT_RHYTHM |
| fav-hachiko-v3-part-05 | Фрагмент 5 | 82 | — | Практика | NO_EXACT_RHYTHM |
| fav-hachiko-v3-part-06 | Фрагмент 6 | 65 | — | Практика | NO_EXACT_RHYTHM |
| fav-hachiko-v3-exam | Полная композиция / экзамен | 475 | — | Практика | NO_EXACT_RHYTHM |
| fav-new-soul-v5-part-01 | Вступление и гармония | 30 | — | Практика | NO_EXACT_RHYTHM |
| fav-new-soul-v5-part-02 | Основная тема — часть 1 | 71 | — | Практика | NO_EXACT_RHYTHM |
| fav-new-soul-v5-part-03 | Основная тема — часть 2 | 81 | — | Практика | NO_EXACT_RHYTHM; UNSUPPORTED_FINGERING |
| fav-new-soul-v5-part-04 | Повтор с альтерациями | 78 | — | Практика | NO_EXACT_RHYTHM; UNSUPPORTED_FINGERING |
| fav-new-soul-v5-part-05 | Финал и кода | 42 | — | Практика | NO_EXACT_RHYTHM; UNSUPPORTED_FINGERING |
| fav-new-soul-v5-join-01 | Склейка: вступление + часть 1 | 101 | — | Практика | NO_EXACT_RHYTHM |
| fav-new-soul-v5-join-02 | Склейка: части 2–4 | 159 | — | Практика | NO_EXACT_RHYTHM; UNSUPPORTED_FINGERING |
| fav-new-soul-v5-exam | Полная версия / экзамен | 302 | — | Практика | NO_EXACT_RHYTHM; UNSUPPORTED_FINGERING |
| chopin-midi-prep-right | Подготовка 1 · правая рука и быстрый рисунок | 67 | 140 | Практика | UNSUPPORTED_FINGERING |
| chopin-midi-prep-left | Подготовка 2 · левая рука и пульс вальса | 12 | 140 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chopin-midi-prep-together | Подготовка 3 · первые такты двумя руками | 79 | 140 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| chopin-midi-part-a | Фрагмент A · такты 1–12 | 125 | 140 | Практика | OVERLAPPING_VOICES_NEED_REVIEW; UNSUPPORTED_FINGERING |
| chopin-midi-part-b | Фрагмент B · такты 13–24 | 148 | 140 | Практика | OVERLAPPING_VOICES_NEED_REVIEW; UNSUPPORTED_FINGERING |
| chopin-midi-part-c | Фрагмент C · такты 25–36 | 120 | 140 | Практика | OVERLAPPING_VOICES_NEED_REVIEW; UNSUPPORTED_FINGERING |
| chopin-midi-final | Итоговая мелодия / экзамен | 393 | 140 | Практика | OVERLAPPING_VOICES_NEED_REVIEW; UNSUPPORTED_FINGERING |

## Электрогитара


### 1. Настройка, открытые струны и звукоизвлечение

Настроить инструмент; чисто извлечь и остановить один звук. Выбрать медиатор или пальцы.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| t01-l07 | Контроль строя перед занятием | 12 | 40 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| detail-g-release-01 | Открытая первая: звук и тишина | 4 | 60 | Практика | сначала t01-l07 |
| detail-g-release-02 | Открытая шестая: остановить бас | 4 | 60 | Практика | сначала detail-g-release-01 |
| detail-g-release-03 | Два регистра по очереди | 6 | 60 | Практика | сначала detail-g-release-02 |
| detail-g-release-04 | Короткий и длинный открытый звук | 4 | 60 | Практика | сначала detail-g-release-03 |
| t01-l01 | Шесть открытых струн сверху вниз | 6 | 36 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t01-l02 | Шесть открытых струн снизу вверх | 6 | 38 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t01-l03 | Нечётные струны: 6, 4, 2 | 6 | 40 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t01-l04 | Чётные струны: 5, 3, 1 | 6 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t01-l05 | От центра к краям | 6 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t01-l06 | Случайные опорные струны | 8 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t01-l08 | Экзамен: карта открытых струн | 16 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| detail-g-pima-01 | p: большой на басовой струне | 4 | 60 | Практика | сначала t01-l08 |
| detail-g-pima-02 | i: указательный на первой струне | 4 | 60 | Практика | сначала detail-g-pima-01 |
| detail-g-pima-03 | i–m на одной струне | 8 | 60 | Практика | сначала detail-g-pima-02 |
| detail-g-pima-04 | p–i–m–a на открытых струнах | 8 | 60 | Практика | сначала detail-g-pima-03 |
| detail-g-pick-01 | Только штрих вниз | 4 | 60 | Практика | сначала t01-l08 |
| detail-g-pick-02 | Вниз и вверх на одной струне | 8 | 60 | Практика | сначала detail-g-pick-01 |
| detail-g-pick-03 | Восьмые без ускорения | 8 | 48 | Практика | сначала detail-g-pick-02 |
| detail-g-pick-04 | Чередование на соседних струнах | 8 | 60 | Практика | сначала detail-g-pick-03 |
| topic-string-open-control-l01 | 1. Шестая и пятая струны большим пальцем | 16 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-open-control-l02 | 2. Четвёртая и третья струны | 16 | 64 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-open-control-l03 | 3. Вторая и первая струны | 16 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-open-control-l04 | 4. Все струны по порядку вниз | 30 | 66 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-open-control-l05 | 5. Все струны вверх | 30 | 66 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-open-control-l06 | 6. Экзамен: вниз и вверх | 48 | 72 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-pima-l01 | 1. p на басовых струнах | 32 | 58 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-pima-l02 | 2. i–m на третьей и второй | 20 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-pima-l03 | 3. m–a на второй и первой | 20 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-pima-l04 | 4. p–i–m–a | 32 | 64 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-pima-l05 | 5. p–a–m–i | 32 | 64 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-pima-l06 | 6. Экзамен p–i–m–a–m–i | 42 | 72 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| t02-l01 | Удары вниз на 6-й струне | 8 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t02-l02 | Удары вверх на 1-й струне | 8 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t02-l03 | Переменный штрих на 5-й струне | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t02-l04 | Пары струн 6–5 и 4–3 | 16 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t02-l05 | Переход через одну струну | 12 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t02-l06 | Акцент на первой ноте группы | 16 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t02-l07 | Струнная лестница | 11 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t02-l08 | Экзамен: точность медиатора | 20 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |

### 2. Первые лады, смена струн и пульс

Ближняя позиция, простой пульс и пауза; без скачков по всему грифу.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-g-frets-01 | Вторая струна: открытая → первый лад | 4 | 60 | Практика | сначала topic-string-open-control-l06 |
| detail-g-frets-02 | Вторая струна: первый → третий лад | 4 | 60 | Практика | сначала detail-g-frets-01 |
| detail-g-frets-03 | Первая струна: первый → третий лад | 4 | 60 | Практика | сначала detail-g-frets-02 |
| detail-g-frets-04 | Возврат к открытой струне | 5 | 60 | Практика | сначала detail-g-frets-03 |
| t03-l01 | 6-я струна: лады 1–4 | 8 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t03-l02 | 5-я струна: лады 1–4 | 8 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t03-l03 | 4-я и 3-я струны | 16 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t03-l04 | 2-я и 1-я струны | 16 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t03-l05 | Диагональ 6→1 | 10 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t03-l06 | Пальцы 1 и 4 | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t03-l07 | Смешанные пальцы в первой позиции | 12 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t03-l08 | Экзамен: первая позиция | 24 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| detail-g-mute-01 | Остановить прижатую ноту | 4 | 60 | Практика | сначала t03-l08 |
| detail-g-mute-02 | Ладонь у подставки: palm mute | 4 | 60 | Практика | сначала detail-g-mute-01 |
| detail-g-mute-03 | Пауза после двух нот | 6 | 60 | Практика | сначала detail-g-mute-02 |
| detail-g-mute-04 | Смена струны без хвоста | 6 | 60 | Практика | сначала detail-g-mute-03 |
| topic-string-fretted-l01 | 1. Открытая и первый лад | 20 | 56 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-fretted-l02 | 2. Лады 1–2 на второй струне | 20 | 58 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-fretted-l03 | 3. Лады 1–2–3–4 | 32 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-fretted-l04 | 4. Хроматика по двум струнам | 40 | 62 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-fretted-l05 | 5. Открытая струна внутри фразы | 42 | 64 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-fretted-l06 | 6. Экзамен координации | 48 | 68 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-crossing-l01 | 1. Соседние 6–5 | 20 | 68 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-crossing-l02 | 2. Соседние 3–2 | 20 | 72 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-crossing-l03 | 3. Перескок 6–3 | 20 | 64 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-crossing-l04 | 4. Перескок 5–1 | 20 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-crossing-l05 | 5. Ломаный маршрут | 42 | 66 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-crossing-l06 | 6. Экзамен на перескоки | 48 | 76 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| t08-l01 | Одна нота среди открытых струн | 8 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t08-l02 | Изоляция 4-й струны | 8 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t08-l03 | Переход 5↔3 через струну | 8 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t08-l04 | Тонкие струны без звона | 8 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t08-l05 | Остановка после перехода | 10 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t08-l06 | Широкие скачки без шума | 8 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t08-l07 | Чистый рифф с паузами | 12 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t08-l08 | Экзамен: чистота и глушение | 16 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| topic-string-muted-l01 | 1. Щипок и остановка 6-й | 16 | 52 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-muted-l02 | 2. Щипок и остановка 1-й | 16 | 52 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-muted-l03 | 3. Бас с глушением | 20 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-muted-l04 | 4. Верхние струны с глушением | 20 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-muted-l05 | 5. Бас и верх | 42 | 62 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-muted-l06 | 6. Экзамен на чистоту | 48 | 68 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| t05-l01 | Ровные четверти | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t05-l02 | Ровные восьмые | 16 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t05-l03 | Четверть и две восьмые | 12 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t05-l04 | Пауза после ноты | 6 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t05-l05 | Синкопированный акцент | 12 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| detail-g-rhythm-01 | Четверти и половинные на одной ноте | 6 | 60 | Практика | сначала t05-l05 |
| detail-g-rhythm-02 | Две восьмые и четверть | 6 | 48 | Практика | сначала detail-g-rhythm-01 |
| detail-g-rhythm-03 | Три доли: 1–2–3 | 6 | 60 | Практика | сначала detail-g-rhythm-02 |
| detail-g-rhythm-04 | Четверть с точкой и восьмая | 4 | 48 | Практика | сначала detail-g-rhythm-03 |

### 3. Короткие мелодии и риффы

Знакомые одноголосные фразы, равномерный штрих и контроль лишних струн.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| m24-l01 | Фраза A: Ми–Ре–До–Ре | 7 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m24-l02 | Фраза A с контролем повторов | 14 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m24-l03 | Фраза B: Ре и подъём к Соль | 6 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m24-l04 | Итоговая мелодия: Mary Had a Little Lamb | 64 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m21-l01 | Карта нот До–Соль–Ля–Фа–Ми–Ре | 6 | 40 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m21-l02 | Фраза A: До–До–Соль–Соль | 14 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m21-l03 | Фраза B: Фа–Фа–Ми–Ми | 14 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m21-l04 | Итоговая мелодия: первая строка | 64 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m05-l01 | Карта нот: 1, 3, 5, 6 и 8 лады | 8 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m05-l02 | Фраза A: восходящее начало | 8 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m05-l03 | Фраза B: возвращение к тонике | 7 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m05-l04 | Итоговая мелодия: первая тема | 64 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m22-l01 | Фраза A: три До и подъём | 6 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m22-l02 | Фраза A с повтором | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m22-l03 | Фраза B: ответ вокруг Ми | 7 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m22-l04 | Итоговая мелодия: Au Clair de la Lune | 64 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m23-l01 | Фраза A: До–Ре–Ми–До | 8 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m23-l02 | Фраза B: Ми–Фа–Соль | 6 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m23-l03 | Фраза C: быстрый ответ | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m23-l04 | Итоговая мелодия: Frère Jacques | 64 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m01-l01 | Карта нот: 0, 3 и 5 лады | 8 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m01-l02 | Фраза A: 0–3–5 | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m01-l03 | Фраза B: 0–3–6–5 | 12 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m01-l04 | Итоговый стилевой этюд темы (не полная транскрипция) | 12 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m02-l01 | Карта нот: 2, 3, 5, 7 и 10 лады | 8 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m02-l02 | Фраза A: 7–7–10–7 | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m02-l03 | Фраза B: 5–3–2 | 12 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m02-l04 | Итоговый стилевой этюд темы (не полная транскрипция) | 14 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m03-l01 | Карта нот двух струн | 8 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m03-l02 | Фраза A: открытая и первый лад | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m03-l03 | Фраза B: возвраты между струнами | 8 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m03-l04 | Итоговый стилевой этюд темы (не полная транскрипция) | 24 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m04-l01 | Карта нот: 2, 5, 7, 9 и 10 лады | 8 | 38 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m04-l02 | Фраза A: 2–5–7 | 8 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m04-l03 | Фраза B: 10–9–10–9 | 10 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m04-l04 | Итоговый стилевой этюд темы (не полная транскрипция) | 12 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m10-l01 | Карта нот: первая позиция | 8 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m10-l02 | Фраза A: плавный подъём | 10 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m10-l03 | Фраза B: возвращение | 10 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m10-l04 | Итоговая мелодия: основной оборот | 64 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m11-l01 | Карта нот C–E–F–G | 7 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m11-l02 | Фраза A: C–E–F–G | 12 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m11-l03 | Фраза B: возврат к C | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m11-l04 | Итоговая мелодия: маршевый оборот | 64 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m12-l01 | Карта нот G–C–E–D–C | 6 | 40 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m12-l02 | Фраза A: вступление | 9 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m12-l03 | Фраза B: мягкое возвращение | 9 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m12-l04 | Итоговая мелодия: первая строка | 64 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m13-l01 | Карта нот D–A–E–F–E | 7 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m13-l02 | Фраза A: восходящее начало | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m13-l03 | Фраза B: модальный ответ | 9 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m13-l04 | Итоговая мелодия: основной оборот | 64 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m14-l01 | Карта нот A–G#–A–B–C | 7 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m14-l02 | Фраза A: повторная A | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m14-l03 | Фраза B: подъём к C | 10 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m14-l04 | Итоговая мелодия: основной оборот | 64 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m15-l01 | Карта нот E–B–C–D–E | 8 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m15-l02 | Фраза A: восходящая линия | 15 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m15-l03 | Фраза B: нисходящий ответ | 15 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m15-l04 | Итоговая мелодия: основной мотив | 64 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m16-l01 | Карта нот E–G–C–D | 7 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m16-l02 | Фраза A: три повторные E | 9 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m16-l03 | Фраза B: E–G–C–D–E | 10 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m16-l04 | Итоговая мелодия: основной оборот | 64 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |

### 4. Аккорды и сопровождение

Power-аккорды, открытые формы, перебор и переход одиночная нота ↔ аккорд.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| detail-g-chords-01 | E5: проверить звуки по одному | 6 | 60 | Практика | сначала detail-g-rhythm-04 |
| detail-g-chords-02 | E5: два звука одновременно | 8 | 60 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; сначала detail-g-chords-01 |
| detail-g-chords-03 | G5: подвижная форма 1–3 | 4 | 60 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; сначала detail-g-chords-02 |
| detail-g-chords-04 | G5 → A5 с подготовительной паузой | 6 | 60 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; сначала detail-g-chords-03 |
| t07-l01 | Корни на 6-й струне: 1–3–5 | 5 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t07-l02 | Корни на 5-й струне: 2–3–5 | 7 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t07-l03 | Переход E5→G5→A5 | 8 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t07-l04 | Переход A5→C5→D5 | 8 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t07-l05 | Смена корневой струны | 8 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t07-l06 | Power chord с паузами | 6 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t07-l07 | Рифф из корней power chord | 12 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t07-l08 | Экзамен: перемещения power chord | 9 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t15-l01 | Арпеджио Em | 11 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t15-l02 | Арпеджио Am | 9 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t15-l03 | Арпеджио C | 9 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t15-l04 | Арпеджио G | 11 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t15-l05 | Арпеджио D | 7 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t15-l06 | Смена Em→C | 16 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t15-l07 | Круг Em→C→G→D | 32 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t15-l08 | Экзамен: открытые формы | 20 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t38-l01 | E5 с добавленной октавой | 5 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t38-l02 | G5 с добавленной октавой | 5 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t38-l03 | A5 с добавленной октавой | 5 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t38-l04 | Power chord от пятой струны: C5 | 5 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t38-l05 | Power chord от пятой струны: D5 | 5 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t38-l06 | Маршрут E5–G5–A5 | 9 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t38-l07 | Смена шестой и пятой корневой струны | 9 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t38-l08 | Экзамен: power chord с октавой | 15 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t06-l01 | Мягкий palm mute на 6-й струне | 12 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t06-l02 | Открыто — приглушённо | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t06-l03 | Palm mute с ладами 2–3 | 12 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t06-l04 | Перенос на 5-ю струну | 12 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t06-l05 | Короткая остановка левой рукой | 16 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t06-l06 | Открытый акцент внутри palm mute | 12 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t06-l07 | Рифф с двумя струнами | 12 | 70 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t06-l08 | Экзамен: контроль приглушения | 11 | 74 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |

### 5. Позиции, гаммы и выразительность

Ближние переносы, интервалы, гаммы; отдельно слайд, hammer/pull, затем bend и vibrato.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| t04-l01 | Опорные лады на 6-й струне | 8 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t04-l02 | Опорные лады на 5-й струне | 9 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t04-l03 | Пары 6-й и 5-й струн | 10 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t04-l04 | Ориентиры на средних струнах | 10 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t04-l05 | Ориентиры на тонких струнах | 10 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t04-l06 | Прыжки 3↔12 | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t04-l07 | Смешанная карта ориентиров | 12 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t04-l08 | Экзамен: ориентиры грифа | 20 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t13-l01 | Ориентир 5-го лада на 6-й струне | 8 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t13-l02 | Четыре лада в позиции 5 | 8 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t13-l03 | Позиция 5 на двух струнах | 9 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t13-l04 | Сдвиг 3→5 | 8 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t13-l05 | Сдвиг 5→7 | 10 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t13-l06 | Диагональ 5–8 | 10 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t13-l07 | Беззвучный возврат к 5-му ладу | 9 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t13-l08 | Экзамен: середина грифа | 20 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| detail-g-legato-01 | Слайд вверх одним пальцем | 2 | 60 | Практика | сначала t13-l08 |
| detail-g-legato-02 | Слайд вниз одним пальцем | 2 | 60 | Практика | сначала detail-g-legato-01 |
| detail-g-legato-03 | Hammer-on: подготовить 1 → 3 | 2 | 60 | Практика | сначала detail-g-legato-02 |
| detail-g-legato-04 | Pull-off: нижний палец стоит заранее | 2 | 60 | Практика | сначала detail-g-legato-03 |
| t09-l01 | Слайд 3→5 на 6-й струне | 8 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t09-l02 | Слайд 7→5 на 5-й струне | 8 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t09-l03 | Hammer-on 2→4 | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t09-l04 | Pull-off 5→3 | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t09-l05 | Связка hammer-on и pull-off | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t09-l06 | Слайды между струнами | 8 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t09-l07 | Легатный мини-рифф | 16 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t09-l08 | Экзамен: техники легато | 11 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t23-l01 | До, Ре, Ми на 5-й и 4-й струнах | 6 | 40 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t23-l02 | Фа, Соль, Ля на 4-й и 3-й струнах | 6 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t23-l03 | Си и верхнее До | 6 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t23-l04 | Натуральная гамма До вверх | 8 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t23-l05 | Натуральная гамма До вниз | 8 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t23-l06 | Одинаковая нота в разных местах | 8 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t23-l07 | Случайный диктант натуральных нот | 16 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t23-l08 | Экзамен: натуральные ноты | 20 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t24-l01 | До и До-диез | 10 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t24-l02 | Ре и Ре-диез | 12 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t24-l03 | Фа и Фа-диез | 8 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t24-l04 | Соль-диез и Ля | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t24-l05 | Одна клавиша — два названия | 6 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t24-l06 | Хроматическая лестница 5–8 | 16 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t24-l07 | Хроматические подходы к цели | 18 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t24-l08 | Экзамен: полутоны и названия | 20 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t27-l01 | Малая и большая секунда | 12 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t27-l02 | Малая терция | 12 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t27-l03 | Большая терция | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t27-l04 | Чистая кварта | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t27-l05 | Чистая квинта | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t27-l06 | Октава | 16 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t27-l07 | Интервальный маршрут | 14 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t27-l08 | Экзамен: интервальная карта | 20 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t25-l01 | До мажор: первая половина | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t25-l02 | До мажор: вторая половина | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t25-l03 | До мажор целиком | 15 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t25-l04 | Тоника, терция, квинта До мажора | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t25-l05 | Соль мажор: нижняя октава | 8 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t25-l06 | Соль мажор вверх и вниз | 15 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t25-l07 | Трёхнотные группы | 12 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t25-l08 | Экзамен: две мажорные гаммы | 24 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t26-l01 | Ля минор: четыре первые ступени | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t26-l02 | Ля минор: верхняя половина | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t26-l03 | Ля минор целиком | 15 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t26-l04 | Трезвучие Ля минор | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t26-l05 | Ми минор в открытой позиции | 8 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t26-l06 | Ми минор: нисходящий маршрут | 16 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t26-l07 | Минорная фраза вопрос–ответ | 18 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t26-l08 | Экзамен: Ля и Ми минор | 24 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t21-l01 | 6-я струна: 5 и 8 лады | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t21-l02 | 5-я и 4-я струны: 5 и 7 | 8 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t21-l03 | 3-я и 2-я струны | 8 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t21-l04 | Полный подъём по боксу | 12 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t21-l05 | Полный спуск по боксу | 12 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t21-l06 | Группы по три ноты | 18 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t21-l07 | Пентатонический маршрут без лестницы | 16 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t21-l08 | Экзамен: бокс 1 | 24 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t16-l01 | Октава E: 6-я открытая и 4-я 2 лад | 12 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t16-l02 | Октава G: 6-я 3 лад и 4-я 5 лад | 8 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t16-l03 | Октавы от 5-й струны | 8 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t16-l04 | Унисон B | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t16-l05 | Унисон E | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t16-l06 | Цепочка октав по грифу | 10 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t16-l07 | Октава как слепой ориентир | 12 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t16-l08 | Экзамен: октавы и унисоны | 20 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t28-l01 | C — До мажор | 12 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t28-l02 | Am — Ля минор | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t28-l03 | G — Соль мажор | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t28-l04 | Em — Ми минор | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t28-l05 | Обращение C/E | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t28-l06 | Переход Am → C | 18 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t28-l07 | Цепочка C–G–Am–Em | 24 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t28-l08 | Экзамен: названия аккордов | 18 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| detail-g-bend-01 | Сравнить D4 и E♭4 без bend | 4 | 60 | Практика | сначала t09-l08; сначала t28-l08 |
| detail-g-bend-02 | Полутон: палец остаётся на ладу 7 | 2 | 60 | Практика | сначала detail-g-bend-01 |
| detail-g-bend-03 | Тон: целевая высота E4 | 2 | 60 | Практика | сначала detail-g-bend-02 |
| detail-g-bend-04 | Дойти до высоты и вернуть звук | 3 | 60 | Практика | сначала detail-g-bend-03 |
| t10-l01 | Полутоновый bend на 7-м ладу: D4 → E♭4 | 8 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t10-l02 | Тоновый bend на 7-м ладу: D4 → E4 | 8 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t10-l03 | Bend и возврат | 12 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t10-l04 | Медленное вибрато на 2-й струне | 3 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t10-l05 | Узкое и широкое вибрато | 4 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t10-l06 | Bend с финальным вибрато | 9 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t10-l07 | Интонационная фраза | 7 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t10-l08 | Экзамен: интонация | 8 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t32-l01 | Тихо и ровно | 12 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t32-l02 | Сильная первая доля | 16 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t32-l03 | Крещендо по четырём нотам | 16 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t32-l04 | Диминуэндо | 16 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t32-l05 | Коротко и длинно | 16 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t32-l06 | Смещение акцента | 24 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t32-l07 | Дыхание фразы | 18 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t32-l08 | Экзамен: выразительное исполнение | 20 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t29-l01 | Мини-баррэ на двух струнах | 10 | 40 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t29-l02 | Мини-баррэ на трёх струнах | 12 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t29-l03 | Корень F и квинта | 12 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t29-l04 | F по струнам | 6 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t29-l05 | Сдвиг F → G | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t29-l06 | Сдвиг G → A | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t29-l07 | Корень, квинта и верхние ноты формы | 16 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t29-l08 | Экзамен: F–G–A | 24 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| topic-string-dynamics-l01 | 1. Ровные четверти на 3-й | 16 | 60 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-dynamics-l02 | 2. Ровные восьмые на 1-й | 20 | 72 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-dynamics-l03 | 3. Басовые акценты | 32 | 68 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-dynamics-l04 | 4. Верхний акцент | 32 | 68 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-dynamics-l05 | 5. Волна громкости | 36 | 64 | Практика | Машинных замечаний нет; редактура педагогом впереди |
| topic-string-dynamics-l06 | 6. Экзамен на динамику | 48 | 72 | Практика | Машинных замечаний нет; редактура педагогом впереди |

### 6. Сложный ритм и связки

Синкопа, триоль, шестнадцатые и длинное легато после устойчивого простого пульса.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| t05-l06 | Триоли на одной струне | 18 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t05-l07 | Ритмическая строка | 10 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t05-l08 | Экзамен: базовый ритм | 12 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t17-l01 | Акцент на вторую долю | 12 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t17-l02 | Акцент на четвёртую восьмую | 16 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t17-l03 | Длинная нота после коротких | 12 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t17-l04 | Возврат после паузы | 12 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t17-l05 | Синкопированный педальный тон | 18 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t17-l06 | Синкопы между струнами | 16 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t17-l07 | Синкопированная фраза из 16 нот | 16 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t17-l08 | Экзамен: синкопы и паузы | 20 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t18-l01 | Четыре шестнадцатых на одной ноте | 32 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t18-l02 | Группа 0–3–5–3 | 32 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t18-l03 | Две ноты на двух струнах | 32 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t18-l04 | Группы 3+1 | 32 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t18-l05 | Хроматика шестнадцатыми | 32 | 70 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t18-l06 | Разворот на тонких струнах | 32 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t18-l07 | Длинная цепочка из 32 нот | 32 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t18-l08 | Экзамен: шестнадцатые | 40 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t30-l01 | Hammer-on 5→7 | 12 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t30-l02 | Pull-off 7→5 | 12 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t30-l03 | Трель 5–7–5 | 18 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t30-l04 | Цепочка 5–7–8 | 18 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t30-l05 | Цепочка 8–7–5 | 18 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t30-l06 | Slide 5→7 и legato | 16 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t30-l07 | Легато по трём струнам | 18 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t30-l08 | Экзамен: связная линия | 22 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t35-l01 | Три ноты на шестой струне: 5–7–8 | 5 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t35-l02 | Три ноты на пятой струне: 5–7–8 | 5 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t35-l03 | Три ноты на четвёртой струне: 5–7–9 | 5 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t35-l04 | Подъём по трём струнам | 9 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t35-l05 | Спуск по трём струнам | 9 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t35-l06 | Секвенция по три ноты | 9 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t35-l07 | Быстрые трёхнотные всплески | 8 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t35-l08 | Экзамен: три ноты на струну | 12 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t36-l01 | Хроматика 1–2–3–4 на первой струне | 7 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t36-l02 | Хроматика 5–6–7–8 | 7 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t36-l03 | Хроматика через четыре струны | 16 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t36-l04 | Обратная хроматика 4–3–2–1 | 8 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t36-l05 | Сдвиг ячейки 1 → 5 → 9 | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t36-l06 | Хроматический змейкой | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t36-l07 | Полутоновые акценты | 8 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t36-l08 | Экзамен: хроматические маршруты | 16 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t37-l01 | Рисунок 3+3+2 на одной ноте | 8 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t37-l02 | 3+3+2 с palm mute | 8 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t37-l03 | Рисунок 2+3+3 | 8 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t37-l04 | 3+2+3 между двумя нотами | 8 | 70 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t37-l05 | 3+3+2 с паузами между группами | 8 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t37-l06 | Группировка на power chord корнях | 8 | 74 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t37-l07 | Два такта со сменой группировки | 16 | 78 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t37-l08 | Экзамен: нечётные группировки | 16 | 82 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t39-l01 | Одна короткая нота на высоком gain | 8 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t39-l02 | Глушение после смены струны | 6 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t39-l03 | Контроль открытых струн при ладах | 5 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t39-l04 | Точная пауза между нотами | 6 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t39-l05 | Шум при смене power chord | 6 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t39-l06 | Контроль после слайда | 8 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t39-l07 | Смена динамики без появления шума | 6 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t39-l08 | Экзамен: чистота на перегрузе | 11 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t14-l01 | Пара 6–4 | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t14-l02 | Пара 5–3 | 12 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t14-l03 | Пара 4–2 | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t14-l04 | Пара 3–1 | 12 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t14-l05 | Треугольник 6–3–1 | 16 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t14-l06 | Внутренний и внешний штрих | 16 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t14-l07 | Ломаная линия по шести струнам | 18 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t14-l08 | Экзамен: перескоки через струны | 20 | 70 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-45-l01 | 1. Пауза после баса | 48 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-45-l02 | 2. Ответ на слабую долю | 48 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-45-l03 | 3. Синкопа в позиции Соль | 56 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-45-l04 | 4. Синкопа в позиции Ля | 56 | 70 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-45-l05 | 5. Пятидольная фраза внутри 4/4 | 64 | 74 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-45-l06 | 6. Верхний ответ | 72 | 78 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-45-l07 | 7. Широкие интервалы | 80 | 82 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-45-l08 | 8. Экзамен: паузы и синкопы | 88 | 86 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |

### 7. Закрепление и длинная форма

Повтор без подсказок, запись целой формы и повтор на следующий день.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| t11-l01 | Четыре ноты на одной струне | 16 | 70 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t11-l02 | Две струны по четыре ноты | 16 | 74 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t11-l03 | Восходящая лестница 6→3 | 16 | 78 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t11-l04 | Нисходящая лестница 1→4 | 16 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t11-l05 | Последовательность по три ноты | 12 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t11-l06 | Педальная нота | 24 | 88 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t11-l07 | Выносливость: 32 ноты | 32 | 92 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t11-l08 | Экзамен: скорость без потери точности | 32 | 96 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t22-l01 | Вопрос из трёх нот | 9 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t22-l02 | Ответ вниз | 12 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t22-l03 | Вопрос и ответ вместе | 14 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t22-l04 | Фраза со слайдом | 12 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t22-l05 | Фраза с hammer-on и pull-off | 12 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t22-l06 | Фраза с вибрато | 8 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t22-l07 | Двенадцатитактовое ощущение: три ответа | 18 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t22-l08 | Экзамен: блюзовый диалог | 12 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t40-l01 | Опорные ноты A и E | 5 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t40-l02 | Вопрос из четырёх нот | 4 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t40-l03 | Ответ с возвращением в A | 7 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t40-l04 | Повтор ноты с изменением ритма | 6 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t40-l05 | Блюзовая нота Eb | 6 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t40-l06 | Фраза через три струны | 9 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t40-l07 | Два варианта одной фразы | 14 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t40-l08 | Экзамен: вопрос, ответ и вариация | 15 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-46-l01 | 1. Одна струна — четыре уровня | 40 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-46-l02 | 2. Динамическая лестница | 48 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-46-l03 | 3. Ровное crescendo | 48 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-46-l04 | 4. Ровное diminuendo | 56 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-46-l05 | 5. Динамика на разных струнах | 56 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-46-l06 | 6. Акцент только на первую ноту | 64 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-46-l07 | 7. Арпеджио с волной громкости | 72 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-46-l08 | 8. Экзамен: динамический контроль | 80 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-44-l01 | 1. Форма 64: первая выносливость | 64 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-44-l02 | 2. Форма 72: смена центра | 72 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-44-l03 | 3. Форма 80: позиция Соль | 80 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-44-l04 | 4. Форма 88: позиция Ля | 88 | 70 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-44-l05 | 5. Форма 96: позиция Си | 96 | 74 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-44-l06 | 6. Форма 104: двенадцатый лад | 104 | 78 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-44-l07 | 7. Форма 112: подъём по грифу | 112 | 82 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-44-l08 | 8. Экзамен: 128 событий | 128 | 86 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-47-l01 | 1. Дубль 1: устойчивый пульс | 64 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-47-l02 | 2. Дубль 2: позиционная устойчивость | 72 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-47-l03 | 3. Дубль 3: чистота арпеджио | 80 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-47-l04 | 4. Дубль 4: широкие прыжки | 88 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-47-l05 | 5. Дубль 5: верхняя позиция | 96 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-47-l06 | 6. Дубль 6: давление времени | 104 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-47-l07 | 7. Дубль 7: длинный подъём | 112 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-47-l08 | 8. Экзамен: один непрерывный дубль | 128 | 88 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t12-l01 | Слепая карта: низ грифа | 16 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t12-l02 | Слепая карта: середина грифа | 12 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t12-l03 | Слепая карта: 12-й лад | 12 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t12-l04 | Смена трёх позиций | 12 | 70 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t12-l05 | Смешанный ритм вслепую | 10 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t12-l06 | Смешанные техники вслепую | 10 | 74 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t12-l07 | Предэкзаменационный маршрут | 24 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t12-l08 | Финальный экзамен слепой игры | 32 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |

### Специальные приёмы · дополнительная ветка

Флажолеты, крайний регистр, перкуссия и специальные фактуры по выбору.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| t19-l01 | Педаль на открытой 6-й струне | 16 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t19-l02 | Педаль с акцентом на 3-м ладу | 16 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t19-l03 | Базовый галоп | 24 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t19-l04 | Обратный галоп | 24 | 82 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t19-l05 | Галоп с power-note ответом | 24 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t19-l06 | Педаль между 6-й и 5-й струнами | 24 | 88 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t19-l07 | Длинный метал-рифф | 24 | 92 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t19-l08 | Экзамен: метал-ритм | 22 | 96 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t20-l01 | Короткая нота на 5-й струне | 8 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t20-l02 | Звучит–глушится | 16 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t20-l03 | Две струны в одной позиции | 16 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t20-l04 | Акцент на слабую долю | 16 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t20-l05 | Хроматический фанковый ответ | 16 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t20-l06 | Фанк на трёх струнах | 16 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t20-l07 | Длинный фанковый грув | 16 | 88 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t20-l08 | Экзамен: фанковая точность | 24 | 92 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t31-l01 | Флажолет 12-го лада на 6-й струне | 6 | 36 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t31-l02 | Флажолеты 12-го лада по всем струнам | 6 | 40 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t31-l03 | Флажолет 7-го лада | 6 | 38 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t31-l04 | Флажолет 5-го лада | 6 | 38 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t31-l05 | Ответ 12→7 | 8 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t31-l06 | Треугольник 12–7–5 | 12 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t31-l07 | Флажолеты в ритме | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t31-l08 | Экзамен: карта обертонов | 12 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t33-l01 | Подъём к 12-му ладу по первой струне | 4 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t33-l02 | Где находится C6 — служебная нота «заново» | 5 | 36 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t33-l03 | Где находится D6 — служебная нота «следующий» | 5 | 36 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t33-l04 | Чистое удержание C6 | 4 | 38 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t33-l05 | Чистое удержание D6 | 4 | 38 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t33-l06 | Переключение C6 ↔ D6 | 8 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t33-l07 | Маршрут E5–A5–C6–D6 | 7 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t33-l08 | Экзамен: служебные ноты и верхний регистр | 8 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t34-l01 | Первая струна: 12, 15 и 17 лады | 5 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t34-l02 | Вторая струна: 12, 15 и 17 лады | 5 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t34-l03 | Третья струна: 12, 14 и 16 лады | 5 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t34-l04 | Треугольник струн 1–2–3 на 12-м ладу | 5 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t34-l05 | Диагональ 12–15–17 | 5 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t34-l06 | Хроматика 17–20 на первой струне | 7 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t34-l07 | Смена позиции 12 → 17 → 22 | 5 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| t34-l08 | Экзамен: карта ладов 12–24 | 8 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-41-l01 | 1. Четыре опорные позиции | 48 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-41-l02 | 2. Переход через центр грифа | 48 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-41-l03 | 3. Подъём к тонким струнам | 56 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-41-l04 | 4. Спуск без взгляда | 56 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-41-l05 | 5. Опорный блок на 5–7 ладах | 64 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-41-l06 | 6. Опорный блок на 7–9 ладах | 64 | 70 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-41-l07 | 7. Верхняя позиция 12–14 | 72 | 74 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-41-l08 | 8. Экзамен: реакция по всему диапазону | 80 | 78 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-42-l01 | 1. Педаль Ми и верхний голос | 48 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-42-l02 | 2. Педаль Ля и ответ | 48 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-42-l03 | 3. Педаль Ре и мелодия | 56 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-42-l04 | 4. Басовая точка Соль | 56 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-42-l05 | 5. Бас До и верхний голос | 64 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-42-l06 | 6. Разложенный аккорд с басом | 72 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-42-l07 | 7. Полная фактура Am | 72 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-42-l08 | 8. Экзамен: бас, середина и верх | 84 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-43-l01 | 1. Пульс на низкой струне | 48 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-43-l02 | 2. Глушёный рок-пульс | 48 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-43-l03 | 3. Пульс на Ля | 56 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-43-l04 | 4. Бас и ответ | 56 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-43-l05 | 5. Акцент на вторую и четвёртую долю | 64 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-43-l06 | 6. Ритм плюс верхняя нота | 72 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-43-l07 | 7. Арпеджио с перкуссионным пульсом | 80 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-43-l08 | 8. Экзамен: полная ритмическая фактура | 88 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-48-l01 | 1. Фактура Em | 64 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-48-l02 | 2. Фактура Am | 64 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-48-l03 | 3. Фактура C | 72 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-48-l04 | 4. Фактура G | 72 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-48-l05 | 5. Фактура D | 80 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-48-l06 | 6. Фактура E | 88 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-48-l07 | 7. Фактура A | 96 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| tech-48-l08 | 8. Экзамен: мини-композиция одной гитарой | 128 | 88 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |

### Репертуар · отдельная ветка

Разбор по фразам после нужной техники; учебный этюд не равен оригинальной записи.

| ID | Урок | Нот | BPM | Проверка | Ограничения / подготовка |
| --- | --- | ---: | ---: | --- | --- |
| m06-l01 | Карта арпеджио Am | 8 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m06-l02 | Арпеджио C | 8 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m06-l03 | Арпеджио D и F | 14 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m06-l04 | Итоговая мелодия: цикл арпеджио | 64 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m07-l01 | Ритм мотива: коротко–коротко–коротко–долго | 16 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m07-l02 | Первая фраза G–G–G–Eb | 12 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m07-l03 | Вторая фраза F–F–F–D | 12 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m07-l04 | Итоговая мелодия: две фразы мотива | 64 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m08-l01 | Карта нот: D, C#, D, E, F | 8 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m08-l02 | Нисходящий жест | 9 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m08-l03 | Подъём к F и возврат | 10 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m08-l04 | Итоговая мелодия: токкатный мотив | 64 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m09-l01 | Карта нот первой фразы | 7 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m09-l02 | Фраза A: восходящий призыв | 9 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m09-l03 | Фраза B: ответ вниз | 12 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m09-l04 | Итоговая мелодия: призыв и ответ | 64 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m17-l01 | Карта нот: Ми, Ре-диез, Си, Ре, До, Ля | 6 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m17-l02 | Фраза A: Ми–Ре-диез | 8 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m17-l03 | Фраза B: спуск к Ля | 8 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m17-l04 | Итоговая мелодия: вступительный мотив | 64 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m18-l01 | Карта нот турецкого мотива | 6 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m18-l02 | Фраза A: короткие шаги | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m18-l03 | Фраза B: переход на первую струну | 15 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m18-l04 | Итоговая мелодия: маршевый оборот | 64 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m19-l01 | Карта нот весеннего мотива | 5 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m19-l02 | Фраза A: повторная вершина | 15 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m19-l03 | Фраза B: ответ вниз | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m19-l04 | Итоговая мелодия: весенний призыв | 64 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m20-l01 | Карта нот лебединой темы | 5 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m20-l02 | Фраза A: восходящий вопрос | 8 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m20-l03 | Фраза B: нисходящий ответ | 10 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m20-l04 | Итоговая мелодия: лебединая фраза | 64 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m25-l01 | Фраза A: энергичный подъём | 7 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m25-l02 | Фраза A в двух темпах | 14 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m25-l03 | Фраза B: спуск и ответ | 7 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| m25-l04 | Итоговая мелодия: Can-Can | 64 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-oh-klahoma-l01 | Пульс и басовые опоры — Jack Stauber — Oh Klahoma | 12 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-oh-klahoma-l02 | Верхний голос и интервалы — Jack Stauber — Oh Klahoma | 32 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-oh-klahoma-l03 | Ритмическая ячейка — Jack Stauber — Oh Klahoma | 30 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-oh-klahoma-l04 | Мелодический ответ — Jack Stauber — Oh Klahoma | 30 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-oh-klahoma-l05 | Бас и верх попеременно — Jack Stauber — Oh Klahoma | 40 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-oh-klahoma-l06 | Раздел A без остановки — Jack Stauber — Oh Klahoma | 72 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-oh-klahoma-l07 | Раздел B и переход — Jack Stauber — Oh Klahoma | 72 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-oh-klahoma-l08 | Итоговый одногитарный этюд — Jack Stauber — Oh Klahoma | 176 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-bells-l01 | Пульс и басовые опоры — Metallica — For Whom the Bell Tolls | 12 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-bells-l02 | Верхний голос и интервалы — Metallica — For Whom the Bell Tolls | 16 | 88 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-bells-l03 | Ритмическая ячейка — Metallica — For Whom the Bell Tolls | 33 | 92 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-bells-l04 | Мелодический ответ — Metallica — For Whom the Bell Tolls | 35 | 96 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-bells-l05 | Бас и верх попеременно — Metallica — For Whom the Bell Tolls | 40 | 100 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-bells-l06 | Раздел A без остановки — Metallica — For Whom the Bell Tolls | 74 | 104 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-bells-l07 | Раздел B и переход — Metallica — For Whom the Bell Tolls | 74 | 108 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-bells-l08 | Итоговый одногитарный этюд — Metallica — For Whom the Bell Tolls | 176 | 112 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-get-it-on-l01 | Пульс и басовые опоры — T. Rex — Get It On | 12 | 98 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-get-it-on-l02 | Верхний голос и интервалы — T. Rex — Get It On | 16 | 102 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-get-it-on-l03 | Ритмическая ячейка — T. Rex — Get It On | 33 | 106 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-get-it-on-l04 | Мелодический ответ — T. Rex — Get It On | 35 | 110 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-get-it-on-l05 | Бас и верх попеременно — T. Rex — Get It On | 40 | 114 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-get-it-on-l06 | Раздел A без остановки — T. Rex — Get It On | 74 | 118 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-get-it-on-l07 | Раздел B и переход — T. Rex — Get It On | 74 | 122 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-get-it-on-l08 | Итоговый одногитарный этюд — T. Rex — Get It On | 176 | 126 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-main-man-l01 | Пульс и басовые опоры — T. Rex — Main Man | 12 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-main-man-l02 | Верхний голос и интервалы — T. Rex — Main Man | 24 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-main-man-l03 | Ритмическая ячейка — T. Rex — Main Man | 30 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-main-man-l04 | Мелодический ответ — T. Rex — Main Man | 30 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-main-man-l05 | Бас и верх попеременно — T. Rex — Main Man | 32 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-main-man-l06 | Раздел A без остановки — T. Rex — Main Man | 60 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-main-man-l07 | Раздел B и переход — T. Rex — Main Man | 60 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-main-man-l08 | Итоговый одногитарный этюд — T. Rex — Main Man | 176 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rock-on-l01 | Пульс и басовые опоры — T. Rex — Rock On | 12 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rock-on-l02 | Верхний голос и интервалы — T. Rex — Rock On | 12 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rock-on-l03 | Ритмическая ячейка — T. Rex — Rock On | 33 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rock-on-l04 | Мелодический ответ — T. Rex — Rock On | 35 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rock-on-l05 | Бас и верх попеременно — T. Rex — Rock On | 32 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rock-on-l06 | Раздел A без остановки — T. Rex — Rock On | 62 | 88 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rock-on-l07 | Раздел B и переход — T. Rex — Rock On | 62 | 92 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rock-on-l08 | Итоговый одногитарный этюд — T. Rex — Rock On | 176 | 96 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-telegram-sam-l01 | Пульс и басовые опоры — T. Rex — Telegram Sam | 12 | 104 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-telegram-sam-l02 | Верхний голос и интервалы — T. Rex — Telegram Sam | 16 | 108 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-telegram-sam-l03 | Ритмическая ячейка — T. Rex — Telegram Sam | 36 | 112 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-telegram-sam-l04 | Мелодический ответ — T. Rex — Telegram Sam | 40 | 116 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-telegram-sam-l05 | Бас и верх попеременно — T. Rex — Telegram Sam | 40 | 120 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-telegram-sam-l06 | Раздел A без остановки — T. Rex — Telegram Sam | 76 | 124 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-telegram-sam-l07 | Раздел B и переход — T. Rex — Telegram Sam | 76 | 128 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-telegram-sam-l08 | Итоговый одногитарный этюд — T. Rex — Telegram Sam | 176 | 132 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rabbit-fighter-l01 | Пульс и басовые опоры — T. Rex — Rabbit Fighter | 12 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rabbit-fighter-l02 | Верхний голос и интервалы — T. Rex — Rabbit Fighter | 12 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rabbit-fighter-l03 | Ритмическая ячейка — T. Rex — Rabbit Fighter | 36 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rabbit-fighter-l04 | Мелодический ответ — T. Rex — Rabbit Fighter | 40 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rabbit-fighter-l05 | Бас и верх попеременно — T. Rex — Rabbit Fighter | 32 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rabbit-fighter-l06 | Раздел A без остановки — T. Rex — Rabbit Fighter | 64 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rabbit-fighter-l07 | Раздел B и переход — T. Rex — Rabbit Fighter | 64 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-rabbit-fighter-l08 | Итоговый одногитарный этюд — T. Rex — Rabbit Fighter | 176 | 88 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-children-revolution-l01 | Пульс и басовые опоры — T. Rex — Children of the Revolution | 12 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-children-revolution-l02 | Верхний голос и интервалы — T. Rex — Children of the Revolution | 16 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-children-revolution-l03 | Ритмическая ячейка — T. Rex — Children of the Revolution | 36 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-children-revolution-l04 | Мелодический ответ — T. Rex — Children of the Revolution | 40 | 88 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-children-revolution-l05 | Бас и верх попеременно — T. Rex — Children of the Revolution | 40 | 92 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-children-revolution-l06 | Раздел A без остановки — T. Rex — Children of the Revolution | 76 | 96 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-children-revolution-l07 | Раздел B и переход — T. Rex — Children of the Revolution | 76 | 100 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-children-revolution-l08 | Итоговый одногитарный этюд — T. Rex — Children of the Revolution | 176 | 104 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-life-strange-l01 | Пульс и басовые опоры — T. Rex — Life Is Strange | 12 | 40 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-life-strange-l02 | Верхний голос и интервалы — T. Rex — Life Is Strange | 32 | 44 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-life-strange-l03 | Ритмическая ячейка — T. Rex — Life Is Strange | 30 | 48 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-life-strange-l04 | Мелодический ответ — T. Rex — Life Is Strange | 30 | 52 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-life-strange-l05 | Бас и верх попеременно — T. Rex — Life Is Strange | 40 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-life-strange-l06 | Раздел A без остановки — T. Rex — Life Is Strange | 72 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-life-strange-l07 | Раздел B и переход — T. Rex — Life Is Strange | 72 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-life-strange-l08 | Итоговый одногитарный этюд — T. Rex — Life Is Strange | 176 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-planet-queen-l01 | Пульс и басовые опоры — T. Rex — Planet Queen | 12 | 56 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-planet-queen-l02 | Верхний голос и интервалы — T. Rex — Planet Queen | 16 | 60 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-planet-queen-l03 | Ритмическая ячейка — T. Rex — Planet Queen | 33 | 64 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-planet-queen-l04 | Мелодический ответ — T. Rex — Planet Queen | 35 | 68 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-planet-queen-l05 | Бас и верх попеременно — T. Rex — Planet Queen | 40 | 72 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-planet-queen-l06 | Раздел A без остановки — T. Rex — Planet Queen | 74 | 76 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-planet-queen-l07 | Раздел B и переход — T. Rex — Planet Queen | 74 | 80 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-planet-queen-l08 | Итоговый одногитарный этюд — T. Rex — Planet Queen | 176 | 84 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-white-swan-l01 | Пульс и басовые опоры — T. Rex — Ride a White Swan | 12 | 90 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-white-swan-l02 | Верхний голос и интервалы — T. Rex — Ride a White Swan | 24 | 94 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-white-swan-l03 | Ритмическая ячейка — T. Rex — Ride a White Swan | 36 | 98 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-white-swan-l04 | Мелодический ответ — T. Rex — Ride a White Swan | 40 | 102 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-white-swan-l05 | Бас и верх попеременно — T. Rex — Ride a White Swan | 40 | 106 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-white-swan-l06 | Раздел A без остановки — T. Rex — Ride a White Swan | 76 | 110 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-white-swan-l07 | Раздел B и переход — T. Rex — Ride a White Swan | 76 | 114 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-white-swan-l08 | Итоговый одногитарный этюд — T. Rex — Ride a White Swan | 176 | 118 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-mambo-sun-l01 | Пульс и басовые опоры — T. Rex — Mambo Sun | 12 | 74 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-mambo-sun-l02 | Верхний голос и интервалы — T. Rex — Mambo Sun | 16 | 78 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-mambo-sun-l03 | Ритмическая ячейка — T. Rex — Mambo Sun | 36 | 82 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-mambo-sun-l04 | Мелодический ответ — T. Rex — Mambo Sun | 40 | 86 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-mambo-sun-l05 | Бас и верх попеременно — T. Rex — Mambo Sun | 40 | 90 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-mambo-sun-l06 | Раздел A без остановки — T. Rex — Mambo Sun | 76 | 94 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-mambo-sun-l07 | Раздел B и переход — T. Rex — Mambo Sun | 76 | 98 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-mambo-sun-l08 | Итоговый одногитарный этюд — T. Rex — Mambo Sun | 176 | 102 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-jeepster-l01 | Пульс и басовые опоры — T. Rex — Jeepster | 12 | 100 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-jeepster-l02 | Верхний голос и интервалы — T. Rex — Jeepster | 16 | 104 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-jeepster-l03 | Ритмическая ячейка — T. Rex — Jeepster | 36 | 108 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-jeepster-l04 | Мелодический ответ — T. Rex — Jeepster | 40 | 112 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-jeepster-l05 | Бас и верх попеременно — T. Rex — Jeepster | 40 | 116 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-jeepster-l06 | Раздел A без остановки — T. Rex — Jeepster | 76 | 120 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-jeepster-l07 | Раздел B и переход — T. Rex — Jeepster | 76 | 124 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-jeepster-l08 | Итоговый одногитарный этюд — T. Rex — Jeepster | 176 | 128 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-lifes-a-gas-l01 | Пульс и басовые опоры — T. Rex — Life's a Gas | 12 | 40 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-lifes-a-gas-l02 | Верхний голос и интервалы — T. Rex — Life's a Gas | 24 | 42 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-lifes-a-gas-l03 | Ритмическая ячейка — T. Rex — Life's a Gas | 30 | 46 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-lifes-a-gas-l04 | Мелодический ответ — T. Rex — Life's a Gas | 30 | 50 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-lifes-a-gas-l05 | Бас и верх попеременно — T. Rex — Life's a Gas | 32 | 54 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-lifes-a-gas-l06 | Раздел A без остановки — T. Rex — Life's a Gas | 60 | 58 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-lifes-a-gas-l07 | Раздел B и переход — T. Rex — Life's a Gas | 60 | 62 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| song-lifes-a-gas-l08 | Итоговый одногитарный этюд — T. Rex — Life's a Gas | 176 | 66 | Практика | SEQUENTIAL_ETUDE_TIMING_NOT_SOURCE_SCORE |
| lifes-a-gas-study-01-opening-chords | Life’s a Gas — вступительные раскатанные аккорды, такты 1–8 | 135 | 72 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| lifes-a-gas-study-02-voicing-changes | Life’s a Gas — смены аккордовых форм, такты 9–16 | 152 | 78 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| lifes-a-gas-study-03-groove | Life’s a Gas — основной аккордовый пульс, такты 17–24 | 134 | 84 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| lifes-a-gas-study-04-transitions | Life’s a Gas — переходный раздел, такты 25–36 | 214 | 86 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| lifes-a-gas-study-05-middle | Life’s a Gas — средняя часть и развитие, такты 37–48 | 225 | 90 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| lifes-a-gas-study-06-upper-register | Life’s a Gas — верхний регистр, такты 49–60 | 198 | 92 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| lifes-a-gas-study-07-ending | Life’s a Gas — финальный раздел, такты 61–73 | 223 | 96 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| lifes-a-gas-study-08-slow-full | Life’s a Gas — полная композиция в учебном темпе | 1281 | 92 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| lifes-a-gas-study-09-final | Life’s a Gas — итоговая композиция в исходном темпе | 1281 | 123 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-ride-a-white-swan-part-1 | 1. Базовый пульс и движение медиатора | 219 | 70 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-ride-a-white-swan-part-2 | 2. Главный мотив и устойчивые позиции | 298 | 80 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-ride-a-white-swan-part-3 | 3. Сложные переходы и смены струн | 360 | 91 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-ride-a-white-swan-part-4 | 4. Финальные связки и полный фрагмент | 437 | 102 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-ride-a-white-swan-slow | 5. Полная композиция — учебный темп | 1314 | 90 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-ride-a-white-swan-final | 6. Итоговая мелодия — оригинальный темп | 1314 | 120 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-jeepster-part-1 | 1. Опорный ритм и первые движения | 84 | 100 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-jeepster-part-2 | 2. Главный мотив по коротким фразам | 167 | 118 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-jeepster-part-3 | 3. Переходы между струнами и позициями | 211 | 135 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-jeepster-part-4 | 4. Длинная связка без остановки | 266 | 152 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-jeepster-slow | 5. Полная композиция — учебный темп | 685 | 130 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-jeepster-final | 6. Итоговая мелодия — исходный темп | 685 | 173 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-for-whom-the-bell-tolls-part-1 | 1. Базовый пульс и движение медиатора | 252 | 70 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-for-whom-the-bell-tolls-part-2 | 2. Главный мотив и устойчивые позиции | 651 | 80 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-for-whom-the-bell-tolls-part-3 | 3. Сложные переходы и смены струн | 718 | 91 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-for-whom-the-bell-tolls-part-4 | 4. Финальные связки и полный фрагмент | 554 | 102 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-for-whom-the-bell-tolls-slow | 5. Полная композиция — учебный темп | 2175 | 90 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-for-whom-the-bell-tolls-final | 6. Итоговая мелодия — оригинальный темп | 2175 | 120 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-oh-klahoma-part-1 | 1. Базовый пульс и движение медиатора | 92 | 63 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-oh-klahoma-part-2 | 2. Главный мотив и устойчивые позиции | 216 | 72 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-oh-klahoma-part-3 | 3. Сложные переходы и смены струн | 256 | 82 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-oh-klahoma-part-4 | 4. Финальные связки и полный фрагмент | 289 | 92 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-oh-klahoma-slow | 5. Полная композиция — учебный темп | 853 | 81 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-oh-klahoma-final | 6. Итоговая мелодия — оригинальный темп | 853 | 108 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-the-slider-part-1 | 1. Базовый пульс и движение медиатора | 98 | 45 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-the-slider-part-2 | 2. Главный мотив и устойчивые позиции | 177 | 52 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-the-slider-part-3 | 3. Сложные переходы и смены струн | 303 | 59 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-the-slider-part-4 | 4. Финальные связки и полный фрагмент | 330 | 66 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-the-slider-slow | 5. Полная композиция — учебный темп | 908 | 59 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-the-slider-final | 6. Итоговая мелодия — оригинальный темп | 908 | 78 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR; LARGE_CHORD_STRETCH_NEEDS_REVIEW |
| topic-study-get-it-on-part-1 | 1. Опорный ритм и первые движения | 89 | 70 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-get-it-on-part-2 | 2. Главный мотив по коротким фразам | 161 | 82 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-get-it-on-part-3 | 3. Переходы между струнами и позициями | 209 | 94 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-get-it-on-part-4 | 4. Длинная связка без остановки | 256 | 106 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-get-it-on-slow | 5. Полная композиция — учебный темп | 669 | 90 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |
| topic-study-get-it-on-final | 6. Итоговая мелодия — исходный темп | 669 | 120 | Практика | POLYPHONY_NOT_VERIFIED_BY_DETECTOR |

