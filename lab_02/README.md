# Лабораторная работа 2

## Скриншоты при разных размерах

Скриншот профиля при ширине 375.

![Скриншот профиля при ширине 375](screenshots/profile-375.webp)

Скриншот профиля при ширине 800.

![Скриншот профиля при ширине 800](screenshots/profile-800.webp)

Скриншот профиля при ширине 1280.

![Скриншот профиля при ширине 1280](screenshots/profile-1280.webp)

Скриншот входа при ширине 375.

![Скриншот входа при ширине 375](screenshots/login-375.webp)

Скриншот входа при ширине 800.

![Скриншот входа при ширине 800](screenshots/login-800.webp)

Скриншот входа при ширине 1280.

![Скриншот входа при ширине 1280](screenshots/login-1280.webp)

## Домашнее задание

Ответы на контрольные вопросы:

- `<div>` — это просто пустая «коробка» для стилей, она ничего не говорит о содержимом. А `<header>`, `<main>` и подобные теги сами называют свою роль: шапка, основная часть страницы. Это помогает скринридерам: например, незрячий пользователь может сразу перейти к `<main>` с формой входа и не слушать всю страницу подряд.

- `<label>` привязывается к `<input>` через атрибут for, в котором указан id поля. Тогда клик по надписи ставит курсор в поле — это удобно. Но главное: скринридер при фокусе на поле зачитывает эту надпись вслух. Без связи человек услышит просто «текстовое поле» и не поймёт, что туда вводить.

- Если специфичность одинаковая, побеждает то правило, которое написано в файле ниже: браузер читает стили сверху вниз, и позднее правило перезаписывает раннее. Более специфичное правило побеждает только тогда, когда специфичности разные — например, #id перебьёт .class с любого места файла. А при равенстве решает именно порядок.

- Flexbox раскладывает элементы в одну линию — вдоль строки или столбца. Grid задаёт сетку из строк и колонок сразу, как таблицу. Flexbox удобен для шапки: логотип слева, кнопка справа, место между ними делится само. Grid лучше для галереи карточек, где всё должно ровно стоять и по строкам, и по столбцам.

### Использование ИИ

#### Лог разработки:

Вместе с необходимыми файлами `login.html` и `style.css`

