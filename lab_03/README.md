# Лабораторная работа 3

Скриншот выполнения функций.

![Скриншот выполнения функций validateLogin, getGradesBySemester, getAverageGrade, getAverageGradeBySemester, getBestSubject](screenshots/console.webp)

## Контрольные вопросы

1. В чём разница между `let` и `const`? Приведите пример, когда обязательно нужен именно `let`.

`const` используется для констант, `let` — для изменяемых переменных. Например, `let` нужен для переменной счётчика и для переменной флага:

```js
let counter = 0;
counter += 1;

let isGood = false;
isGood = true;
```

2. Чем стрелочная функция отличается от обычной по записи? Перепишите одну свою функцию из лабораторной работы в другом стиле.

Стрелочные функции — короче и не переопределяют `this`, записываются как `const fun = (a) => a`, обычные же `function fun(a) { return a }`. Например, функция `getGradesBySemester` написанная в стрелочной записи:

```js
const getGradesBySemester = (grades, semester) => {
  return grades.filter((item) => item.semester === semester);
};
```

в обычной будет:

```js
function getGradesBySemester(grades, semester) {
  return grades.filter((item) => item.semester === semester);
}
```

3. Чем `map()` отличается от `filter()`? Приведите свой пример использования каждого метода на массиве `grades`.

`map()` - создаёт новый массив, каждый элемент которого результат переданной функции, `filter()` — создаёт новый массив из отфильтрованных предикатом значений.

Например:

```js
// [5, 4, 4]
console.log(grades.map((grade) => grade.grade));

// [ { subject: "Базы данных", semester: 3, grade: 4 }, { subject: "Операционные системы", semester: 2, grade: 4 } ]
console.log(grades.filter((grade) => grade.grade === 4));
```

4. Что выведет в консоль следующий код и почему: `console.log("5" === 5)`? А что выведет `console.log("5" == 5)`?

`console.log("5" === 5)` выведет `false`, так как оператор сравнения `===` сравнивает типы данных.
`console.log("5" == 5)` выведет `true`, так как оператор сравнения `==` приводит типы данных ("5" к 5).

### Использование ИИ

Запрос:

```
Лабораторная работа №3
Логика на чистом JavaScript: валидация и данные
Тема 4 · JavaScript: необходимый минимум · 2 академических часа
Цель работы
Написать на чистом JavaScript функцию проверки логина и пароля и набор функций для работы с массивом оценок студента — без изменения самой страницы (это будет на следующей лабораторной работе).
Что понадобится
    • Репозиторий курса с уже готовыми login.html и profile.html (лабораторная работа №2).
    • Редактор кода VS Code с расширением Live Server.
    • Вкладка Console в DevTools браузера — все результаты сегодня выводятся именно туда.
Порядок выполнения
Шаг 1. Новый файл app.js
В папке static-app создайте подпапку js (если её ещё нет) и в ней — файл app.js. Подключите его в конец <body> обеих страниц (login.html и profile.html) с атрибутом defer, чтобы скрипт выполнялся уже после того, как загрузится вся HTML-разметка:
<script src="js/app.js" defer></script>
Шаг 2. Функция валидации логина
В app.js напишите функцию validateLogin(login, password), которая работает по следующей логике:
    1. Если логин или пароль — пустая строка, вернуть текст "Заполните оба поля".
    2. Если логин равен "ivanov", а пароль — "student123" (используйте строгое сравнение ===), вернуть текст "Добро пожаловать!".
    3. В остальных случаях вернуть текст "Неверный логин или пароль".
Проверьте функцию, вызвав её несколько раз с разными аргументами через console.log — например:
console.log(validateLogin("", ""));
console.log(validateLogin("ivanov", "wrong"));
console.log(validateLogin("ivanov", "student123"));
Откройте login.html через Live Server, посмотрите вкладку Console в DevTools и убедитесь, что все три вызова выводят ожидаемый результат.
Шаг 3. Массив оценок
В том же файле app.js опишите массив объектов grades — по образцу данных из mock-server/db.json. Используйте свои реальные учебные предметы текущего семестра, например:
const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Операционные системы", semester: 2, grade: 4 },
];
Шаг 4. Функции для работы с оценками
Напишите две функции:
    • getGradesBySemester(grades, semester) — возвращает массив оценок только за указанный семестр (используйте grades.filter).
    • getAverageGrade(grades) — возвращает средний балл по всем оценкам массива (используйте grades.reduce и деление на grades.length).
Проверьте обе функции через console.log, передав им ваш массив grades.
Шаг 5. Проверка результата
Откройте вкладку Console в DevTools на странице login.html и убедитесь, что: все вызовы validateLogin выводят правильные сообщения; getGradesBySemester корректно отфильтровывает оценки нужного семестра; getAverageGrade выводит число, похожее на правду (например, 4.33, а не NaN или undefined). Если видите NaN — скорее всего, где-то опечатка в имени свойства объекта (grade вместо grades или наоборот).
Что сдать
    • Файл js/app.js с функциями validateLogin, getGradesBySemester и getAverageGrade.
    • Скриншот вкладки Console с результатами всех тестовых вызовов из шагов 2 и 4.

Домашнее задание
К теме 4 · JavaScript: необходимый минимум
1. Функция расчёта среднего балла по семестру
Если на лабораторной работе не успели — допишите функцию getAverageGradeBySemester(grades, semester), которая сначала отфильтровывает оценки нужного семестра (можно переиспользовать getGradesBySemester), а затем считает по ним средний балл.
2. Контрольные вопросы
Ответьте письменно, в свободной форме, 2–4 предложения на каждый вопрос:
    1. В чём разница между let и const? Приведите пример, когда обязательно нужен именно let.
    2. Чем стрелочная функция отличается от обычной по записи? Перепишите одну свою функцию из лабораторной работы в другом стиле (если писали как function — перепишите как стрелочную, и наоборот).
    3. Чем map() отличается от filter()? Приведите свой пример использования каждого метода на массиве grades.
    4. Что выведет в консоль следующий код и почему: console.log("5" === 5)? А что выведет console.log("5" == 5)?
3. Функция поиска предмета с максимальной оценкой
Напишите функцию getBestSubject(grades), которая возвращает объект предмета с самой высокой оценкой в массиве (можно использовать reduce или обычный перебор с сохранением текущего максимума — оба варианта допустимы). Проверьте функцию через console.log и приложите скриншот результата.

Помоги сделать, постарайся свести изменения к рациональному значению.
```

