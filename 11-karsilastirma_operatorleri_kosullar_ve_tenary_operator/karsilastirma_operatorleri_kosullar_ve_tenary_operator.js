console.log(" -> Karşılaştırma Operatörleri");

console.log(2 == 2);
console.log("js" == "java");

console.log(2 == "2");
console.log(2 === "2");

console.log(4 > 2);
console.log(2 > 4);

console.log(2 < 4);
console.log(4 < 2);

console.log(3 >= 2);
console.log(2 >= 2);
console.log(1 >= 2);

console.log(3 <= 2);
console.log(2 <= 2);
console.log(1 <= 2);

console.log(2 != 4);
console.log(2 != 2);


console.log(" -> Mantık Operatörleri");

//  Not Operatörü
console.log(2 == 2);
console.log(!(2 == 2));

//  And Operatörü
console.log((2 == 2) && ("Ahmet" == "Ahmet"));
console.log((4 == 2) && ("Ahmet" == "Ahmet"));

//  Or Operatörü
console.log((4 == 2) || ("Ahmet" == "Ahmet"));
console.log((4 == 2) || ("Ahmet" != "Ahmet"));

console.log(" ");
console.log(" -> if Koşulu");

/*

if (condition) {
  
}

  if'in condition'ı true ise fonksiyon çalışır, false ise çalışmaz
*/

let noError = false;
let error = true;

if (noError) {
  console.log("Burası çalışmayacak.");
}

if (error) {
  console.log("Hata oluştu.");
}

//  Eğer if bloğu çalışmazsa altındaki else bloğu çalışır.

if (noError) {
  console.log("Burası çalışmayacak.");
} else {
  console.log("Hata oluşmadı.");
}


const user = "mmc";

if (user === "mmm") {
  console.log("Kullanıcı mmc'dir.");
} else {
  console.log("Kullanıcı mmm'dir.");
}

//  Koşulu sağlayan else if bloğu çalışır.
const process = "3";

if (process === "1") {
  console.log("İşlem 1");
} else if (process === "2") {
  console.log("İşlem 2");
} else if (process === "3") {
  console.log("İşlem 3");
} else if (process === "4") {
  console.log("İşlem 4");
} else {
  console.log("Geçersiz İşlem");
}

//  Hiçbir else if bloğu çalışmazsa else bloğu çalışır.
const islem = "5";
if (islem === "1") {
  console.log("İşlem 1");
} else if (islem === "2") {
  console.log("İşlem 2");
} else if (islem === "3") {
  console.log("İşlem 3");
} else if (islem === "4") {
  console.log("İşlem 4");
} else {
  console.log("Geçersiz İşlem");
}


console.log(" -> Ternary Operator");

const number = 120;

if (number === 100) {
  console.log("Sayı 100'e eşit");
} else {
  console.log("Sayı 100'e eşit değil");
}

//  Ternary Operator
//  Koşul sağlanırsa ? 'den sonraki kısım çalıştırılır, koşul sağlanmazsa : 'den sonraki kısım çalıştırılır.
console.log(number === 120 ? "Sayı 120'dir." : "Sayı 120 değildir.");
console.log(number === 100 ? "Sayı 120'dir." : "Sayı 120 değildir.");


//  if ve else'in içinde yalnızca bir işlem varsa süslü parantez kullanmayabiliriz.

if (number === 120) console.log("Sayı 120'ye eşit.");

if (number === 100) console.log("Sayı 120'ye eşit.");
else console.log("Sayı 120'ye eşit.");