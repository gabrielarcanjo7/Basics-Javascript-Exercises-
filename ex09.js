// - Create a program that prints on the screen whether one name is equal to the other name from a different object.

const person1 = {
    name: "John",
    age: 29,
    city: "Boston",
}

const person2 = {
    name: "Emma",
    age: 34,
    city: "San Francisco",
}

const result = person1.name === person2.name;

console.log("Are the names the same?", result);