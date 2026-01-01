//any, unknown

let someVariable: any;
someVariable = "hello";
someVariable = 42;
someVariable = true;        
console.log(someVariable);
// any use ni krna chahiye jo type pata ni ho use unknown krna chahiye or baad me type assertion kr skte ho q k typescript 
// unknown me koi bhi value assign kr skte ho lekin use krne se pehle type assertion krni pdti hai
// any se to koi b operation kr skta hai jo type safety ko todta hai
// unknown me koi b operation krne se pehle type assertion krni pdti hai jo type safety ko maintain krta hai
// unknown use krna chahiye jab type pata na ho
//Agr any use kro gy tu typescript ka purpose hi khatam ho jata hai

let anotherVariable: unknown;
anotherVariable = "world";
anotherVariable = 100;
anotherVariable = false;
console.log(anotherVariable);  

if()
