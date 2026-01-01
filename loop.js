const age=20;
if (age>=18){
    console.log("You are Eligible to vote");
}

const username = "admin";
const password = "1234";
if (username == "admin") {
    if (password == "1234") {
        console.log("Login Successful");
    } else {
        console.log("Wrong Password");
    }
} else {
    console.log("Invalid User");
}

const marks = 78;
if (marks >= 90) {
    console.log("Grade: A+");
} else if (marks >= 80) {
    console.log("Grade: A");
} else if (marks >= 70) {
    console.log("Grade: B");
} else if (marks >= 60) {
    console.log("Grade: C");
} else {
    console.log("Grade: Fail");
}

const num = 25;
if (num >= 1 && num <= 10) {
    console.log("Number between 1 to 10");
} else if (num >= 11 && num <= 20) {
    console.log("Number between 11 to 20");
} else if (num >= 21 && num <= 30) {
    console.log("Number between 21 to 30");
} else {
    console.log("Number out of range");
}

const choice = 2;
switch (choice) {
    case 1:
        console.log("Add Operation");
        break;
    case 2:
        console.log("Update Operation");
        break;
    case 3:
        console.log("Delete Operation");
        break;
    default:
        console.log("Invalid Choice");
}

console.log("For Loop:");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

console.log("While Loop:");
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

console.log("Do While Loop:");
let j = 1;
do {
    console.log(j);
    j++;
} while (j <= 5);
