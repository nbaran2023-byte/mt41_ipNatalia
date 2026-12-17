// Спільний об'єкт для прототипного наслідування
function BaseEntity() {}

BaseEntity.prototype.addItem = function(list, item) {
    if (!list.includes(item)) {
        list.push(item);
        console.log(`${item} успішно додано.`);
    } else {
        console.log(`${item} вже є у списку.`);
    }
};

BaseEntity.prototype.showList = function(list) {
    console.log(list);
};

// Об'єкт Course
function Course(name) {
    this.name = name;
    this.students = [];
}

Course.prototype = Object.create(BaseEntity.prototype);
Course.prototype.constructor = Course;

Course.prototype.addStudent = function(student) {
    this.addItem(this.students, student.name);
};

// Об'єкт Teacher
function Teacher(name) {
    this.name = name;
    this.courses = [];
}

Teacher.prototype = Object.create(BaseEntity.prototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function(course) {
    this.addItem(this.courses, course.name);
};

// Об'єкт Student
function Student(name) {
    this.name = name;
    this.courses = [];
}

Student.prototype = Object.create(BaseEntity.prototype);
Student.prototype.constructor = Student;

Student.prototype.viewCourses = function() {
    console.log(`Курси студента ${this.name}:`);
    this.showList(this.courses);
};

Student.prototype.addCourse = function(course) {
    this.addItem(this.courses, course.name);
};

// Створення тестових об'єктів
const course1 = new Course("JavaScript");
const course2 = new Course("HTML та CSS");

const teacher1 = new Teacher("Іван Петренко");

const student1 = new Student("Наталія");
const student2 = new Student("Олександр");

// Додавання студентів до курсів
console.log("Додавання студентів до курсів:");

course1.addStudent(student1);
course1.addStudent(student2);
course2.addStudent(student1);

// Додавання курсів викладачу
console.log("Додавання курсів викладачу:");

teacher1.addCourse(course1);
teacher1.addCourse(course2);

// Додавання курсів студентам
student1.addCourse(course1);
student1.addCourse(course2);

student2.addCourse(course1);

// Перегляд результатів
console.log("Список студентів курсу JavaScript:");
course1.showList(course1.students);

console.log("Список студентів курсу HTML та CSS:");
course2.showList(course2.students);

console.log("Курси викладача:");
teacher1.showList(teacher1.courses);

// Перегляд курсів студентів
student1.viewCourses();
student2.viewCourses();

// Перевірка прототипного наслідування
console.log("Перевірка прототипного наслідування:");
console.log(course1 instanceof BaseEntity);
console.log(teacher1 instanceof BaseEntity);
console.log(student1 instanceof BaseEntity);

