/**
 * Datatype Assignments
===============================

1. Identify the datatype
Create variables for the following values and identify their datatype:
- 25
- "JavaScript"
- true
- undefined
- null
- 123.45
- 12345678901234567890n
- Symbol("id")
Task: Print both the value and its datatype.

2. Create Variables of Different Datatypes
Create one variable for each of the following datatypes:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object
Print all variables

3. Predict the Output
Without running the code, predict the output:
console.log(typeof 100); 
console.log(typeof "100");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 100n);

Then execute the program and compare your answers.

4. Student Information
Create variables to store:
- Student name
- Student age
- Student percentage
- Whether the student has completed the course
- Student's grade
Use appropriate JavaScript datatypes.

5.Create two variables:
let userName;
let userEmail = null;
Print both values and their datatypes.
Then answer:
1. What is the difference between undefined and null?
2. What does typeof userName return?
3. What does typeof userEmail return?
4. Why is typeof null considered unusual in JavaScript?
 */

console.log("-----------Problem 1------------------");

let num = 25;
console.log(num);
console.log(typeof num);

let fname = "JavaScript"
console.log(fname);
console.log (typeof fname);

let isColor =true
console.log("My favorite color is Green?: "+isColor);
console.log(typeof isColor);

let mNumber;
console.log("My mobile number is?: ",mNumber);
console.log(typeof mNumber);

let lastName=null
console.log("My last name is?: ",+lastName);
console.log(typeof lastName);

let num1=123.45
console.log(num1);
console.log(typeof num1);

let num2=12345678901234567890n
console.log(num2);
console.log(typeof num2);

let sym = Symbol("id");
console.log("Value is:" ,sym);
console.log(typeof sym);

console.log("--------Problem 2--------");

let ename = "Bhima";//String
let enumber = 101;//Number
let isPresent= true;//Boolean
let email;//Undefined
let product=null;//Null
let emobile= 1234n;//BigInt
let dateSymbol = Symbol("date");//Symbol
let person={
    id:101,
    name:"bhima"
};//Object

console.log(ename);
console.log(enumber);
console.log(isPresent);
console.log(email);
console.log(product);
console.log(emobile);
console.log(dateSymbol);
console.log(person);

console.log("-------------Problem 3-----------")

console.log(typeof 100); //Number
console.log(typeof "100");//String
console.log(typeof true);//Boolean
console.log(typeof undefined);//Undefined
console.log(typeof null);//Object
console.log(typeof 100n);//BigInt

console.log("----------------Problem 4----------");

let sName = "Bhima";//string
let sAge = 38;//number
let spercentage = 95;//numer
let courseCompleted = true;//boolean
let sGrade = "A";//string

console.log(sName);
console.log(sAge);
console.log(spercentage);
console.log(courseCompleted);
console.log(sGrade);

console.log("----------------Problem 5----------");

let userName;
let userEmail = null;

console.log(userName);
console.log(typeof userName);
console.log(userEmail);
console.log(typeof userEmail);
