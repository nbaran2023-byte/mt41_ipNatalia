
console.log("===== СИСТЕМА УПРАВЛІННЯ КУРСАМИ =====");

// Спільний прототип
const Person = {
    showInfo() {
        console.log("Ім'я:", this.name);
    }
};

// 1. Об'єкт Course
function Course(title) {
    this.title = title;
    this.students = [];
}

Course.prototype = Object.create(Person);
Course.prototype.constructor = Course;

Course.prototype.addStudent = function(student) {
    this.students.push(student);
    console.log(student.name + " доданий до курсу " + this.title);
};

Course.prototype.showStudents = function() {
    console.log("Студенти курсу " + this.title + ":");
    this.students.forEach(student => {
        console.log("- " + student.name);
    });
};

// 2. Об'єкт Teacher
function Teacher(name) {
    this.name = name;
    this.courses = [];
}

Teacher.prototype = Object.create(Person);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function(course) {
    this.courses.push(course);
    console.log(this.name + " додав курс " + course.title);
};

Teacher.prototype.showCourses = function() {
    console.log("Курси викладача " + this.name + ":");
    this.courses.forEach(course => {
        console.log("- " + course.title);
    });
};

// 3. Об'єкт Student
function Student(name) {
    this.name = name;
    this.courses = [];
}

Student.prototype = Object.create(Person);
Student.prototype.constructor = Student;

Student.prototype.viewCourses = function() {
    console.log("Курси студента " + this.name + ":");

    if (this.courses.length === 0) {
        console.log("Студент ще не записаний на курси");
    } else {
        this.courses.forEach(course => {
            console.log("- " + course.title);
        });
    }
};

Student.prototype.addCourse = function(course) {
    this.courses.push(course);
    console.log(this.name + " записаний на курс " + course.title);
};

// 4. Створення тестових об'єктів

const course1 = new Course("JavaScript");
const course2 = new Course("HTML та CSS");

const teacher1 = new Teacher("Олександр");
const teacher2 = new Teacher("Марія");

const student1 = new Student("Анна");
const student2 = new Student("Іван");

// 5. Додавання курсів викладачам

teacher1.addCourse(course1);
teacher2.addCourse(course2);

// 6. Додавання студентів до курсів

course1.addStudent(student1);
course1.addStudent(student2);

course2.addStudent(student1);

// 7. Запис студентів на курси

student1.addCourse(course1);
student1.addCourse(course2);

student2.addCourse(course1);

// 8. Демонстрація роботи методів

console.log("\n===== ІНФОРМАЦІЯ ПРО ВИКЛАДАЧІВ =====");

teacher1.showInfo();
teacher1.showCourses();

teacher2.showInfo();
teacher2.showCourses();

console.log("\n===== ІНФОРМАЦІЯ ПРО СТУДЕНТІВ =====");

student1.showInfo();
student1.viewCourses();

student2.showInfo();
student2.viewCourses();

console.log("\n===== СПИСКИ СТУДЕНТІВ НА КУРСАХ =====");

course1.showStudents();
course2.showStudents();

console.log("\n===== ПЕРЕВІРКА ПРОТОТИПНОГО НАСЛІДУВАННЯ =====");

console.log(
    "Чи успадковує Student прототип Person:",
    Object.getPrototypeOf(Student.prototype) === Person
);

console.log(
    "Чи успадковує Teacher прототип Person:",
    Object.getPrototypeOf(Teacher.prototype) === Person
);

console.log(
    "Чи успадковує Course прототип Person:",
    Object.getPrototypeOf(Course.prototype) === Person
);

console.log("===== КІНЕЦЬ ПРОГРАМИ =====");
