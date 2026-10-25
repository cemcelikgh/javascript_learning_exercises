console.log(" -> Fonksiyon Tanımalama");

function merhaba() {
  console.log("Merhaba");
}


console.log(" ");


console.log(" -> Fonksiyonu Çağırma");

merhaba();  // Function Call

console.log(" ");

function kimlik(ad, soyAd) {
  console.log(
`Ad: ${ad}
Soyad: ${soyAd}`
  );
}

kimlik("Murat", 25);
kimlik("Ayşe", 30);

kimlik();


function id(name, surname) {
  if(typeof name === "undefined") name = "Bilgi yok";
  if(typeof surname === "undefined") surname = "Bilgi yok";
  console.log(
`Ad: ${name}
Soyad: ${surname}`
  );
}

id();


function identity(nm = "Bilgi yok", srnm = "Bilgi yok") {
  console.log(
`Ad: ${nm}
Soyad: ${srnm}`
);
}

identity();
identity("Murat", "Coşkun")
identity("Murat")


console.log(" ");


console.log(" -> Return");

function square(x) {
  return x * x;
}

function cube(x) {
  return x * x * x;
}

let a = square(12);
console.log(a);

a = cube(a);
console.log(a);

a = square(cube(12));
console.log(a);


function hello() {
  return "Hello";
  console.log("Hello");  // return 'un altına yazılan kodlar çalıştırılmaz
}
console.log(hello());  // fonksiyonlar bu şekilde yazılabilir

console.log(" ");

// Function Expression

const hi = function () {
  console.log("Hi");
}
hi();

const konnichiwa = function (nick) {
  console.log("Konnichiwa " + nick);
}
konnichiwa("XJ9");


console.log(" ");


// Immediately Involved Function Expression (IIFE) (Tanımlandığı Yerde Çalışan Fonksiyon)

(function (nick) {
  console.log("Merhaba: " + nick);
})("XJ9");


console.log(" ");


const database = {
  host: "localhost",
  add: function() {
    console.log("Eklendi");
  },
  get: function() {
    console.log("Elde edildi");
  },
  update: function(mahlas) {
    console.log(`ID: ${mahlas} Güncellendi`);
  },
  delete: function(mahlas) {
    console.log(`ID: ${mahlas} Silindi`);
  }
}

console.log(database.host);
database.add();
database.delete("XJ9");