console.log("-> Veri Tiplerini String'e Çevirme");

let value;

value = 123;
console.log(value, typeof value);
value = String(123);
console.log(value, typeof value);

value = true;
console.log(value, typeof value);
value = true.toString();  //  String() ile aynı
console.log(value, typeof value);

value = function() {console.log()};
console.log(value, typeof value);
value = String(function() {console.log()});
console.log(value, typeof value);

value = [1, 2, 3, 4];
console.log(value, typeof value);
value = ([1, 2, 3, 4]).toString();
console.log(value, typeof value);


console.log("-> Veri Tiplerini Sayıya Çevirme");

value = "123";
console.log(value, typeof value);
value = Number("123");
console.log(value, typeof value);

value = null;
console.log(value, typeof value);
value = Number(null);
console.log(value, typeof value);

value = undefined;
console.log(value, typeof value);
value = Number(undefined);  // sayıya çevriremez ise Not a Number -> NaN
console.log(value, typeof value);

value = "Hello World";
console.log(value, typeof value);
value = Number("Hello World");
console.log(value, typeof value);

value = false;
console.log(value, typeof value);
value = Number(false);
console.log(value, typeof value);

value = true;
console.log(value, typeof value);
value = Number(true);
console.log(value, typeof value);

value = function() {console.log()};
console.log(value, typeof value);
value = Number(function() {console.log()});
console.log(value, typeof value);

value = [1, 2, 3, 4];
console.log(value, typeof value);
value = Number([1,2,3,4]);
console.log(value, typeof value); 

// sonuç olarak string'lerin içindeki sayılar, boolean değerler ve null sayıya çevrilebiliyor, diğerleri çevrilemiyor

value = "3.14"
console.log(value, typeof value); 
value = Number("3.14");
console.log(value, typeof value); 
value = parseFloat("3.14");
console.log(value, typeof value); 
value = parseInt("3.14");
console.log(value, typeof value);


const a = "Hello" + 34;
console.log(a, typeof a);

const b = "34" + 34;
console.log(b, typeof b);

const c = Number("34") + 53;
console.log(c, typeof c);