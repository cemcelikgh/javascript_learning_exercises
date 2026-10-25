const langs = ["Phyton", "C++", "Java", "Php"];

console.log(langs);  //  ["Phyton", "C++", "Java", "Php"]
console.log(langs[0], langs[1], langs[2], langs[3]);  //  Phyton C++ Java Php
console.log(...langs);  //  Phyton C++ Java Php

const langs2 = ["JavaScript", "C#", langs[0], langs[1], langs[2], langs[3]];
console.log(langs2);  //  ["JavaScript", "C#", "Phyton", "C++", "Java", "Php"]
const langs3 = ["JavaScript", "C#", ...langs];
console.log(langs3);  //  ["JavaScript", "C#", "Phyton", "C++", "Java", "Php"]


const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const [a, b] = numbers;
console.log(a, b);  //  1, 2

const [c, d, ...numbers2] = numbers;
console.log(numbers2);  //  [3, 4, 5, 6, 7, 8, 9]


const numbers3 = [100, 200, 300];

const total = (a, b, c) => console.log(a + b + c);
total(numbers3[0], numbers3[1], numbers3[2]);  //  600
total(...numbers3);  //  600