// - Create a program that prints on the screen whether one name is equal to the other name from the same object.

const people = {
    person1: "John",
    person2: "Emma",
}

const result = people.person1 === people.person2;

console.log("Are the names the same?", result);