```
Шаг 1. Переименование стартового файла
В папке static-app переименуйте файл index.html в login.html — это будет страница авторизации. Откройте его в редакторе и убедитесь, что подключение стилей css/style.css сохранилось.
Шаг 2. Разметка формы авторизации
Внутри <body> постройте семантическую структуру страницы: <header> с названием приложения («Личный кабинет студента») и <main> с формой входа. Форму соберите из следующих элементов:
<form class="login-form">
<h1>Вход</h1>
<label for="login">Логин</label>
<input id="login" type="text" required>

<label for="pwd">Пароль</label>
<input id="pwd" type="password" required>

<label class="checkbox-label">
    <input type="checkbox" id="remember">
    Запомнить меня
</label>

<button type="submit">Войти</button>
</form>
Обратите внимание на атрибуты for/id, связывающие каждый <label> с соответствующим <input>, и на атрибут required у обязательных полей — это то, что разбиралось на лекции.
Шаг 3. Новая страница «Личный кабинет»
Создайте в папке static-app новый файл profile.html (можно скопировать login.html и изменить содержимое <main>, оставив общую структуру <header>/<footer> и подключение стилей). Постройте карточку профиля со следующими полями — они должны совпадать с данными из mock-server/db.json:
    • ФИО — например, «Иванов Иван Иванович»
    • Группа — например, «ИСТ-201»
    • Курс — например, «2»
    • Email — например, «ivanov@example.edu»
    • Телефон — например, «+7 900 000-00-00»
Для каждого поля используйте пару тегов — подпись и значение, например:
<div class="profile-field">
<span class="profile-field__label">Группа</span>
<span class="profile-field__value">ИСТ-201</span>
</div>
Оберните карточку в семантический <section class="profile-card">, а изображение или заглушку аватара расположите отдельным блоком рядом с полями — это понадобится для раскладки на следующем шаге.
Шаг 4. Стилизация через Flexbox и box model
В общем файле css/style.css опишите базовые (мобильные) стили для обеих страниц:
    • Для .login-form используйте display: flex с flex-direction: column и gap для равномерных отступов между полями.
    • Для .profile-card также используйте display: flex с flex-direction: column — на мобильном экране аватар и поля идут друг под другом.
    • Настройте padding и border у полей ввода и карточки, задайте border-radius для скруглённых углов и аккуратный border-color.
Шаг 5. Адаптивность через медиа-запрос
Добавьте медиа-запрос для экранов от 600px и шире, меняющий раскладку карточки профиля на строку — аватар слева, поля данных справа:
@media (min-width: 600px) {
.profile-card {
    flex-direction: row;
    align-items: center;
}
}
Проверьте результат, изменяя ширину окна браузера или используя режим адаптивного просмотра в DevTools (иконка телефона/планшета на панели инструментов).
```

    # Выполнение задания: «Личный кабинет студента»

    Ниже приведены готовые решения для всех 5 шагов. Код использует уже заданные в вашем `style.css` переменные (например, `--radius-base`, `--color-primary`, `--spacing-unit`), чтобы дизайн страниц выглядел согласованно.

    ---

    ## Шаг 1 и 2. `login.html` — страница авторизации

    Файл переименован в `login.html`, подключение стилей `css/style.css` сохранено. Внутрь `<body>` добавлена семантическая структура и форма входа с правильными связками `for`/`id`.

    ```html
    <!DOCTYPE html>
    <html lang="ru">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Вход — Личный кабинет студента</title>
    <link rel="stylesheet" href="css/style.css">
    </head>
    <body>
    <header class="app-header">
        <div class="app-header__logo">Личный кабинет студента</div>
    </header>

    <main class="app-main">
        <form class="login-form" action="#" method="post">
        <h1>Вход</h1>

        <label for="login">Логин</label>
        <input id="login" type="text" name="login" required>

        <label for="pwd">Пароль</label>
        <input id="pwd" type="password" name="password" required>

        <label class="checkbox-label">
            <input type="checkbox" id="remember" name="remember">
            Запомнить меня
        </label>

        <button type="submit">Войти</button>
        </form>
    </main>

    <footer class="app-footer">
        © 2026 «Учебный проект»
    </footer>
    </body>
    </html>
    ```

    ---

    ## Шаг 3. `profile.html` — страница профиля

    Создан новый файл `profile.html` с той же шапкой и подвалом, что у `login.html`. В `<main>` — секция `.profile-card` с аватаром-заглушкой и полями профиля.

    ```html
    <!DOCTYPE html>
    <html lang="ru">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Профиль — Личный кабинет студента</title>
    <link rel="stylesheet" href="css/style.css">
    </head>
    <body>
    <header class="app-header">
        <div class="app-header__logo">Личный кабинет студента</div>
    </header>

    <main class="app-main">
        <h1>Мой профиль</h1>

        <section class="profile-card">
        <div class="profile-avatar" aria-label="Аватар пользователя">
            <img src="https://via.placeholder.com/120" alt="Аватар">
        </div>

        <div class="profile-fields">
            <div class="profile-field">
            <span class="profile-field__label">ФИО</span>
            <span class="profile-field__value">Иванов Иван Иванович</span>
            </div>
            <div class="profile-field">
            <span class="profile-field__label">Группа</span>
            <span class="profile-field__value">ИСТ-201</span>
            </div>
            <div class="profile-field">
            <span class="profile-field__label">Курс</span>
            <span class="profile-field__value">2</span>
            </div>
            <div class="profile-field">
            <span class="profile-field__label">Email</span>
            <span class="profile-field__value">ivanov@example.edu</span>
            </div>
            <div class="profile-field">
            <span class="profile-field__label">Телефон</span>
            <span class="profile-field__value">+7 900 000-00-00</span>
            </div>
        </div>
        </section>
    </main>

    <footer class="app-footer">
        © 2026 «Учебный проект»
    </footer>
    </body>
    </html>
    ```

    ---

    ## Шаг 4 и 5. Обновлённый `style.css`

    Добавлены: стили формы через Flexbox, стили карточки профиля (мобильная и десктопная раскладки), оформление полей ввода, чекбокса и кнопки.

    ```css
    /* Сброс базовых стилей */
    *, *::before, *::after {
    box-sizing: border-box;
    }
    html, body {
    margin: 0;
    padding: 0;
    }

    :root {
    --color-primary: #2563eb;
    --color-primary-dark: #1d4ed8;
    --color-surface: #ffffff;
    --color-border: #d9dee3;
    --color-text-muted: #64748b;
    --radius-base: 8px;
    --spacing-unit: 8px;
    }

    body {
    font-family: "Segoe UI", Roboto, Arial, sans-serif;
    color: #1f2933;
    background-color: #f5f7fa;
    line-height: 1.5;
    }

    a {
    color: var(--color-primary);
    }

    .app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: calc(var(--spacing-unit) * 2) calc(var(--spacing-unit) * 3);
    background-color: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    }

    .app-header__logo {
    font-weight: 600;
    font-size: 1.1rem;
    }

    .app-main {
    max-width: 960px;
    margin: 0 auto;
    padding: calc(var(--spacing-unit) * 4) calc(var(--spacing-unit) * 3);
    }

    .app-footer {
    text-align: center;
    padding: calc(var(--spacing-unit) * 3);
    color: var(--color-text-muted);
    font-size: 0.9rem;
    }

    /* === ШАГ 4: Форма авторизации === */
    .login-form {
    display: flex;
    flex-direction: column;
    gap: calc(var(--spacing-unit) * 2);
    background-color: var(--color-surface);
    padding: calc(var(--spacing-unit) * 4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-base);
    max-width: 420px;
    margin: 0 auto;
    }

    .login-form h1 {
    margin: 0 0 calc(var(--spacing-unit)) 0;
    font-size: 1.5rem;
    }

    .login-form label {
    font-size: 0.9rem;
    color: var(--color-text-muted);
    margin-bottom: calc(var(--spacing-unit) * -0.5);
    }

    .login-form input[type="text"],
    .login-form input[type="password"] {
    padding: calc(var(--spacing-unit) * 1.5);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-base);
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s;
    }

    .login-form input[type="text"]:focus,
    .login-form input[type="password"]:focus {
    border-color: var(--color-primary);
    }

    .checkbox-label {
    display: flex;
    align-items: center;
    gap: var(--spacing-unit);
    cursor: pointer;
    font-size: 0.95rem;
    }

    .login-form button {
    padding: calc(var(--spacing-unit) * 1.5);
    background-color: var(--color-primary);
    color: #fff;
    border: none;
    border-radius: var(--radius-base);
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
    }

    .login-form button:hover {
    background-color: var(--color-primary-dark);
    }

    /* === ШАГ 4: Карточка профиля (мобильная) === */
    .profile-card {
    display: flex;
    flex-direction: column;
    gap: calc(var(--spacing-unit) * 3);
    background-color: var(--color-surface);
    padding: calc(var(--spacing-unit) * 4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-base);
    }

    .profile-avatar {
    display: flex;
    justify-content: center;
    }

    .profile-avatar img {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--color-border);
    }

    .profile-fields {
    display: flex;
    flex-direction: column;
    gap: calc(var(--spacing-unit) * 2);
    }

    .profile-field {
    display: flex;
    flex-direction: column;
    padding-bottom: calc(var(--spacing-unit) * 2);
    border-bottom: 1px solid var(--color-border);
    }

    .profile-field:last-child {
    border-bottom: none;
    padding-bottom: 0;
    }

    .profile-field__label {
    font-size: 0.85rem;
    color: var(--color-text-muted);
    margin-bottom: calc(var(--spacing-unit) * 0.5);
    }

    .profile-field__value {
    font-size: 1rem;
    font-weight: 500;
    }

    /* === ШАГ 5: Адаптивность для экранов >= 600px === */
    @media (min-width: 600px) {
    .profile-card {
        flex-direction: row;
        align-items: center;
        gap: calc(var(--spacing-unit) * 5);
    }

    .profile-avatar {
        justify-content: flex-start;
    }

    .profile-fields {
        flex: 1;
    }
    }
    ```

    ---

    ## Как проверить

    1. Откройте `login.html` в браузере. На мобильной ширине (≤ 600px) форма будет выглядеть как узкая колонка с полями друг под другом.
    2. Откройте `profile.html`. По умолчанию карточка вертикальная: аватар сверху, поля снизу.
    3. В DevTools (F12 → иконка устройства) переключайтесь между экранами iPhone SE (~375px) и iPad (~768px). Начиная с 600px, аватар переместится влево, а поля — вправо.
    4. Проверьте работу `<label for>`: клик по подписи «Логин» или «Пароль» должен автоматически активировать соответствующий `<input>`.
    5. Попробуйте отправить пустую форму — браузер не даст этого сделать благодаря атрибуту `required`.

