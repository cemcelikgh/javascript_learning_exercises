let myMap = new Map();

console.log(myMap);  //  Map(0) {}
console.log(typeof myMap);  //  Object

let key1 = "Mustafa";
let key2 = {a:10, b:20};
let key3 = () => 2;

myMap.set(key1, "String Değer");
myMap.set(key2, "Object Literal Değer");
myMap.set(key3, "Function Değer");

console.log(myMap);  //  Map(3) {"Mustafa" =>"String Değer", {...} => "Object Literal Değer", f => "Function Değer"}

console.log(myMap.get(key1));  //  String Değer
console.log(myMap.get(key2));  //  Object Literal Değer
console.log(myMap.get(key3));  //  Function Değer

console.log(myMap.size);  //  3


const şehirler = new Map();

şehirler.set("Ankara", 5);
şehirler.set("İstanbul", 15);
şehirler.set("İzmir", 4);

şehirler.forEach(function(value, key) {
  console.log(key, value);
});
//  Ankara 5
//  İstanbul 15
//  İzmir 4


for (let value of şehirler) {
  console.log(value);
}
//  (2) ['Ankara', 5]
//  (2) ['İstanbul', 15]
//  (2) ['İzmir', 4]

for (let [key, value] of şehirler) {
  console.log(key, value);
}
//  Ankara 5
//  İstanbul 15
//  İzmir 4

for (let key of şehirler.keys()) {
  console.log(key);
}
//  Ankara
//  İstanbul
//  İzmir

for (let value of şehirler.values()) {
  console.log(value);
}
//  5
//  15
//  4


const array = [["key1", "value1"],["key2", "value2"]];

const lastMap = new Map(array);

console.log(lastMap);  //  Map(2) {"key1" => "value1", "key2" => "value2"}


const cities = new Map();

cities.set("Ankara", 5);
cities.set("İstanbul", 15);
cities.set("İzmir", 4);

const arr = Array.from(cities);

console.log(arr);  //  (3) [["Ankara", 5], ["İstanbul", 15], ["İzmir", 4]]