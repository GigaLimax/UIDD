# Лабораторная работа 4

Скриншоты входа

![Скриншот с пустыми полями подсвечеными красным](screenshots/login-none.webp)

![Скриншот с пустым полем пароля подсвеченым красным](screenshots/login-only-login.webp)

![Скриншот с пустым полем логина подсвеченым красным](screenshots/login-only-pass.webp)

![Скриншот с пустым полем логина подсвеченым красным и показаным паролем](screenshots/login-only-pass-visible.webp)

![Скриншот с успешным входом](screenshots/login-all-good.webp)

![Скриншот с неправильным логином или паролем](screenshots/login-invalid.webp)

Скриншоты личного кабинета

![Скриншот вкладки профиль](screenshots/profile-profile.webp)

![Скриншот вкладки оценки](screenshots/profile-grades.webp)

![Скриншот вкладки о себе](screenshots/profile-about.webp)

![Скриншот вкладки контактов](screenshots/profile-contacts.webp)

## Контрольные вопросы

1. Что произойдёт при отправке формы, если не вызвать event.preventDefault()? Проверьте на практике и опишите результат.

Если не вызвать event.preventDefault(), браузер выполнит стандартное действие формы: отправит запрос на сервер или перезагрузит страницу. В результате страница обновится, и JavaScript-сообщение под формой может не успеть отобразиться. На практике форма будет вести себя как обычная HTML-форма без динамической проверки, но на долю секунды успевает появится надпись.

2. Чем метод textContent отличается от innerHTML? В каком случае использование innerHTML может быть небезопасным?

textContent вставляет текст как обычный текст и не интерпретирует HTML-теги. innerHTML вставляет HTML-разметку и браузер её обрабатывает. Использование innerHTML опасно, если в него попадает пользовательский ввод, потому что злоумышленник может передать скрипт или вредоносный атрибут, что может привести к XSS-атаке.

3. Зачем использовать `classList.toggle("класс", условие)` с двумя аргументами вместо простого `toggle("класс")`?

Метод с двумя аргументами добавляет или удаляет класс значению условия: `true` — добавляет, `false` — убирает. Это удобно и уменьшает количество шаблонного кода с проверками/убирает необходимость писать такой метод самому, если состояние элемента напрямую зависит от результата проверки.

4. Опишите своими словами, зачем нужна вкладка «Оценки», реализованная через JS, а не как отдельная HTML-страница — в чём разница в пользовательском опыте?

Вкладка на JS даёт более быстрый и плавный пользовательский опыт: страница не перезагружается. Это делает приложение похожим на нативное. Отдельная HTML-страница потребовала бы полного перехода, повторной загрузки стилей и скриптов, а также могла бы сбросить текущее состояние интерфейса.

### Использование ИИ