```
Напиши квадратный SVG missing avatar / placeholder
```

    Вот квадратный SVG-плейсхолдер аватара в минималистичном стиле (серый фон + силуэт пользователя). Использует `viewBox`, поэтому легко масштабируется до любого размера.

    ```html
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" aria-label="Аватар не загружен">
    <!-- Квадратный фон со скруглёнными углами -->
    <rect width="120" height="120" rx="8" fill="#e2e8f0"/>

    <!-- Силуэт головы -->
    <circle cx="60" cy="46" r="18" fill="#94a3b8"/>

    <!-- Силуэт плеч/тела -->
    <path d="M24 120 Q24 78 60 78 Q96 78 96 120 Z" fill="#94a3b8"/>
    </svg>
    ```

    ### Как использовать

    **В HTML (инлайн):**
    ```html
    <div class="profile-avatar">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" aria-label="Аватар">
        <rect width="120" height="120" rx="8" fill="#e2e8f0"/>
        <circle cx="60" cy="46" r="18" fill="#94a3b8"/>
        <path d="M24 120 Q24 78 60 78 Q96 78 96 120 Z" fill="#94a3b8"/>
    </svg>
    </div>
    ```

    **Как отдельный файл `images/avatar-placeholder.svg`:**
    Просто сохраните код выше в файл и подключайте через `<img src="images/avatar-placeholder.svg" alt="Аватар">`.

    ### Варианты стилей

    Если хотите сделать **круглый** аватар, замените `<rect>` на `<circle>`:
    ```html
    <circle cx="60" cy="60" r="60" fill="#e2e8f0"/>
    ```

    Если хотите более **контрастный** вариант (тёмный силуэт на светлом фоне с границей):
    ```html
    <rect width="120" height="120" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="60" cy="46" r="18" fill="#64748b"/>
    <path d="M24 120 Q24 78 60 78 Q96 78 96 120 Z" fill="#64748b"/>
    ```

    В вашем `style.css` можно добавить класс для управления размером:
    ```css
    .profile-avatar svg {
    width: 120px;
    height: 120px;
    border-radius: 50%; /* если хотите круглый */
    }
    ```

