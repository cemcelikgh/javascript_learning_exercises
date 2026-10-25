let a = "Mustafa";
let b = "Mustafa";

if (a === b) {
  console.log("primitive veri tipinde içindeki değerler kıyaslandı");
}
//  primitive veri tipinde içindeki değerleri karşılaştırdı


let c = [1, 2];
let d = [1, 2];

if (c === d) {
  console.log();
}
//  c === d , false çıktı, çünkü reference veri tipinde bellekteki adresler kıyaslandı



const cities = new Map();

cities.set("Ankara", 5);
cities.set("İstanbul", 15);
console.log(cities.get("Ankara"));  //  5

cities.set([1, 2, 3], "Array");
console.log(cities.get([1, 2, 3]));  //  undefined

const array = [1, 2, 3];
cities.set(array, "arr");
console.log(array);  //  arr