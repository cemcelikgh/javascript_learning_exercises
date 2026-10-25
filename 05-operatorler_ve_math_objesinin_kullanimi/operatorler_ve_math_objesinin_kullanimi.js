console.log("ARİTMETİK OPERATÖRLER");

let value;
const value1 = 10;
const value2 = 4;

value = value1 + value2;
console.log(value);

value = value1 - value2;
console.log(value);

value = value1 * value2;
console.log(value);

value = value1 / value2;
console.log(value);

value = value1 % value2;  //  value1'in value2'den bölümünden kalan
console.log(value);

console.log(" ");

// number veri türü tanımlamak:
let price = 100;
let tax = 0.18;
let priceTax = price * tax;
let total = price + priceTax;
console.log(
"Fiyat:", price,
"KDV Oranı:", tax,
"KDV Tutarı:", priceTax,
"Toplam:", total
);

console.log(" ");

// arttırma ve azaltma işlemleri

let counter = 320
counter = counter + 1;
console.log(counter);
counter += 1;
console.log(counter);
counter ++;  // 1 arttır
console.log(counter);
counter -= 1;
console.log(counter);
counter --;  // 1 azalt
console.log(counter);
counter *= 10;
console.log(counter);
counter /= 2;
console.log(counter);

console.log(" ");

// işlem önceliği
console.log( 2 + 3 * 10 );
console.log( (2 + 3) * 10 );

console.log(" ");

// mod(kalan) alma
console.log( 3 % 2 );

console.log(" ");

// üs alma
console.log( 2 ** 4 );

console.log(" ");


console.log("MATH OBJESİ");

value = Math.PI;
console.log(value);
value = Math.E;
console.log(value);

console.log(" ");

value = Math.round(3.6);
console.log(value);
value = Math.round(3.2);
console.log(value);

console.log(" ");

value = Math.ceil(3.2);
console.log(value);
value = Math.ceil(3.7);
console.log(value);

console.log(" ");

value = Math.floor(3.2);
console.log(value);
value = Math.floor(3.7);
console.log(value);

console.log(" ");

value = Math.sqrt(16);  //square root
console.log(value);
value = Math.sqrt(31);
console.log(value);

console.log(" ");

value = Math.abs(-10);
console.log(value);

console.log(" ");

value = Math.pow(8, 3);  //power / üs
console.log(value);

console.log(" ");

value = Math.max(8, 3, 100, 32);
console.log(value);
value = Math.min(8, 3, 100, 32);
console.log(value);

console.log(" ");

value = Math.random();  //  0<= random <1 
console.log(value);
value = Math.random() * 20;  // 0<= random*20 < 20
console.log(value);
value = Math.random() * 20 + 1;  // 1<= random*20 < 21
console.log(value);
value = Math.floor(Math.random() * 20);  // 0<= random*20 < 20 tam sayılar
console.log(value);