```
/* Сброс базовых стилей */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
}

:root {
  --color-primary: #2563eb;
  --color-primary-dark: #1d4ed8;
  --color-surface: #ffffff;
  --color-border: #d9dee3;
  --color-text-muted: #64748b;
  --color-text-inverted: #ffffff;
  --radius-base: 8px;
  --spacing-unit: 8px;
}

body {
  font-family: "Segoe UI", Roboto, Arial, sans-serif;
  color: #1f2933;
  background-color: #f5f7fa;
  line-height: 1.5;
}

a {
  color: var(--color-primary);
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: calc(var(--spacing-unit) * 2) calc(var(--spacing-unit) * 3);
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.app-header__logo {
  font-weight: 600;
  font-size: 1.1rem;
}

.app-main {
  max-width: 960px;
  margin: 0 auto;
  padding: calc(var(--spacing-unit) * 4) calc(var(--spacing-unit) * 3);
}

.app-footer {
  text-align: center;
  padding: calc(var(--spacing-unit) * 3);
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: calc(var(--spacing-unit) * 2);
  background-color: var(--color-surface);
  padding: calc(var(--spacing-unit) * 4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
  max-width: 420px;
  margin: 0 auto;
}

.login-form h1 {
  text-align: center;
  margin: 0;
  font-size: 1.5rem;
}

.login-form label {
  color: var(--color-text-muted);
}

.login-form input[type="text"],
.login-form input[type="password"] {
  padding: calc(var(--spacing-unit) * 1.5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
  transition: border-color 0.2s;
}

.login-form input[type="text"]:focus,
.login-form input[type="password"]:focus {
  border-color: var(--color-primary);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-unit);
  cursor: pointer;
  font-size: 0.95rem;
}

.checkbox-label input[type="checkbox"] {
  cursor: pointer;
}

.login-form button {
  padding: calc(var(--spacing-unit) * 1.5);
  background-color: var(--color-primary);
  color: var(--color-text-inverted);
  border: none;
  border-radius: var(--radius-base);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.login-form button:hover {
  background-color: var(--color-primary-dark);
}

.profile-card {
  display: flex;
  flex-direction: column;
  gap: calc(var(--spacing-unit) * 3);
  background-color: var(--color-surface);
  padding: calc(var(--spacing-unit) * 4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
}

.profile-avatar {
  display: flex;
  justify-content: center;
}

.profile-avatar img {
  width: 120px;
  height: 120px;
  border-radius: 10%;
  object-fit: cover;
  border: 2px solid var(--color-border);
}

.profile-fields {
  display: flex;
  flex-direction: column;
  gap: calc(var(--spacing-unit) * 2);
}

.profile-field {
  display: flex;
  flex-direction: column;
  padding-bottom: calc(var(--spacing-unit) * 2);
  border-bottom: 1px solid var(--color-border);
}

.profile-field:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.profile-field__label {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  margin-bottom: calc(var(--spacing-unit) * 0.5);
}

.profile-field__value {
  font-size: 1rem;
  font-weight: 500;
}

@media (min-width: 600px) {
  .profile-card {
    flex-direction: row;
    align-items: center;
    gap: calc(var(--spacing-unit) * 2);
  }

  .profile-avatar {
    justify-content: flex-start;
    align-self: flex-start;
  }

  .profile-fields {
    flex: 1;
  }
}
How to make it cleaner?
```

    Here's a refactored version. The visuals stay identical; the wins are: design tokens for *all* colors/spacing, de-duplicated "card" styles, fewer selector lists, and no "undo" rules.

    ```css
    /* ========== 1. Reset & design tokens ========== */

    *,
    *::before,
    *::after {
    box-sizing: border-box;
    }

    html,
    body {
    margin: 0;
    padding: 0;
    }

    :root {
    /* colors */
    --color-primary: #2563eb;
    --color-primary-dark: #1d4ed8;
    --color-surface: #ffffff;
    --color-background: #f5f7fa;
    --color-border: #d9dee3;
    --color-text: #1f2933;
    --color-text-muted: #64748b;
    --color-text-inverted: #ffffff;

    /* geometry: spacing scale derived from one unit */
    --spacing-unit: 8px;
    --space-1: var(--spacing-unit);
    --space-2: calc(var(--spacing-unit) * 2);
    --space-3: calc(var(--spacing-unit) * 3);
    --space-4: calc(var(--spacing-unit) * 4);
    --control-padding: calc(var(--spacing-unit) * 1.5);
    --radius-base: 8px;
    }

    /* ========== 2. Base elements ========== */

    body {
    font-family: "Segoe UI", Roboto, Arial, sans-serif;
    color: var(--color-text);
    background-color: var(--color-background);
    line-height: 1.5;
    }

    /* form controls inherit typography — no per-element font-size needed later */
    input,
    button {
    font: inherit;
    color: inherit;
    }

    a {
    color: var(--color-primary);
    }

    /* ========== 3. Page skeleton ========== */

    .app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-2) var(--space-3);
    background-color: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    }

    .app-header__logo {
    font-weight: 600;
    font-size: 1.1rem;
    }

    .app-main {
    max-width: 960px;
    margin: 0 auto;
    padding: var(--space-4) var(--space-3);
    }

    .app-footer {
    padding: var(--space-3);
    text-align: center;
    color: var(--color-text-muted);
    font-size: 0.9rem;
    }

    /* ========== 4. Shared "card" look ========== */

    .login-form,
    .profile-card {
    padding: var(--space-4);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-base);
    }

    /* ========== 5. Login form ========== */

    .login-form {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    max-width: 420px;
    margin: 0 auto;
    }

    .login-form h1 {
    margin: 0;
    text-align: center;
    font-size: 1.5rem;
    }

    .login-form label {
    color: var(--color-text-muted);
    }

    /* one selector for every text-like field */
    .login-form input:not([type="checkbox"]) {
    padding: var(--control-padding);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-base);
    transition: border-color 0.2s;
    }

    .login-form input:not([type="checkbox"]):focus {
    border-color: var(--color-primary);
    }

    .checkbox-label {
    display: flex;
    align-items: center;
    gap: var(--space-1);
    cursor: pointer;
    font-size: 0.95rem;
    }

    .checkbox-label input[type="checkbox"] {
    cursor: pointer;
    }

    .login-form button {
    padding: var(--control-padding);
    background-color: var(--color-primary);
    color: var(--color-text-inverted);
    border: none;
    border-radius: var(--radius-base);
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
    }

    .login-form button:hover {
    background-color: var(--color-primary-dark);
    }

    /* ========== 6. Profile card ========== */

    .profile-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    }

    .profile-avatar {
    display: flex;
    justify-content: center;
    }

    .profile-avatar img {
    width: 120px;
    height: 120px;
    object-fit: cover;
    border: 2px solid var(--color-border);
    border-radius: 10%;
    }

    .profile-fields {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    }

    .profile-field {
    display: flex;
    flex-direction: column;
    }

    /* divider on every field except the last — no override rule needed */
    .profile-field:not(:last-child) {
    padding-bottom: var(--space-2);
    border-bottom: 1px solid var(--color-border);
    }

    .profile-field__label {
    margin-bottom: calc(var(--space-1) / 2);
    font-size: 0.85rem;
    color: var(--color-text-muted);
    }

    .profile-field__value {
    font-weight: 500;
    }

    /* ========== 7. Responsive ========== */

    @media (min-width: 600px) {
    .profile-card {
        flex-direction: row;
        align-items: center;
        gap: var(--space-2);
    }

    .profile-avatar {
        justify-content: flex-start;
        align-self: flex-start;
    }

    .profile-fields {
        flex: 1;
    }
    }
    ```

    ### What got cleaner and why

    - **Tokens everywhere.** `#1f2933` and `#f5f7fa` became `--color-text` / `--color-background`; every `calc(var(--spacing-unit) * N)` became a named step (`--space-2`, `--space-3`, …). Changing the base unit now rescales the whole UI from one line.
    - **De-duplicated the card.** `.login-form` and `.profile-card` shared four declarations (padding, background, border, radius) — now declared once in a grouped rule; each component rule keeps only what's unique.
    - **One selector for text fields.** `input:not([type="checkbox"])` replaces the two-part `[type="text"], [type="password"]` list (and automatically covers future types like `email`).
    - **No undo rules.** `.profile-field:last-child { border-bottom: none; padding-bottom: 0; }` existed only to cancel the previous rule; `:not(:last-child)` expresses the intent directly.
    - **Font reset for controls.** `input, button { font: inherit }` lets you drop `font-size: 1rem` from the button and `.profile-field__value` (1rem is the default anyway).
    - **Section banners + consistent order** (tokens → base → skeleton → components → responsive), so the file reads top-down like the page itself.

    ### Optional next steps

    - Use `:focus-visible` instead of `:focus` for keyboard-only focus rings, and wrap transitions in `@media (prefers-reduced-motion: no-preference)`.
    - Run Prettier + Stylelint in CI to enforce formatting/property order automatically, so "clean" stays clean.
    - If the stylesheet keeps growing, split it into `base.css`, `layout.css`, `components.css` and link them in order.

