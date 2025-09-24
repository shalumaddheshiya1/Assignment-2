// Question 1 - wAJSP to display 'hello, World!' on the console.

console.log("Hello, world!");

// Question 2 - WAJSP to add two numbers and display the result.

let a = 5;
let b = 2;
sum = a + b;
console.log(`sum of a and b is: ${sum}`);

// Question 3 - WAJSP to check whether a number is even or odd.

let n = 6;
if(n%2==0){
    console.log("even");
} else {
    console.log("odd");
}

//Question 4 - WAJSP to find the largest of two number.

let s = 5, d = 8;
if ( s > d) {
    console.log(a);
} else {
    console.log(d);
}

// Question 5 - WAJSP to swap two number using a temporary variable.

let num = 3;
console.log(num * num)



// PART B 

//Question 6 - WAJSP to calculate the factorial of a number using a loop.

let c = 2, f = 5;
let temp = c;
c = f;
f = temp;
console.log("c =",c, "f =",f );

//Question 7 - WAJSP to calculate the factorial of a number using a loop.

let nums = 5;
let fact = 1;

for (let i = 1; i <= nums; i++) {
    fact *= i; 
}
console.log(`Factorial of ${nums} is ${fact}`);

let numbers = 5;
let facts = 1;
let i = 1;
 
while(i <= numbers) {
    facts *= i;
    i++;
}

console.log(`factorial of ${numbers} is ${facts}`);

// Question 8 - WAJSP to print the multiplication table of a given number.


let m = 3;
for (let k = 1; k <= 10; k++) {
    console.log(`${m} X ${k} = ${m * k}`);
}

// Question 9 - Write a JS program to reverse a number (e.g. 123 -> 321).

function reverseNumber( num) {
    let reversed = 0;
    while(num !== 0) {
        let digit = num % 10;
        reversed = reversed * 10 + digit;
        num = Math.floor(num/10);
    }
    return reversed;
}
let number = 123;
console.log("Given Number:", number );
console.log("Reverse Number:", reverseNumber(number) );

// Question 10 - Write a JS program to check whether a year is a leap year or not.

function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return true;  
    } else {
        return false; 
    }
}

let year = 2024;

if (isLeapYear(year)) {
    console.log(year + " is a leap year.");
} else {
    console.log(year + " is not a leap year.");
}

