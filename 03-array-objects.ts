//Inference the type of an array based on its initial values
let hobbies = ["Reading", "Traveling", "Cooking"];
// Defining the type of the array
let myHobbies: string[] = ["Reading", "Traveling", "Cooking"];
console.log("Hobbies: " + hobbies.join(", "));
hobbies.push("Photography");
console.log("Updated Hobbies: " + hobbies.join(", "));