Дальше ручная доработка.

#### Лог ответов на контрольные вопросы:

```
Ответьте письменно, в свободной форме, 2–4 предложения на каждый вопрос:
    1. В чём разница между <div> и семантическими тегами вроде <header> или <main>? Приведите пример, когда семантика реально помогает.
    2. Как связаны между собой <label> и <input>? Почему эта связь важна не только для удобства клика, но и для доступности.
    3. Что произойдёт, если у двух разных правил CSS одинаковая специфичность (например, два класса), но они заданы в разных местах файла? Какое правило победит?
    4. Чем принципиально отличается Flexbox от Grid? Приведите свой пример интерфейса, где лучше подойдёт Flexbox, и пример, где — Grid.

Материалы:
Семантическая разметка
Семантические теги
называют себя своим
именем
Помогают скринридерам
и поисковикам понять
структуру
Код легче читать и
поддерживать команде

Атрибуты и доступность
alt="…"
Текстовое описание изображения — читается скринридером, если
картинка не загрузилась
label + for/id
Связывает подпись с полем — клик по подписи ставит фокус в поле,
скринридер озвучивает подпись
aria-label
Описание элемента, когда видимого текста нет (например, у иконки-
кнопки)
required
Браузер не даст отправить форму без обязательного поля

Каскад и специфичность
Если несколько правил задают одно и то же свойство одному элементу, побеждает более специфичное. При равной специфичности —
то, что написано ниже в файле.

тег (p, div…)
.класс, [атрибут]
#id
inline style=""
Низший приоритет
Средний приоритет
Выше класса
Наивысшийприоритет

Ответь кратко на естественном, литературном русском языке.
```

