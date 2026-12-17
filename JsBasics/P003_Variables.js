/**
 * Variable: it is a name of storage location where we can store the data
 * 
 * Variables are of e types: var, let, const
 * ---Var-----
 * scope of var is global+function
 * not used in latest version
 * redeclaration and reassignment allowed
 * var is fully hoisted
 * ---let---
 * scope of let is global+block specific
 * redeclaration is not allowed but reassignment is allowed
 * let is used of mutable data
 * let is hoisted but let variable declare in TDZ (Temporal Dead Zone), that means if we
 * call variable before declaration we will get reference error
 * ----const---
 * scope is global+block specific
 * redeclartion and reassingment is not allowed
 * const is immutable data
 * const is hoisted but const variable delcare in TDZ(Temporal Dead Zone), that measn if we call
 * varaible before declaration we will get reference type error
 * 
 * variable syntax:
 * =====================
 * keyword variableName = value;
 * Example
 * -=============
 * let id = 101;;
 * let id = "bhima";
 * 
 * //Scope: 3 types: Global, function & block
 * Global: Any variable declared inside the js file and outside the function/block is 
 * considered as gloabl which can be accessed anywhere in file
 * 
 * function: any variable declared with in the () and can be accessed with in that function
 * var
 * 
 * Block: any variable declared with in the {} and can be accessed with in that block
 * let & const
 * 
 * 
 */

console.log("------------Redeclaration & Reassignment--------");

var id = 100;
var id = 200;//redeclaration
console.log(id);//200

id = "Bhima"//reassingment
console.log(id);//Bhima

console.log("-------let: cannot redeclare but can do reassingment-----------");
// let id = 101;
// let id = 201;
// console.log(id);//Identifier 'id' has already been declared

let fname = "bhima";
console.log(fname);//bhima
// let fname = "sankar";//Error: Cannot redeclare block-scoped variable 'fname'.
fname = "sankar";//reassigment
console.log(fname);//sankar

console.log("----------const - cannot redeclare & reassign---");

const lName = "Gali";
console.log(lName);//Gali
// const lName = "Kumar";//Cannot redeclare block-scoped variable 'lName'.
// lName = "sirivella";//cannot reassign
// console.log(lName);//TypeError: Assignment to constant variable.

console.log("-----------------");

/**
 * Scope
 * =======
 * var - global+function
 * 
 * let/const - block+function
 */

console.log("-------Global Scope-----")

var vehicle = "car";
let make = "2022 Toyota";
const model = "Rav4";

console.log("Vehicle is: " +vehicle);
console.log("Make of vehicle is: " +make);
console.log("Model of vehcile is: " +model);

console.log("----calling global variables inside function------");

function showRoom()
{
    console.log("Vehicle is: " +vehicle);
    console.log("Make of vehicle is: " +make);
    console.log("Model of vehcile is: " +model); 
}

showRoom();

console.log("---------function scope------");

function classRoom()
{
    var stuName = "Bhima"
    let stuID = '1'
    const stuEmail = "bhima.gali@gmail.com"

    console.log("Student Name is:" ,stuName);
    console.log("Student ID is:" , stuID);
    console.log("Student Email is:" ,stuEmail);
}
//call
classRoom();

console.log("---function data calling outside the function--");

    // console.log("Student Name is:" ,stuName);//ReferenceError: stuName is not defined
    // console.log("Student ID is:" , stuID);//ReferenceError: stuID is not defined
    // console.log("Student Email is:" ,stuEmail);//ReferenceError: stuEmail is not defined