Запрос:

    ```txt
    Лабораторная работа №4
    Страница оживает: DOM, события и вкладка «Оценки»
    Темы 5–6 · DOM + События и интерактивность · 2 академических часа
    Цель работы
    Подключить логику из прошлой лабораторной к реальной странице: заставить форму логина по-настоящему проверять данные без перезагрузки, и добавить на страницу профиля вкладки «Профиль» / «Оценки» с рендером данных из массива.
    Что понадобится
        • Репозиторий курса с готовыми login.html, profile.html и js/app.js (лабораторные работы №2 и №3).
        • Редактор кода VS Code с расширением Live Server.
        • Браузер с открытыми DevTools.
    Порядок выполнения
    Шаг 1. Подключаем форму логина к JavaScript
    В js/app.js, под уже существующей функцией validateLogin, найдите форму и элемент для сообщения, и подпишитесь на событие submit:
    const form = document.querySelector(".login-form");
    const message = document.querySelector("#login-message");

    form.addEventListener("submit", (event) => {
    event.preventDefault();
    const login = document.querySelector("#login").value;
    const password = document.querySelector("#pwd").value;
    message.textContent = validateLogin(login, password);
    });
    В login.html добавьте пустой элемент для сообщения сразу после формы, если его ещё нет:
    <p id="login-message"></p>
    Откройте login.html через Live Server и проверьте: при отправке формы с любыми данными страница не перезагружается, а под формой появляется текст ответа функции validateLogin.
    Шаг 2. Подсветка успеха и ошибки
    В css/style.css добавьте два класса:
    .message--success { color: #00A896; font-weight: bold; }
    .message--error { color: #D64545; font-weight: bold; }
    В app.js, внутри обработчика submit, после определения текста сообщения добавьте переключение классов:
    const isSuccess = login === "ivanov" && password === "student123";
    message.classList.toggle("message--success", isSuccess);
    message.classList.toggle("message--error", !isSuccess);
    Шаг 3. Вкладки «Профиль» и «Оценки»
    В profile.html добавьте панель навигации с двумя кнопками-вкладками и оберните существующую карточку профиля и новый пустой список оценок в отдельные блоки:
    <nav class="tabs">
    <button class="tab-button is-active" data-target="#tab-profile">Профиль</button>
    <button class="tab-button" data-target="#tab-grades">Оценки</button>
    </nav>

    <section id="tab-profile" class="tab-panel">
    <!-- существующая карточка профиля -->
    </section>

    <section id="tab-grades" class="tab-panel is-hidden">
    <ul id="grades-list"></ul>
    </section>
    В style.css добавьте класс .is-hidden (display: none) и стиль .tab-button.is-active, чтобы визуально выделить активную вкладку.
    Шаг 4. Логика переключения вкладок
    В app.js подключите переключение вкладок (можно в отдельном файле static-app/js/tabs.js или в том же app.js):
    const tabButtons = document.querySelectorAll(".tab-button");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        tabButtons.forEach((b) => b.classList.remove("is-active"));
        tabPanels.forEach((p) => p.classList.add("is-hidden"));
        btn.classList.add("is-active");
        document.querySelector(btn.dataset.target).classList.remove("is-hidden");
    });
    });
    Шаг 5. Рендер оценок в DOM
    Используя массив grades из прошлой лабораторной работы, заполните список #grades-list при загрузке страницы:
    const list = document.querySelector("#grades-list");

    grades.forEach((g) => {
    const item = document.createElement("li");
    item.textContent = `${g.subject} — ${g.grade}`;
    list.appendChild(item);
    });
    Откройте profile.html через Live Server и проверьте: вкладки переключаются без перезагрузки страницы, а во вкладке «Оценки» видны все предметы из вашего массива.
    Что сдать
        • Обновлённые файлы login.html, profile.html, style.css и app.js (или ссылку на репозиторий).
        • Скриншот login.html с сообщением об ошибке (неверные данные) и скриншот с успешным входом.
        • Скриншот вкладки «Оценки» с отрисованным списком.

    Домашнее задание
    К темам 5–6 · DOM + События и интерактивность
    1. Подсветка пустого поля
    Если на лабораторной работе не успели — добавьте в обработчик submit проверку: если поле логина или пароля пустое, добавлять этому полю CSS-класс .input--error (рамка красного цвета), а при успешном повторном вводе — убирать его через classList.remove.
    2. Контрольные вопросы
    Ответьте письменно, в свободной форме, 2–4 предложения на каждый вопрос:
        1. Что произойдёт при отправке формы, если не вызвать event.preventDefault()? Проверьте на практике и опишите результат.
        2. Чем метод textContent отличается от innerHTML? В каком случае использование innerHTML может быть небезопасным?
        3. Зачем использовать classList.toggle("класс", условие) с двумя аргументами вместо простого toggle("класс")?
        4. Опишите своими словами, зачем нужна вкладка «Оценки», реализованная через JS, а не как отдельная HTML-страница — в чём разница в пользовательском опыте?
    3. Третья демонстрационная вкладка
    Добавьте на страницу профиля третью вкладку по своему выбору (например, «О себе» с парой предложений или «Контакты» с продублированными данными из профиля) — она должна переключаться той же логикой, что уже написана, без копирования кода обработчика.
    ```

    Доп: можно просматривать пароль; если какое-то поле не заполнено, подсветить

    Помоги сделать, постарайся свести изменения к рациональному значению.