```
1. Разница в том, что `<div>` — это анонимный контейнер: он лишь группирует содержимое для стилей и ничего не сообщает о его смысле, тогда как `<header>`, `<main>`, `<footer>` называют свою роль сами своим именем. Благодаря этому браузеры, поисковики и вспомогательные технологии понимают структуру страницы без подсказок. Реально семантика помогает, например, пользователям скринридеров: встретив `<main>`, человек может сразу перейти к основному содержимому — форме входа или карточке профиля — не прослушивая служебные блоки. Да и команде читать такую разметку проще: она читается как оглавление страницы.

2. Связь устанавливается через атрибут `for` у `<label>`, значение которого совпадает с `id` соответствующего `<input>` (либо вложением поля внутрь подписи). Тогда клик по тексту «Логин» ставит курсор в поле, что удобно на маленьких экранах и увеличивает зону нажатия. Но главное — доступность: получив фокус на поле, скринридер озвучивает связанную подпись, и незрячий пользователь понимает, что именно нужно ввести; без этой связи поле осталось бы для него безымянным «текстовым полем ввода». Эту же связь используют автозаполнение и другие вспомогательные инструменты.

3. При равной специфичности спор решает каскад: побеждает то правило, которое написано в файле ниже, — его значение свойства и применяется к элементу. Порядок важен именно по позиции, а не по «важности» места, поэтому осмысленные переопределения принято помещать в конец таблицы стилей, например внутрь медиа-запросов. Работает это при прочих равных: если у одного из правил выше специфичность или стоит `!important`, оно победит независимо от расположения.

4. Flexbox раскладывает элементы вдоль одной оси — строки или столбца — и хорош, когда размер содержимого диктует раскладку; Grid же работает сразу в двух измерениях, задавая сетку из строк и колонок, на пересечениях которой размещаются элементы. Flexbox идеально подходит, например, для шапки нашего кабинета: логотип слева, кнопка справа, а свободное место между ними распределяется автоматически. Grid лучше выбрать для галереи карточек предметов или дашборда с виджетами, где нужно одновременно выровнять и столбцы, и строки, сохранив строгий ритм сетки.
```

