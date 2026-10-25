const person = {
  name: "Mustafa",
  age: 25,
  salary: 3000
}


for(let prop in person) {
  console.log(prop);
}
//  name
//  aga
//  salary

for(let proposition in person) {
  console.log(proposition, person[proposition]);
}
//  name Mustafa
//  aga 25
//  salary 3000


const langs = ["Phyton", "Java", "C++", "PHP"];

for(let index in langs) {
  console.log(index, langs[index]);
}
//  0 Phyton
//  1 Java
//  2 C++
//  3 PHP


const names = "Mustafa";

for(let index in names) {
  console.log(index, names[index]);
}
//  0 M
//  1 u
//  2 s
//  3 t
//  4 a
//  5 f
//  6 a



// for(let value of person) {
//   console.log(value);
// }
//    "for of" ile object üzerinde gezinemiyoruz.

for(let value of langs) {
  console.log(value);
}
//  Phyton
//  Java
//  C++
//  PHP
//    for of'ta array'in index'i değil değeri geldi

for(let value of names) {
  console.log(value);
}
//  M
//  u
//  s
//  t
//  a
//  f
//  a