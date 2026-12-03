
// variables
let name = "Vritika";

let subject1 = 85;
let subject2 = 78;
let subject3 = 90;

// percentage
let total = subject1 + subject2 + subject3;
let percentage = total / 3;

console.log("Student Name: " + name);
console.log("Total Marks: " + total);
console.log("Percentage: " + percentage + "%");

//  grade
if (percentage >= 75) {
    console.log("Grade: A");
}
else if (percentage >= 60) {
    console.log("Grade: B");
}
else if (percentage >= 40) {
    console.log("Grade: C");
}
else {
    console.log("Grade: Fail");
}

//  scholarship 
if (percentage > 80 && subject1 > 60 && subject2 > 60 && subject3 > 60) {
    console.log("Eligible for scholarship");
}
else {
    console.log("Not eligible for scholarship");
}

//  sum
let sum = 0;

console.log("Even numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
        sum = sum + i;
    }
}

console.log("Sum of even numbers: " + sum);