```
Перепиши ответы на вопросы проще
```

```
1. `<div>` — это просто пустая «коробка» для стилей, она ничего не говорит о содержимом. А `<header>`, `<main>` и подобные теги сами называют свою роль: шапка, основная часть страницы. Это помогает скринридерам: например, незрячий пользователь может сразу перейти к `<main>` с формой входа и не слушать всю страницу подряд.

2. `<label>` привязывается к `<input>` через атрибут `for`, в котором указан `id` поля. Тогда клик по надписи ставит курсор в поле — это удобно. Но главное: скринридер при фокусе на поле зачитывает эту надпись вслух. Без связи человек услышит просто «текстовое поле» и не поймёт, что туда вводить.

3. Если специфичность одинаковая, побеждает то правило, которое написано в файле ниже: браузер читает стили сверху вниз, и позднее правило перезаписывает раннее. Более специфичное правило побеждает только тогда, когда специфичности разные — например, `#id` перебьёт `.class` с любого места файла. А при равенстве решает именно порядок.

4. Flexbox раскладывает элементы в одну линию — вдоль строки или столбца. Grid задаёт сетку из строк и колонок сразу, как таблицу. Flexbox удобен для шапки: логотип слева, кнопка справа, место между ними делится само. Grid лучше для галереи карточек, где всё должно ровно стоять и по строкам, и по столбцам.
```
