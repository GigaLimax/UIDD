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
}

const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Операционные системы", semester: 2, grade: 4 },
];

const getGradesBySemester = (grades, semester) => {
  return grades.filter((item) => item.semester === semester);
}

const getAverageGrade = (grades) => {
  if (grades.length === 0) {
    return null;
  }

  return grades.reduce((sum, item) => sum + item.grade, 0) / grades.length;
}

const getAverageGradeBySemester = (grades, semester) => {
  const semesterGrades = getGradesBySemester(grades, semester);

  if (semesterGrades.length === 0) {
    return null;
  }

  return getAverageGrade(semesterGrades);
}

const getBestSubject = (grades) => {
  if (grades.length === 0) {
    return null;
  }

  return grades.reduce((best, current) => {
    return current.grade > best.grade ? current : best;
  });
}
