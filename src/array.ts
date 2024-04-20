

// array of strings. All values must be string 
let names: string[] = ["Bowofade", "Oyerinde", "Adeoluwa"];


// arrays of numbers
let ages: number[] = [1, 4, 7, 9, 0, 6, 4, 32, 21, 8];

// array of mixed type. it depends on initial values
let combine: any[] = [3, "terw3"];

combine.push(...names, ...ages)
console.log(combine)