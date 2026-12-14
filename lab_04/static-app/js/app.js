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

const loginForm = document.querySelector(".login-form");

if (loginForm) {
  const loginInput = document.querySelector("#login");
  const passwordInput = document.querySelector("#pwd");
  const message = document.querySelector("#login-message");
  const togglePasswordButton = document.querySelector("#toggle-password");

  if (togglePasswordButton && passwordInput) {
    togglePasswordButton.addEventListener("click", () => {
      const isPasswordHidden = passwordInput.type === "password";

      passwordInput.type = isPasswordHidden ? "text" : "password";
      togglePasswordButton.textContent = isPasswordHidden
        ? "Скрыть"
        : "Показать";
      togglePasswordButton.setAttribute(
        "aria-label",
        isPasswordHidden ? "Скрыть пароль" : "Показать пароль",
      );
    });
  }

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

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const login = loginInput ? loginInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value.trim() : "";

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

    if (login !== "" && password !== "") {
      loginInput.classList.toggle("input--error", !isSuccess);
      passwordInput.classList.toggle("input--error", !isSuccess);
    }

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

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((button) => button.classList.remove("is-active"));
    tabPanels.forEach((panel) => panel.classList.add("is-hidden"));
    btn.classList.add("is-active");
    const targetPanel = document.querySelector(btn.dataset.target);
    if (targetPanel) {
      targetPanel.classList.remove("is-hidden");
    }
  });
});

const gradesList = document.querySelector("#grades-list");

if (gradesList) {
  grades.forEach((gradeItem) => {
    const item = document.createElement("li");
    item.textContent = `${gradeItem.subject} — ${gradeItem.grade}`;
    gradesList.appendChild(item);
  });
}
