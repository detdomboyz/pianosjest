# Экран входа в melodiajest 23.5.316

13 декабря 2026 в 13:04 по Екатеринбургу опубликован новый экран входа. Форма и иллюстрация рояля образуют одну панель, размещённую по центру рабочей области. Левая навигация компактнее, а «Войти» и «Вступить» доступны в форме в одной строке. Рядом с иллюстрацией есть прямой переход к пианино без входа. [Открыть форму](https://melodiajest.ru/account)

На узких экранах сначала показывается форма, затем иллюстрация. SSO, Google и Яндекс видны сразу. На ширине до 430 пикселей кнопки поставщиков показывают краткие подписи, а доступные имена сохраняют полное действие. Иконки действий используют общие Solar Bold Duotone, а Google и Яндекс сохраняют свои знаки.

## Иллюстрация

Рояль сгенерирован встроенным ImageGen для гостевого экрана. В проект включён WebP [login-piano.webp](../../login-piano.webp) размером 1040 × 1300 пикселей, 51 212 байт. SHA-256 `923cf68ce1de8a3eaa44eb8b9b606326d860499f6092b0c2639a559283d065b0`. Предыдущая иллюстрация входит в проверенную копию 23.5.315.

Запрос для ImageGen

> Generate one portrait 4:5 editorial photograph, a production hero image for the sign-in page of a contemporary Russian music practice site. Subject: a real, well-kept satin-black acoustic grand piano in a small nighttime recording studio, seen from above at a three-quarter angle. The unmistakable ivory and ebony keys are the focal point across the middle of the frame, on a diagonal rising from lower left to upper right, with normal grouping of two black keys then three. Show enough of the sculpted case and the curve of the instrument to have the feeling of an intimate space to sit and actually play. A single warm peach-coral light grazes the key edges and red felt, with a subdued wine-colored oblique reflection on the black lid and charcoal shadows. The upper right is quiet and dark. Keep the lowest quarter dark and soft for a separate HTML control overlay. The middle of the image should be luminous enough to read as a piano immediately even in a dim overall palette. Matte natural texture, careful optical detail, distinctly photographic, shallow but realistic depth, art-directed composition, minimal color, graphite #19171C and dusk fig #342029 with warm coral #FFAD9F and ivory keys. No people, no text, no marks or brands, no drawn music notes, no UI, no neon tubes, no haze obscuring the keys, no garish rainbow, no borders. The image must hold up when cropped as a right-hand panel on a desktop form.

## Проверка

Прошли 26 тестов веб-выпуска, клиента и проигрывателя. На стенде в браузере проверены ширины 320, 390 и 1280 пикселей, вход, регистрация, восстановление доступа, виджет проверки и переход в тренажёр без аккаунта. Проверено, что после ошибки входа кнопки поставщиков восстанавливают свои подписи. Для гостевой страницы музыки сообщества доступны обычные ссылки в навигации.

На хостинге проверены вход при 1280 × 720, регистрация и мобильное меню при 390 × 844. На компьютере панель занимает 998 × 661 пиксель. На обеих ширинах Google и Яндекс стоят в одной строке. В регистрации проверен виджет проверки безопасности.

## Выпуск

Исходники `dda7c291c49fcf4be60359f4a1e60d613abb5afa` подтверждены в `origin/main`. Пакет с 52 публичными файлами и 1 870 файлами исходников полностью прочитан и изолированно восстановлен на D:. Размер 21 303 730 байт, SHA-256 `ffe52fcc318d531bb00b2e13d22e2b67910eaf2a74807f41b32d794354bbe53f`. SHA-256 веб-манифеста `d58a691e6cf84cbdf382538a8022c11e3dfedca2a80d9d6c52d3be3de97007fc`. Транзакция `bfe1a4273d6d47eea84d978f74b0a1d0`. Установщик сверил 52 файла, HTTPS-маршруты входа и тренажёра, изображение, API и соседние сайты.

Действующий сайт `releases/23.5.316-d58a691e6cf8`, предыдущий `releases/23.5.315-3ded1f29f3b6`. У API действующая версия 23.5.311 и предыдущая 23.5.309. Сборка курса соответствует 23.5.309. Пересоздан веб-контейнер через установленный образ Nginx и действующую конфигурацию.

Штатное восстановление статической копии подтвердило 23.5.316 и 23.5.315. Проверка состояния завершилась в 13:07 по Екатеринбургу. Подтверждена имеющаяся проверка восстановления копии API от 11:13.

## Хранение

На D: убраны изолированная сборка, распаковка, промежуточный снимок, рабочий экспорт WebP и стенд. Объём убранных рабочих файлов составил 539 141 336 логических байт. Доступный объём D: изменился с 275 600 879 616 до 276 155 576 320 байт. Проверенные пакеты 23.5.316, 23.5.315 и 23.5.311 сохранены вместе с квитанциями. Исходная генерация PNG сохранена в штатном каталоге ImageGen.

Перед передачей пакета на VPS было доступно 13 491 269 632 байта на диске и 1 824 215 040 байт RAM. После переключения доступно 13 399 097 344 байта на диске и 1 471 692 800 байт RAM.

Веб-каталог и серверный пакет 23.5.314 сняты после полного чтения и восстановления 54 записей с проверкой содержимого и метаданных. Артефакт на D: занимает 22 123 530 байт, SHA-256 `bb916a5271af49468d0dab89e0901d74f747a1cd00d7a6ae576bdadbbe911395`. Карта возврата хранится в `D:\MelodiaJest-private\host-maintenance\checkpoints\website-23.5.316\retire-old-web\restore-map.json`. Снятые файлы занимали 26 238 392 логических и 26 341 376 выделенных байт. Доступный объём VPS изменился с 13 328 556 032 до 13 354 876 928 байт.

Каталог передачи 23.5.316 убран после сверки действующего, предыдущего и используемого API-пакетов. Он занимал 21 331 968 выделенных байт. Доступный объём VPS изменился с 13 354 844 160 до 13 376 176 128 байт. Квитанции сохранены в `/opt/melodiajest/ops/publication-verified/23.5.316-ffe52fcc318d`. Форма входа, API и соседние сайты ответили по HTTPS после уборки. Исторические папки `release-220-b6930d73978b`, `release-266-46d5739151e4` и `release-268-971ffbb70827` сохранены до проверки их потребителей и карты восстановления.
