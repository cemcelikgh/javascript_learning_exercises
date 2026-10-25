const mySet = new Set;

console.log(mySet);  //  Set(0) {}

mySet.add(100);
mySet.add(100);  //  aynı değerden yalnızca 1 tane eklenebiliyor
mySet.add(3.14);
mySet.add("Mustafa");
mySet.add([1, 2, 3]);
mySet.add(true);
mySet.add({a: 1, b: 2});
console.log(mySet);  //  Set(6) {100, 3.14, "Mustafa", [1, 2, 3], true, {"a": 1, "b": 2}]}


const mySet2 = new Set([100, "Mustafa"]);
console.log(mySet2);  //  Set(2) {100, "Mustafa"}

console.log(mySet.size);  //  6

mySet2.delete("Mustafa")
console.log(mySet2);  //  Set(1) {100}

console.log(mySet.has(3.14));  //  true
console.log(mySet2.has("Mustafa"));  //  false
console.log(mySet.has([1, 2, 3]));  //  false


mySet.forEach(value => console.log(value));
// Mustafa
// (3) [1, 2, 3]
// true
// {a: 1, b: 2}

for (const value of mySet) {
  console.log(value);
}
// Mustafa
// (3) [1, 2, 3]
// true
// {a: 1, b: 2}


const array = Array.from(mySet);
console.log(array);  // (6) [100, 3.14, "Mustafa", [1, 2, 3], true, {"a": 1, "b": 2}];