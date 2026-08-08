// Task 1 - Student Registration(Variables + Objects)

let Student = {
    name : "Gouthami",
    age : 24,
    department : "ECE",
    courseFee : 40000,
};

console.log("Student Name :", Student.name);
console.log("Age :", Student.age);
console.log("Department :", Student.department);
console.log("Course Fee :", Student.courseFee);

if(Student.age >= 18){
    console.log("Eligible");
}else {
    console.log("Not Eligible");
}


// Task 2 - Employee Salary

function calculateSalary(basicSalary, bonus, deduction ) {
    let totalSalary = basicSalary + bonus - deduction;
    console.log("Total salary :", totalSalary);
}

calculateSalary(30000, 5000, 2000);


// Task 3 - Shopping Cart

let cart = ["Laptop", "Mouse", "Keyboard", "Headphone"]

cart.push("Watch");
cart.pop();

console.log("Total Products :", cart.length);
console.log("First Product :", cart[0]);
console.log("Last Product :", cart[cart.length-1]);


// Task 4 - Login Validation

let username = "admin";
let password = "12345";

if(username === "admin" && password === "12345") {
    console.log("Login Success");
} else {
    console.log("Invalid Username or Password");
}


// Task 5 - Movie Ticket Booking

let age = 24;

let result = age >= 18 ? "Eligible" : "Not Eligible";

console.log(result);


// Task 6 - Employee Search

let employee = [
    { name: "Arun", salary: 25000 },
    { name: "Kavin", salary: 40000 },
    { name: "Ravi", salary: 55000 },
];

let empFind = employee.find((c)=>{
    return c.name === "Kavin"
})

console.log(empFind);


// Task 7 - Product Filter

let products = [
    { name: "Phone", price: 1000 },
    { name: "Watch", price: 500 },
    { name: "Hearphone", price: 400},
    { name: "Shoe", price: 800},
];

let newProduct = products.filter((c)=>{
    return c.price <= 500
})

console.log(newProduct);


// Task 8 - Student Marks

let marks = [45, 56, 67, 89];

let newMarks = marks.map(marks => marks + 5);

console.log(newMarks);


// Task 9 - Attendance Checker

let scores = [90, 85, 70, 65];

let newScores = scores.every((c) => {
    return c % 50 > 0
})

console.log(newScores);


// Task 10 - OTP Generator

let otp = Math.floor(20000 + Math.random() * 800000);

console.log("OTP :", otp);


// Task 11 - Password Strength Checker

let password1 = "Abc@1234";

let strong = 
password1.length >=8 && /[A-Z]/. test(password1) && /[0-9]/. test(password1) && /[!@#$%^&*]/. test(password1);

console.log(strong ? "Strong Password" : "Weak Password");


// Task 12 - Product Search

let items = ["Laptop", "Mobile", "Watch", "Camera"];

let Search = items.includes("Mobile");
console.log(Search);

console.log(Search ? "Available" : "Not Available");


// Task 13 - Current Digital Clock

setInterval(() => {
     let time = new Date();

    console.log(time.toLocaleTimeString());
}, 1000);


// Task 14 - Countdown Timer

let count = 10;

let timer = setInterval(() => {
    console.log(count);

    count--;

    if (count < 0) {
        clearInterval(timer);
    }
}, 1000);


// Task 15 - Fake API Product Viewer(Fetch API)


fetch("https://fakestoreapi.com/products")
     .then(response => response.json())
     .then(products => {
        products.forEach(product =>{
            console.log("Title :", product.title);
            console.log("Price :", product.price);
        });
     });

 // Task 16 - Employee Dashboard

 let employees = [40000, 50000, 30000];

 totalSalary = employees.reduce(function (sum, salary) {
    return sum + salary;
 }, 0);

 console.log("Total :", totalSalary);
 console.log("Average :", totalSalary / employees.length);
 console.log("Highest :", Math.max(...employees));
 

 // Tak 17 - Food Order

 let food = ["Pizza", "Burger", "Shawarma", "Fires"];

food.push("Momos");
food.pop();

console.log(food);
console.log("Total Items :", food.length);
console.log("Bill :", food.length * 100);


// Task 18 - Bank Account

let balance = 10000;

function deposit(amount) {
    balance = balance + amount;
}

function withdrawal(amount) {
   balance = balance - amount; 
}

deposit(5000);
withdrawal(2000);
console.log("Total Balance :", balance);


// Task 19 - To-Do List

let task = ["Learn JS", "Practice JS"];

task.push("Project");
task[1] = "Practice Coding";
task.splice(0, 1);

console.log("All Tasks:", task);
console.clear();


// Task 20 - Mini E-Commerce Product Management

let products1 = [
    {
        name: "Laptop",
        price: "50000",
        category: "Electronics",
        stock: 50
    },
    {
        name: "Watch",
        price: "5000",
        category: "Fashion",
        stock: 30
    },
]

//Add Product

products1.push({
    name: "Hand Bag",
    price: "10000",
    category: "Fashion",
    stock: 10
});

console.log("Products :", products1);


// Search Product

let newProducts1 = products1.find((c) => {
    return c. name === "Watch"
})
console.log(newProducts1);


// Filter By Category

let newProducts2 = products1.filter((c) => {
    return c. category === "Fashion"
})
console.log(newProducts2);


// Total Stock

let totalstock = products1.reduce((sum, c) =>{
    return sum + c.stock
}, 0);
console.log("Total Stock :", totalstock);


// Total Inventory Value

let inventoryValue = products1.reduce((sum, c) =>{
    return sum + c.price * c.stock
}, 0);
console.log("Inventory Value :", inventoryValue);