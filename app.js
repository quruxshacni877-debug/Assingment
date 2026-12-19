// let student = {
//     name: "Ali",
//     age: 20,
//     major: "Computer Science",
//     grade: "A"
// };

// console.log(student);
// Q2. Car Object – Dot Notation

// javascript
// let car = {
//     brand: "Toyota",
//     model: "Corolla",
//     color: "Blue",
//     year: 2023
// };

// console.log(car.brand);
// console.log(car.model);
// Q3. Book Object – Bracket Notation

// javascript
// let book = {
//     title: "The Great Gatsby",
//     author: "F. Scott Fitzgerald",
//     pages: 180,
//     genre: "Fiction"
// };

// console.log(book["title"]);
// console.log(book["author"]);
// Q4. Change Object Properties

// javascript
// let student = {
//     name: "Ali",
//     age: 20,
//     major: "Computer Science",
//     grade: "B"
// };

// student.age = 21;
// student.grade = "A";

// console.log(student);
// Q5. Change City – Bracket Notation

// javascript
// let customer = {
//     name: "Hodan",
//     phone: "0612345678",
//     city: "Mogadishu"
// };

// customer["city"] = "Hargeisa";

// console.log(customer);
// Q6. Add New Properties

// javascript
// let student = {
//     name: "Amina",
//     major: "Data Science"
// };

// student.nationality = "Somali";
// student["phoneNumber"] = "0615555555";

// console.log(student);
// Q7. Object Method – greet()

// javascript
// let student = {
//     name: "Ahmed",
//     age: 22,
//     major: "Information Technology",

//     greet: function() {
//         console.log("Hello, my name is " + this.name);
//     }
// };

// student.greet();
// Q8. showBalance() Method

// javascript
// let bankAccount = {
//     holderName: "Mohamed",
//     balance: 2500,

//     showBalance: function() {
//         console.log(this.holderName);
//         console.log(this.balance);
//     }
// };

// bankAccount.showBalance();
// Q9. calculateTotal() Method

// javascript
// let product = {
//     name: "Laptop",
//     price: 750,
//     quantity: 10,

//     calculateTotal: function() {
//         return this.price * this.quantity;
//     }
// };

// console.log(product.calculateTotal());
// Q10. for...in Loop

// javascript
// let employee = {
//     name: "Fatima",
//     position: "Developer",
//     department: "IT",
//     salary: 900
// };

// for (let key in employee) {
//     console.log(key, employee[key]);
// }
// Q11. Object.keys()

// javascript
// let student = {
//     name: "Hassan",
//     age: 21,
//     major: "Computer Science",
//     grade: "A"
// };

// console.log(Object.keys(student));
// Q12. Object.values()

// javascript
// let student = {
//     name: "Maryan",
//     age: 20,
//     major: "Data Science",
//     grade: "B"
// };

// console.log(Object.values(student));
// Q13. Object.entries()

// javascript
// let product = {
//     name: "Phone",
//     price: 350,
//     category: "Electronics",
//     stock: 20
// };

// console.log(Object.entries(product));
// Q14. Object with Array

// javascript
// let student = {
//     name: "Ahmed",
//     age: 21,
//     major: "Computer Science",
//     courses: ["JavaScript", "Python", "SQL"]
// };

// console.log(student.name);
// console.log(student.courses);
// Q15. Employee with Skills

// javascript
// let employee = {
//     name: "Hodan",
//     position: "Data Analyst",
//     skills: ["Python", "SQL", "Excel", "Power BI"]
// };

// console.log(employee.name);
// console.log(employee.skills);
// Q16. Restaurant Object

// javascript
// let restaurant = {
//     name: "Hodan Restaurant",
//     location: "Mogadishu",
//     menu: ["Rice", "Pasta", "Chicken", "Fish"]
// };

// console.log(restaurant.name);
// console.log(restaurant.menu[0]);
// console.log(restaurant.menu[3]);
// Q17. Add and Change Array Items

// javascript
// let student = {
//     name: "Amina",
//     courses: ["Statistics", "Python", "Machine Learning", "Database"]
// };

// student.courses.push("NLP");
// student.courses[3] = "SQL";

// console.log(student);
// Q18. Nested Object – Address

// javascript
// let student = {
//     name: "Abdullahi",
//     address: {
//         city: "Mogadishu",
//         district: "Hodan",
//         street: "Makaar"
//     }
// };

// console.log(student.name);
// console.log(student.address.city);
// Q19. Nested Object – Account

// javascript
// let customer = {
//     name: "Khadra",
//     account: {
//         accountNumber: "ACC5001",
//         accountType: "Savings",
//         balance: 3200
//     }
// };

// console.log(customer.name);
// console.log(customer.account.balance);
// Q20. Change Nested Phone Number

// javascript
// let employee = {
//     name: "Hassan",
//     position: "IT Manager",
//     contact: {
//         phone: "0611122334",
//         email: "hassan@company.com"
//     }
// };

// employee.contact.phone = "0619999999";

// console.log(employee.contact);
// Q21. Object with Array and Nested Object

// javascript
// let student = {
//     name: "Mohamed",
//     studentId: "S001",
//     courses: ["JavaScript", "Database", "Networking"],
//     address: {
//         city: "Mogadishu",
//         district: "Wadajir"
//     }
// };

// console.log(student.name);
// console.log(student.courses[1]);
// console.log(student.address.city);
// Q22. Product with Features and Supplier

// javascript
// let product = {
//     name: "Laptop",
//     price: 900,
//     features: ["8GB RAM", "256GB SSD", "Core i5"],
//     supplier: {
//         name: "SomTech",
//         country: "Somalia"
//     }
// };

// console.log(product.name);
// console.log(product.features);
// console.log(product.supplier.name);
// Q23. Constructor Function

// javascript
// function Student(name, age, major) {
//     this.name = name;
//     this.age = age;
//     this.major = major;
// }

// let student1 = new Student("Ali", 20, "Computer Science");

// let student2 = new Student("Amina", 22, "Data Science");

// console.log(student1);
// console.log(student2);
// Q24. Car Class

// javascript
// class Car {
//     constructor(brand, year) {
//         this.brand = brand;
//         this.year = year;
//     }

//     showInfo() {
//         console.log(this.brand);
//         console.log(this.year);
//     }
// }

// let car1 = new Car("Toyota", 2022);
// let car2 = new Car("BMW", 2024);

// car1.showInfo();
// car2.showInfo();
// Q25. JSON.parse() and JSON.stringify()

// javascript
// let studentJSON = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

// let student = JSON.parse(studentJSON);

// console.log(student.name);
// console.log(student.courses);

// student.university = "Jamhuriya University";

// let updatedJSON = JSON.stringify(student);

// console.log(updatedJSON);