Ответ:

    Ниже — рациональный вариант: **не меняем сами страницы**, кроме подключения одного скрипта, и делаем всю логику только в `app.js`. Всё проверяется через вкладку **Console**.

    ---

    ## 1. Минимальные изменения в проекте

    ### 1.1. Создайте файл

    Создайте файл:

    ```text
    static-app/js/app.js
    ```

    ### 1.2. Подключите его в `login.html` и `profile.html`

    В конец `<body>` обеих страниц добавьте одну и ту же строку:

    ```html
    <script src="js/app.js" defer></script>
    ```

    Пример конца страницы:

    ```html
    <!-- Здесь ваш существующий контент страницы -->

    <script src="js/app.js" defer></script>
    </body>
    </html>
    ```

    Больше в `login.html` и `profile.html` пока ничего менять не нужно.

    ---

    ## 2. Содержимое файла `js/app.js`

    Можно скопировать целиком:

    ```javascript
    // Массив оценок студента.
    // Если нужно, замените предметы на свои реальные предметы текущего семестра.
    const grades = [
    { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
    { subject: "Базы данных", semester: 3, grade: 4 },
    { subject: "Операционные системы", semester: 2, grade: 4 },
    ];

    // Шаг 2. Функция валидации логина и пароля
    function validateLogin(login, password) {
    if (login === "" || password === "") {
        return "Заполните оба поля";
    }

    if (login === "ivanov" && password === "student123") {
        return "Добро пожаловать!";
    }

    return "Неверный логин или пароль";
    }

    // Шаг 4. Получение оценок за конкретный семестр
    function getGradesBySemester(grades, semester) {
    return grades.filter((item) => item.semester === semester);
    }

    // Шаг 4. Средний балл по всем оценкам
    function getAverageGrade(grades) {
    if (grades.length === 0) {
        return null;
    }

    return grades.reduce((sum, item) => sum + item.grade, 0) / grades.length;
    }

    // Домашнее задание 1.
    // Средний балл по конкретному семестру
    function getAverageGradeBySemester(grades, semester) {
    const semesterGrades = getGradesBySemester(grades, semester);

    if (semesterGrades.length === 0) {
        return null;
    }

    return getAverageGrade(semesterGrades);
    }

    // Домашнее задание 3.
    // Поиск предмета с максимальной оценкой
    function getBestSubject(grades) {
    if (grades.length === 0) {
        return null;
    }

    return grades.reduce((best, current) => {
        return current.grade > best.grade ? current : best;
    });
    }

    // Проверка результатов в консоли
    console.log(validateLogin("", ""));
    console.log(validateLogin("ivanov", "wrong"));
    console.log(validateLogin("ivanov", "student123"));

    console.log(getGradesBySemester(grades, 3));
    console.log(getAverageGrade(grades));

    console.log(getAverageGradeBySemester(grades, 3));
    console.log(getBestSubject(grades));
    ```

    ---

    ## 3. Что должно быть в консоли

    Откройте `login.html` через Live Server, затем откройте:

    ```text
    DevTools → Console
    ```

    Ожидаемый результат примерно такой:

    ```text
    Заполните оба поля
    Неверный логин или пароль
    Добро пожаловать!
    ```

    Дальше в консоли должно быть что-то вроде:

    ```text
    [
    { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
    { subject: "Базы данных", semester: 3, grade: 4 }
    ]
    4.333333333333333
    4.5
    { subject: "Проектирование интерфейсов", semester: 3, grade: 5 }
    ```

    Важно:

    - `getGradesBySemester(grades, 3)` должен вернуть только предметы за 3 семестр.
    - `getAverageGrade(grades)` должен вернуть число, например `4.333...`.
    - `getAverageGradeBySemester(grades, 3)` для примера выше вернёт `4.5`.
    - `getBestSubject(grades)` вернёт предмет с самой высокой оценкой.

    Если видите `NaN`, проверьте имена свойств в массиве `grades`:

    ```javascript
    grade
    ```

    а не:

    ```javascript
    grades
    ```

    ---

    ## 4. Домашнее задание: ответы на контрольные вопросы

    ### 4.1. В чём разница между `let` и `const`?

    `const` используется для объявления константы, то есть переменной, которую нельзя переназначить после присваивания. `let` используется для обычной переменной, значение которой можно менять.

    Пример, когда обязательно нужен `let`:

    ```javascript
    let counter = 0;

    counter = 1;
    ```

    Если объявить `counter` через `const`, вторая строка вызовет ошибку, потому что `const` запрещает переприсваивание.

    ---

    ### 4.2. Чем стрелочная функция отличается от обычной по записи?

    Стрелочная функция имеет более короткий синтаксис и записывается через `=>`. Кроме того, она не имеет собственного `this`, а берёт его из окружающего контекста.

    Пример обычной функции:

    ```javascript
    function getAverageGrade(grades) {
    return grades.reduce((sum, item) => sum + item.grade, 0) / grades.length;
    }
    ```

    Та же функция в стрелочном стиле:

    ```javascript
    const getAverageGrade = (grades) => {
    return grades.reduce((sum, item) => sum + item.grade, 0) / grades.length;
    };
    ```

    Если нужно использовать это в отчёте, можно сказать: «Я переписал функцию `getAverageGrade` из обычной формы в стрелочную».

    ---

    ### 4.3. Чем `map()` отличается от `filter()`?

    `map()` создаёт новый массив, преобразуя каждый элемент исходного массива по заданному правилу. Длина нового массива обычно равна длине исходного.

    `filter()` создаёт новый массив только из тех элементов, которые прошли проверку условием.

    Примеры на массиве `grades`:

    ```javascript
    const subjects = grades.map((item) => item.subject);

    console.log(subjects);
    ```

    Результат:

    ```javascript
    [
    "Проектирование интерфейсов",
    "Базы данных",
    "Операционные системы"
    ]
    ```

    А вот пример `filter()`:

    ```javascript
    const thirdSemester = grades.filter((item) => item.semester === 3);

    console.log(thirdSemester);
    ```

    Результат:

    ```javascript
    [
    { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
    { subject: "Базы данных", semester: 3, grade: 4 }
    ]
    ```

    То есть `map()` преобразует элементы, а `filter()` отбирает нужные элементы.

    ---

    ### 4.4. Что выведет код и почему?

    ```javascript
    console.log("5" === 5);
    ```

    Выведет:

    ```javascript
    false
    ```

    Потому что оператор `===` сравнивает не только значение, но и тип данных. Строка `"5"` и число `5` имеют разные типы, поэтому результат `false`.

    ```javascript
    console.log("5" == 5);
    ```

    Выведет:

    ```javascript
    true
    ```

    Потому что оператор `==` сравнивает значения с автоматическим приведением типов. В этом случае строка `"5"` приводится к числу `5`, поэтому значения считаются равными.

    ---

    ## 5. Что сдать

    Нужно сдать:

    1. Файл:

    ```text
    js/app.js
    ```

    2. Скриншот вкладки **Console**, где видно результаты вызовов:

    ```javascript
    validateLogin("", "");
    validateLogin("ivanov", "wrong");
    validateLogin("ivanov", "student123");

    getGradesBySemester(grades, 3);
    getAverageGrade(grades);
    getAverageGradeBySemester(grades, 3);
    getBestSubject(grades);
    ```

    Если преподаватель просит отдельно показать `getBestSubject`, то можно сделать скриншот последней строки консоли, где выводится объект предмета с максимальной оценкой.
