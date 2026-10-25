console.log("-> var ile Değişken Tanımlama");

var serverName = "api.kodluyoruz.org";
console.log(serverName);


console.log("-> let ile Değişkeni Boş Tanımlama");

let sunucuAdi;
console.log(sunucuAdi);


console.log("-> let ile Değişken Tanım Girme");

sunucuAdi = "https://kodluyoruz.org";
console.log(sunucuAdi);


console.log("-> let ile Değişkene Bilgi Atayarak Tanımlama");

let sifre = "152535";
console.log(sifre);


console.log("-> Değişken Ataması Yapmadan Önce Değişken Kullanma");

console.log(deneme1);
var deneme1;  //  var deneme1 = "deneme1"; şeklinde yazsam da "undefined" veriyor

/*  console.log(deneme2);
let deneme2; "deneme2";  //  var ile önce değişkeni kullanıp sonra değişkeni atayınca "undefined" çıktısı geliyor fakat let ile aynısını yapınca hata veriyor  */

let deneme2; "deneme2";
console.log(deneme2);


console.log("-> let ile Birleştirme veya Ekleme İşlemleri");

let bilgi = "bilgi1";
console.log(bilgi);

bilgi + "bilgi2";
console.log(bilgi);
console.log(bilgi + "bilgi2");

bilgi = bilgi + " bilgi2";
console.log(bilgi);

bilgi = "bilgi3";
console.log(bilgi);

bilgi += " bilgi4";
console.log(bilgi);