/*
Variable
============
- Variable is name of storage location where we can store data
- In Js we use 3 keywords to declare variable

1.var(Older Js/not recommended) 
Modern Javascript
2.let (mutable data)
3.const (Immutable data)

Syntax
==========
keyword variableName=value

Example
===========
let age=25;
const fname="Priyanka";

Datatypes
================
- Type of data define by data types
- Js is Dynamically type language and that is a reason we never use datatype
to declare data for variable

Two Types
==========
1.Primitive Datatypes(Value based)
2.Non primitive Datatypes( referenced based/address)

1.Primitive
============
1.number
2.string
3.boolean
4.undefined
5.null

Added after ES6 version
6.bigInt (NA Automation)
7.Symbol (NA Automation)

2.NonPrimitive
============
 Object
 Array
 Class

 typeof operator
 =====================
 - To understand what type of data store into variable
 we use typeof operator in Js



*/

console.log("-------------Number type------------");
/*
Any numerical data like positive integer or negative integer or decimal digit number
we store as number type

8byte as per number/Js Engine
*/

let num1=100;
console.log(num1);//100
console.log(typeof num1);//number


let salary=89.77;
console.log("Salary is: "+salary);
console.log(typeof salary);//number


let temperature=-8;
console.log("Temparature is :",temperature);
console.log(typeof temperature);//number

//Dynamic behaviour:comment
console.log(num1);//100
num1="Jay";
console.log(num1);//Jay
console.log(typeof num1);//string

console.log("---------Boolean Type--------");
/*
boolean means true/false value

*/

let isActive=true;
console.log("All Participants are active?: "+isActive);
console.log(typeof isActive);//boolean

let isEmployed=false;
console.log("Is user employed?: "+isEmployed);
console.log(typeof isEmployed);//boolean

console.log("---------string Type--------");
/*
String
=============
-collection of characters is called string
- In Js string we use for two purpose
    1.string is primitive data type
    2.string is used as Object

Ways to declare any string
=============================
1.single quoat 'Hello'
2.double quoat "Hello"
3.Template string (Added ES6) backtick `Hello`

Note:
In Javascript we dont have char type to store single character
Everything will be just string 


*/


let fname="Mitali";
console.log("First name is: "+fname);
console.log(typeof fname);//string


let email='mitali@gmail.com';
console.log("Email id is: "+email);
console.log(typeof email);//string


let location=`Us`;
console.log("Location is: ",location);
console.log(typeof location);//string

let ch='p';
console.log(ch);//p
console.log(typeof ch);//string


//template string usecase: API payload
const profile=`My name is Priyanka,I have completed masters in Computers and 
Having over 18+ years
experience in IT 
and I am ISTQB certified!`;

console.log(profile);
console.log(typeof profile);

let cYear=2026;

let jsonPayload=`{
  "name": "Apple MacBook Pro 16",
  "data": {
    "year":${cYear},
    "price": 1849.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB"
  }
}`

console.log(jsonPayload);
console.log(typeof jsonPayload);//string


//How to read data from external variable

//for string with ""or ''
let currentYear=2026;
console.log("Current year is: "+currentYear);//Current year is: 2026
console.log("current year is: ",currentYear);//current year is:  2026

//read this data into template string: Syntax: ${variablename}
console.log(`Current year is: ${currentYear}`);//Current year is: 2026

console.log("---------undefined Type--------");
/*
Undefined
=============
- If variable declare without any intialization then value of variable and type of varibale
will be undefined
- In Js default values are not there
*/

let age;
console.log("Age is: "+age);//Age is: undefined
console.log(typeof age);//undefined

console.log("---------null Type--------");
/*
null
==========
null means data which is not known or sometimes we can specify data intentionally null

Interview-ready statement 
===============================
"null is a primitive value, but typeof null returns "object" because of a 
historical legacy behavior." 
typeof null returns "object" because of a historical bug in JavaScript's 
original implementation. Although null is a primitive value, this behavior 
was retained for backward compatibility, so it is now considered a legacy 
behavior of the language. 
*/

let userAddress=null;
console.log("User address is: "+userAddress);//null
console.log(typeof userAddress);//object

console.log("------------bigInt-------");
/*
 BigInt is a primitive data type used to represent integers larger 
than the safe integer range of Number.
*/
let num=687687090678789809078999;
console.log(num);
console.log(typeof num);

//bigInt: for bigint number use n as suffix value
let bigNumber=687687090678789809078999n;
console.log(bigNumber);
console.log(typeof bigNumber);//bigint

console.log(Number.MAX_SAFE_INTEGER);//9007199254740991
let maxSafeIntNumber=9007199254740991n;
console.log("value is: "+maxSafeIntNumber);
console.log(typeof maxSafeIntNumber);//bigint

let num2=90n;
console.log(num2);//90n
console.log(typeof num2);//number--->bigint

console.log("-------Symbol type-------");
/*
Symbol
=========
- Symbol is a primitive data type used to create unique identifiers.
- It is applicable for Object
- To declare unique keys into Js Object we use symbol type


Object
=========
- Any real time entity which has state and behaviour that is object
- Object is instance of clas
- object is non primitive

How many ways are there in Js to declare an Object
====================================================
1. Object literal : key:value
2. Class level object (ES6)

3. constructor function (ES6)
4. Prototype based object

Note : Object is logical and phisical entity
*/


console.log("-----------Js Object Literal-------");

//{}===>Object literal key:value

let user={};
console.log(user);//{}
console.log(typeof user);//object

let person={
    id:101,
    fname:"Jay"
}

console.log(person);//{ id: 101, fname: 'Jay' }
console.log(typeof person);//object

//CRUD operations: create/read/update/delete

/*
Read the values of Object
=============================
1.dot notation
----------------------
ObjectName.keyname

2.square bracket notation
--------------------------
objectName['Key'];

By defualt in Js all keys are string type
*/


//how to read properties from object
console.log(person.id);//101
console.log(person.fname);//Jay
console.log(person[`id`]);//101
console.log(person['fname']);//Jay

//how to add any new property to existing object: objectName.newProperty=value

person.address="Pune";
console.log(person);//{ id: 101, fname: 'Jay', address: 'Pune' }

//Any property without value we can not add in lieral object
person.phno;
console.log(person);//{ id: 101, fname: 'Jay', address: 'Pune' }

//modify any existing property from object
person.address='Mumbai';
person.fname="Jayesh";
console.log(person);//{ id: 101, fname: 'Jayesh', address: 'Mumbai' }

//how to delete any property
//Syntax: delete objectName.key

delete person.address;
console.log(person);//{ id: 101, fname: 'Jayesh' }

delete person.fname;
console.log(person);//{ id: 101 }

// person.id=null;
// console.log(person);//{ id: null }