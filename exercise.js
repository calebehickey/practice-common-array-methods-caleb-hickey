//Task 1
let drinks = ["Latte","Tea","Espresso"];
let pastries = ["Croissant","Muffin","Bagel"];

//Task 2
console.log(drinks.length);
console.log(pastries.length);

//Task 3
let orderOne = [drinks[0], pastries[2]];

console.log(orderOne);

//Task 4
let orderTwo = [drinks[2], pastries[0]];
let orderThree = [drinks[1], pastries[1]];


console.log(orderOne, orderTwo, orderThree);

//Task 5
for (let i = 0; i < drinks.length; i++){
    console.log(drinks[i]);
}
//Task 6
drinks[3] = "Flat White";
let orderFour = [drinks[3], pastries[0]];

console.log(orderFour);
for (let i = 0; i < drinks.length; i++){
    console.log(drinks[i]);
}