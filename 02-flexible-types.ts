//01.Flexible Types in TypeScript, you can use the 'any' type to allow a variable to hold values of any type
let age: any = 36;

age = "thirty-six";
age = true;
age = { years: 36 };
age = [36, "years"];
console.log("Age is: " + age);

//02.Union types allow a variable to hold values of multiple specified types
let score: number | string;
score = 95;
score = "Ninety Five";
console.log("Score is: " + score);