Ответ:

    Ниже — рациональный вариант выполнения: минимально добавляем только то, что нужно для лабораторной и ваших дополнений:

    - форма логина проверяется без перезагрузки страницы;
    - сообщения об успехе/ошибке подсвечиваются;
    - пустые поля подсвечиваются красной рамкой;
    - рядом с полем пароля есть кнопка «Показать/Скрыть»;
    - на странице профиля появляются вкладки «Профиль», «Оценки» и третья вкладка для домашнего задания, например «О себе»;
    - оценки выводятся из массива `grades` в DOM.

    Важный момент: в вашем текущем `app.js` уже написана проверка:

    ```js
    if (login === "ivanova" && password === "student123")
    ```

    Поэтому я оставляю логин `ivanova`. Если преподаватель требует именно `ivanov`, поменяйте только эту строку в `validateLogin`.

    Если файлы у вас лежат не рядом, а в папках `css/style.css` и `js/app.js`, поправьте пути в `link` и `script`.

    ---

    ## 1. Обновлённый `login.html`

    ```html
    <!DOCTYPE html>
    <html lang="ru">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Личный кабинет студента</title>
    <link rel="stylesheet" href="style.css">
    </head>
    <body>
    <header class="app-header">
        <span class="app-header__logo">Личный кабинет студента</span>
    </header>

    <main class="app-main">
        <form class="login-form">
        <h1>Вход</h1>

        <label for="login">Логин</label>
        <input
            id="login"
            name="login"
            type="text"
            autocomplete="username"
        >

        <label for="pwd">Пароль</label>

        <div class="password-control">
            <input
            id="pwd"
            name="password"
            type="password"
            autocomplete="current-password"
            >
            <button
            id="toggle-password"
            type="button"
            class="password-toggle"
            aria-label="Показать пароль"
            >
            Показать
            </button>
        </div>

        <label class="checkbox-label">
            <input type="checkbox" name="remember">
            Запомнить меня
        </label>

        <button type="submit">Войти</button>
        </form>

        <p id="login-message" aria-live="polite"></p>
    </main>

    <footer class="app-footer">
        © 2026 «Учебный проект»
    </footer>

    <script src="app.js" defer></script>
    </body>
    </html>
    ```

    Что здесь важно:

    - у полей есть `id="login"` и `id="pwd"`;
    - рядом с паролем есть кнопка `#toggle-password`;
    - после формы есть элемент `#login-message`;
    - подключён `app.js`.

    ---

    ## 2. Обновлённый `profile.html`

    ```html
    <!DOCTYPE html>
    <html lang="ru">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Личный кабинет</title>
    <link rel="stylesheet" href="style.css">
    </head>
    <body>
    <header class="app-header">
        <span class="app-header__logo">Личный кабинет</span>
    </header>

    <main class="app-main">
        <h1>Личный кабинет</h1>

        <nav class="tabs" aria-label="Разделы профиля">
        <button type="button" class="tab-button is-active" data-target="#tab-profile">
            Профиль
        </button>

        <button type="button" class="tab-button" data-target="#tab-grades">
            Оценки
        </button>

        <button type="button" class="tab-button" data-target="#tab-about">
            О себе
        </button>
        </nav>

        <section id="tab-profile" class="tab-panel">
        <div class="profile-card">
            <div class="profile-fields">
            <div class="profile-field">
                <span class="profile-field__label">ФИО</span>
                <span class="profile-field__value">Иванова Пётра Евгениевна</span>
            </div>

            <div class="profile-field">
                <span class="profile-field__label">Группа</span>
                <span class="profile-field__value">ИСТ-921</span>
            </div>

            <div class="profile-field">
                <span class="profile-field__label">Курс</span>
                <span class="profile-field__value">3</span>
            </div>

            <div class="profile-field">
                <span class="profile-field__label">Email</span>
                <span class="profile-field__value">ivanova@example.edu</span>
            </div>

            <div class="profile-field">
                <span class="profile-field__label">Телефон</span>
                <span class="profile-field__value">+7 900 000-00-00</span>
            </div>
            </div>
        </div>
        </section>

        <section id="tab-grades" class="tab-panel is-hidden">
        <div class="profile-card">
            <ul id="grades-list"></ul>
        </div>
        </section>

        <section id="tab-about" class="tab-panel is-hidden">
        <div class="profile-card">
            <p>
            Студентка 3 курса группы ИСТ-921.
            Интересуюсь веб-разработкой и проектированием интерфейсов.
            </p>
        </div>
        </section>
    </main>

    <footer class="app-footer">
        © 2026 «Учебный проект»
    </footer>

    <script src="app.js" defer></script>
    </body>
    </html>
    ```

    Что здесь важно:

    - добавлены вкладки;
    - активная вкладка имеет класс `is-active`;
    - панель, которая скрыта, имеет класс `is-hidden`;
    - для оценок есть пустой список `#grades-list`;
    - третья вкладка «О себе» добавлена для домашнего задания.

    ---

    ## 3. Что добавить в `style.css`

    Добавьте эти стили в конец вашего `style.css`.

    ```css
    /* Сообщение под формой логина */
    #login-message {
    max-width: 420px;
    margin: var(--space-2) auto 0;
    min-height: 1.5rem;
    text-align: center;
    }

    .message--success {
    color: #00A896;
    font-weight: bold;
    }

    .message--error {
    color: #D64545;
    font-weight: bold;
    }

    /* Подсветка пустого поля */
    .login-form input.input--error,
    .login-form input.input--error:focus {
    border-color: #D64545;
    }

    /* Показать/скрыть пароль */
    .password-control {
    position: relative;
    display: flex;
    align-items: center;
    }

    .password-control input {
    width: 100%;
    padding-right: calc(var(--space-4) * 2);
    }

    .password-toggle {
    position: absolute;
    right: var(--space-1);
    padding: var(--space-1);
    border: none;
    background: transparent;
    color: var(--color-primary);
    cursor: pointer;
    }

    /* Вкладки */
    .tabs {
    display: flex;
    gap: var(--space-2);
    margin-bottom: var(--space-3);
    }

    .tab-button {
    padding: var(--control-padding) var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-base);
    background-color: var(--color-surface);
    cursor: pointer;
    transition: background-color 0.2s, color 0.2s, border-color 0.2s;
    }

    .tab-button:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
    }

    .tab-button.is-active {
    background-color: var(--color-primary);
    border-color: var(--color-primary);
    color: var(--color-text-inverted);
    }

    .is-hidden {
    display: none;
    }

    /* Список оценок */
    #grades-list {
    margin: 0;
    padding-left: 1.2rem;
    display: grid;
    gap: var(--space-1);
    }

    /* Текст внутри карточки профиля */
    .profile-card p {
    margin: 0;
    }
    ```

    ---

    ## 4. Обновлённый `app.js`

    Можно заменить содержимое `app.js` целиком на этот вариант.

    ```js
    // Точка входа для JS-логики статического этапа проекта «Личный кабинет студента».
    //
    // Блок 3 (JavaScript: необходимый минимум): валидация формы логина,
    // работа с массивами/объектами данных.
    //
    // Блок 4 (DOM + события): обработка событий, ручное переключение «страниц»,
    // вывод оценок из JS-массива в DOM.

    const validateLogin = (login, password) => {
    if (login === "" || password === "") {
        return "Заполните оба поля";
    }

    if (login === "ivanova" && password === "student123") {
        return "Добро пожаловать!";
    }

    return "Неверный логин или пароль";
    };

    const grades = [
    { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
    { subject: "Базы данных", semester: 3, grade: 4 },
    { subject: "Операционные системы", semester: 2, grade: 4 },
    ];

    const getGradesBySemester = (grades, semester) => {
    return grades.filter((item) => item.semester === semester);
    };

    const getAverageGrade = (grades) => {
    if (grades.length === 0) {
        return null;
    }

    return grades.reduce((sum, item) => sum + item.grade, 0) / grades.length;
    };

    const getAverageGradeBySemester = (grades, semester) => {
    const semesterGrades = getGradesBySemester(grades, semester);

    if (semesterGrades.length === 0) {
        return null;
    }

    return getAverageGrade(semesterGrades);
    };

    const getBestSubject = (grades) => {
    if (grades.length === 0) {
        return null;
    }

    return grades.reduce((best, current) => {
        return current.grade > best.grade ? current : best;
    });
    };

    // ======================================================
    // DOM + события: страница входа
    // ======================================================

    const loginForm = document.querySelector(".login-form");

    if (loginForm) {
    const loginInput = document.querySelector("#login");
    const passwordInput = document.querySelector("#pwd");
    const message = document.querySelector("#login-message");
    const togglePasswordButton = document.querySelector("#toggle-password");

    // Показать/скрыть пароль
    if (togglePasswordButton && passwordInput) {
        togglePasswordButton.addEventListener("click", () => {
        const isPasswordHidden = passwordInput.type === "password";

        passwordInput.type = isPasswordHidden ? "text" : "password";
        togglePasswordButton.textContent = isPasswordHidden ? "Скрыть" : "Показать";
        togglePasswordButton.setAttribute(
            "aria-label",
            isPasswordHidden ? "Скрыть пароль" : "Показать пароль"
        );
        });
    }

    // Убираем красную рамку, если пользователь начал вводить текст
    const clearErrorOnInput = (input) => {
        if (!input) {
        return;
        }

        input.addEventListener("input", () => {
        if (input.value.trim() !== "") {
            input.classList.remove("input--error");
        }
        });
    };

    clearErrorOnInput(loginInput);
    clearErrorOnInput(passwordInput);

    // Обработка отправки формы
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const login = loginInput ? loginInput.value.trim() : "";
        const password = passwordInput ? passwordInput.value.trim() : "";

        // Подсветка пустых полей
        if (loginInput) {
        loginInput.classList.toggle("input--error", login === "");
        }

        if (passwordInput) {
        passwordInput.classList.toggle("input--error", password === "");
        }

        const result = validateLogin(login, password);
        const isSuccess = result === "Добро пожаловать!";

        if (message) {
        message.textContent = result;
        message.classList.toggle("message--success", isSuccess);
        message.classList.toggle("message--error", !isSuccess);
        }

        // Если вход успешный, снимаем подсветку ошибок
        if (isSuccess) {
        if (loginInput) {
            loginInput.classList.remove("input--error");
        }

        if (passwordInput) {
            passwordInput.classList.remove("input--error");
        }
        }
    });
    }

    // ======================================================
    // DOM + события: вкладки на странице профиля
    // ======================================================

    const tabButtons = document.querySelectorAll(".tab-button");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        // Убираем активное состояние у всех кнопок
        tabButtons.forEach((button) => button.classList.remove("is-active"));

        // Скрываем все панели
        tabPanels.forEach((panel) => panel.classList.add("is-hidden"));

        // Активируем нажатую кнопку
        btn.classList.add("is-active");

        // Показываем нужную панель
        const targetPanel = document.querySelector(btn.dataset.target);

        if (targetPanel) {
        targetPanel.classList.remove("is-hidden");
        }
    });
    });

    // ======================================================
    // DOM: вывод оценок в список
    // ======================================================

    const gradesList = document.querySelector("#grades-list");

    if (gradesList) {
    grades.forEach((gradeItem) => {
        const listItem = document.createElement("li");

        listItem.textContent = `${gradeItem.subject} — ${gradeItem.grade}`;

        gradesList.appendChild(listItem);
    });
    }
    ```

    ---

    ## 5. Почему код сделан именно так

    ### 1. Минимальные изменения

    Мы не переписываем всю логику, а добавляем только:

    - поиск элементов;
    - обработчик `submit`;
    - обработчик клика по кнопке «Показать пароль»;
    - переключение вкладок;
    - вывод оценок.

    ### 2. Проверка успешного входа без дублирования логина и пароля

    В методичке был такой вариант:

    ```js
    const isSuccess = login === "ivanov" && password === "student123";
    ```

    Но в вашем `validateLogin` уже есть проверка:

    ```js
    login === "ivanova" && password === "student123"
    ```

    Чтобы не хранить логин и пароль в двух местах, лучше делать так:

    ```js
    const result = validateLogin(login, password);
    const isSuccess = result === "Добро пожаловать!";
    ```

    Это безопаснее с точки зрения поддержки кода.

    ### 3. Подсветка пустых полей

    Используется:

    ```js
    input.classList.toggle("input--error", login === "");
    ```

    Если поле пустое, класс добавится.
    Если поле заполнено, класс уберётся.

    Дополнительно добавлен обработчик `input`, чтобы красная рамка исчезала, когда пользователь начал исправлять поле.

    ### 4. Третья вкладка

    Третья вкладка «О себе» работает через тот же обработчик:

    ```js
    document.querySelectorAll(".tab-button")
    ```

    Поэтому отдельный код под третью вкладку писать не нужно.

    ---

    ## 6. Ответы на контрольные вопросы

    ### 1. Что произойдёт при отправке формы, если не вызвать `event.preventDefault()`?

    Если не вызвать `event.preventDefault()`, браузер выполнит стандартное действие формы: отправит запрос на сервер или перезагрузит страницу. В результате страница обновится, и JavaScript-сообщение под формой может не успеть отобразиться. На практике форма будет вести себя как обычная HTML-форма без динамической проверки.

    ### 2. Чем `textContent` отличается от `innerHTML`? В каком случае использование `innerHTML` может быть небезопасным?

    `textContent` вставляет текст как обычный текст и не интерпретирует HTML-теги. `innerHTML` вставляет HTML-разметку и браузер её обрабатывает. Использование `innerHTML` опасно, если в него попадает пользовательский ввод, потому что злоумышленник может передать скрипт или вредоносный атрибут, что может привести к XSS-атаке.

    ### 3. Зачем использовать `classList.toggle("класс", условие)` с двумя аргументами вместо простого `toggle("класс")`?

    Вариант с двумя аргументами делает поведение предсказуемым: если условие `true`, класс добавляется, если `false` — удаляется. Это удобно, когда состояние элемента напрямую зависит от результата проверки. Без второго аргумента пришлось бы писать дополнительные `if`, чтобы контролировать, добавить класс или убрать.

    ### 4. Зачем нужна вкладка «Оценки», реализованная через JS, а не как отдельная HTML-страница?

    Вкладка на JS даёт более быстрый и плавный пользовательский опыт: страница не перезагружается, а меняется только видимая часть интерфейса. Это делает приложение похожим на интерактивный сервис. Отдельная HTML-страница потребовала бы полного перехода, повторной загрузки стилей и скриптов, а также могла бы сбросить текущее состояние интерфейса.

    ---

    ## 7. Что проверить перед сдачей

    Проверьте три сценария.

    ### Для `login.html`

    1. Оставить поля пустыми и нажать «Войти»:
    - страница не перезагружается;
    - появляется сообщение «Заполните оба поля»;
    - пустые поля подсвечиваются красной рамкой.

    2. Ввести неверный логин или пароль:
    - появляется сообщение «Неверный логин или пароль»;
    - сообщение красного цвета.

    3. Ввести правильные данные:
    - логин: `ivanova`;
    - пароль: `student123`;
    - появляется сообщение «Добро пожаловать!»;
    - сообщение зелёного цвета.

    4. Нажать «Показать»:
    - пароль становится видимым;
    - кнопка меняется на «Скрыть».

    ### Для `profile.html`

    1. Вкладка «Профиль» открыта по умолчанию.
    2. Кнопка «Оценки» показывает список оценок.
    3. Кнопка «Профиль» возвращает карточку профиля.
    4. Третья вкладка, например «О себе», тоже переключается без перезагрузки страницы.

    ---

    ## 8. Скриншоты для сдачи

    Нужно сделать три скриншота:

    1. `login.html` с ошибкой, например:
    - пустые поля;
    - или неверный логин/пароль.

    2. `login.html` с успешным входом:
    - сообщение «Добро пожаловать!» зелёного цвета.

    3. `profile.html` с открытой вкладкой «Оценки»:
    - виден список предметов и оценок.
