console.log("ARRAY'LERİN ÖZELLİKLERİ");

console.log(" ")

const numbers = [1, 2, 3, 4, 5, 6, 7]
console.log(numbers);
const numbers2 = new Array(1, 2, 3, 4, 5, 6, 7); // yukarıdaki ile aynı
console.log(numbers2);

const langs = ["Phyton","Java","C++","JavaScript"];
console.log(langs);

let a;
a = numbers.length;
console.log(a);

b = numbers[3];
c = numbers[6];
d = numbers[numbers.length - 1];  // son eleman
console.log(b,c,d);

// numbers = [8, 9, 0, 1, 2, 3, 4];
// console.log(numbers);  // hata

numbers[2] = 8;
console.log(numbers);

e = numbers.indexOf(8);
console.log(e);

numbers.push(9);
console.log(numbers);

numbers.unshift(0);
console.log(numbers);

numbers.pop();  // oxford - pop 2.3 : çıkarıvermek
console.log(numbers);

numbers.shift();
console.log(numbers);

numbers.splice(0,3);  //  2. yi atmıyor
console.log(numbers);

numbers.splice(3);
console.log(numbers);

numbers.reverse();
console.log(numbers);

let numbers3 = [5, 35, 44, 23];
numbers3.sort();  //  sayıların soldan ilk rakamına bakarak sıralıyor
console.log(numbers3);