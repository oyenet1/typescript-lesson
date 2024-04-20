// normal function
function addTwoNumns(a: number, b: number): number {
    return a + b;
}

// arrow function
const subTwoNumbers = (a: number, b: number): number => a - b;



console.log(addTwoNumns(3, 89))
console.log(subTwoNumbers(239, 189), myDetails({ name: "Bolaji Amusan", age: 34, level: 400 }))

// custom type
type Person = {
    name: string,
    age: number,
    level: number
}

function myDetails(person: Person) {
    return `My name is ${person.name}, I am ${person.age}years old. Currently in ${person.level} level`;
}