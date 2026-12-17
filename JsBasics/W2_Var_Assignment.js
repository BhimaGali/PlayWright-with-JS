/**
 * Assignments On Variables
============================
Submission Guidelines
Write code for all questions.
Execute each program in VS Code or Node.js.
Write the expected output before executing the program.
Explain the reason behind every output.
Submit your assignment with JavaScript code and explanations.

Part 1: Predict the Output
For each program:
- Predict the output.
- Identify whether an error occurs.
- Explain the reason for the output.

Q1.
var a = 10;
var a = 20;
console.log(a);

Q2.
let a = 10;
a = 20;
console.log(a);


Q3.
const a = 10;
a = 20;
console.log(a);

Q4.
console.log(a);
var a = 100;


Q5.
console.log(a);
let a = 100;


Q6.
var x = 10;
if (true) {
    var x = 20;
}
console.log(x);


Q7.
let x = 10;

if (true) {
    let x = 20;
    console.log(x);
}
console.log(x);


Q8.
const user = {
    name: "Priyanka"
};

user.name = "Neha";
console.log(user.name);


Part 2: Understand Variable Scope

Q9. Identify the scope of each variable.
var a = 10;
let b = 20;
const c = 30;

function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}
display();
Identify which variables are:
- Global scope variables.
- Function scope variables.
- Block scope variables.

Q10.
let a = 100;
function test() {
    let a = 200;
    console.log(a);
}
test();
console.log(a);
Explain variable shadowing.

Q11.
function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a);
    console.log(b);
    console.log(c);
}
demo();
Identify which statements execute successfully and which produce errors.

Q12.
var x = 10;
function outer() {
    var y = 20;
    function inner() {
        var z = 30;
        console.log(x);
        console.log(y);
        console.log(z);
    }

    inner();
}

outer();

Part 3: Find the Error

Q13.Identify and correct the error.

javascript
let a = 10;
let a = 20;

console.log(a);


Q14. Identify and correct the error.

javascript
const name;
name = "Priyanka";

console.log(name);


Q15. Identify and correct the error.

javascript
{
    const age = 30;
}

console.log(age);


Q16.Identify and correct the error.
var x = 10;

function test() {
    let x = 20;
    var x = 30;
}

test();

===========================================

 */

console.log("----------Week2 Variables Assignment-----------");

console.log("-----Question 1------");

var a = 10;
var a = 20;
console.log(a);//Output 20 - because here var variable 'a' is redeclared to 20.

console.log("--------Question 2----------");
let a = 10;
a = 20;
console.log(a);//Output = 20. Because here let variable 'a' is reassigned to '20'.

console.log("--------Question 3----------");
const a = 10;
a = 20;
console.log(a);//output = TypeError: Assignment to constant variable. Because here const variable 'a' cannot be reassigned.

console.log("--------Question 4----------");

console.log(a);
var a = 100;
//output = undefined. This concept is called hoisting, where var is fully hoisted.

console.log("--------Question 5----------");

console.log(a);
let a = 100;
//output = ReferenceError: Cannot access 'a' before initialization. 
// here let is hoisted but let variable declare in TDZ (Temporal Dead Zone), that means if we
//call variable before declaration we will get reference error.

console.log("--------Question 6----------");

var x = 10;
if (true) {
    var x = 20;
}
console.log(x);
//output = 20. Basically var is global+function specific. Not block specific.
//variable x here is redeclared hence the output is 20.

console.log("--------Question 7----------");

let x = 10;

if (true) {
    let x = 20;
    console.log(x);//output = 20
}
console.log(x);// output = 10
//explaination: here variable type is 'let' which is global+block specific. Hence o/p is 20 & 10.

console.log("--------Question 8----------");

const user = {
    name: "Priyanka"
};

user.name = "Neha";
console.log(user.name);//output = Neha.
//explaination: As we know const is immutable where variable cannot be reassigned.
// But here we are creating an object where we are just chaning the object properties 
// from Priyanka to Neha. Hence the output is 'Neha'.

console.log("-------Part 2: Understanding Variables------");

console.log("--------Question 9----------");

var a = 10;
let b = 20;
const c = 30;

function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}
display();
//Identify which variables are:
// Global scope variables are a, b, c because these are declared in the js file, outside of function/block
//Function scope variables are d because this is declared within the function and it is var type
//Block scope variables are e,f because these are delcared within the block {()} and these are let & const

console.log("--------Question 10----------");

let a = 100;
function test() {
    let a = 200;
    console.log(a);//output = 200
}
test();
console.log(a);//output = 100
//Explain variable shadowing.
console.log(`Variable shadowing is a process, where the variable declared inside a function uses 
the same name as global variable. So in this case variable 'a' insides the function 
first prints 200 and once that finishes it is temporarily hide the global variable 'a'
with in that scope and prints 100`);

console.log("--------Question 11----------");

function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a);//output = 10
    console.log(b);//reference error
    console.log(c);//reference error
}
demo();
//Identify which statements execute successfully and which produce errors.
console.log(`output is a =10, b & c gives reference error. Because b & c are let & const variables
    which are gloabla+block specific, but we are priting them outside the block hence we 
    get reference error`);

console.log("--------Question 12----------");

var x = 10;//global
function outer() {
    var y = 20;//function/local
    function inner() {
        var z = 30;//function/local
        console.log(x);//output = 10
        console.log(y);//output = 20
        console.log(z);//output = 30
    }

    inner();
}

outer();
console.log(`Output will be 10 20 & 30. Because here variable type is var which is Global+function
    specific. vairable 'x' is global & 'y' & 'z' are function/local specific. All these 3 variables
    satsifies the var type features and hence prints 10 20 & 30 correctly without any error.
    And also this behavior is called as 'Lexical Scope' where an inner function
    can see its own variable, outer variable and global variable but outer function cannot see
    varaible declared inside the inner function`);

console.log("--------Part 3 - Identify & correct the error ----------");

console.log("---------Question 13--------");

let a = 10;
let a = 20;

console.log(a);//Redeclaration error. Identifier 'a' has already been declared
console.log(`Redelcaration error. Because here variable type is 'let' where redelaration is not
    allowed but reassignment is allowed`);

console.log("---------Question 13 corrected answer--------");

let a = 10;
a = 20;

console.log(a);//Output = 20
console.log(`As per 'let' varaible defination here we are reassigning the varaible 'a' from 
    10 to 20 which is correct. hence the output will be '20'`);

console.log("---------Question 14--------");

const name;
name = "Priyanka";

console.log(name);
console.log(`Output will be error which is'const' declarations must be initialized.`);

console.log("---------Question 14 correct answer--------");

const fname = "Priyanka";

console.log(fname);

console.log(`corrected output is 'Priyanaka' because here we declared the const name correctly`);

console.log("---------Question 15--------");

{
    const age = 30;
}
console.log(age);
console.log(`Output error is 'ReferenceError: age is not defined'`);

console.log("---------Question 15 Corrected Answer--------");

const age = 30;
console.log(age);
console.log(`removed the {} which will correct where age is defined as const and
    not prints age = 30 correctly`);

console.log("---------Question 16--------");

var x = 10;

function test() {
    let x = 20;
    var x = 30;
}

test();
console.log(x);
console.log(`output will be SyntaxError: Identifier 'x' has already been declared.
    JS doesnot allow a let varaible and var with the same variable name.`)

console.log("---------Question 16 corrected answer--------");

var x = 10;

function test() {
    //let x = 20;
    var x = 30;
}

test();
console.log(x);
console.log(`Here inside the function either of the variable statement needs to be removed.
    once it is removed it prints the output as '10'.`)