let value;

const firstName = "Louis";
const lastName = "Amstrong";


value = firstName + lastName;
console.log(value);

value = firstName + " " + lastName;
console.log(value);

value = "Mustafa Murat";
console.log(value);

value = value + " Mahmut";
console.log(value);

value += " Ahmet"; //  value = value + " Ahmet"
console.log(value);


console.log(" ");

value = firstName.length;
console.log(value);

value = firstName.concat(" ", lastName," ", "Cosmonot");  //  firstName + " " lastName + " " + "Cosmonot"
console.log(value);

value = firstName.toLowerCase();
console.log(value);
value = firstName.toUpperCase();
console.log(value);

value = firstName[0];
console.log(value);
value = firstName[4];
console.log(value);
value = firstName[firstName.length - 1];  //  dizinin son elemanı
console.log(value);

value = firstName[2].toUpperCase();
console.log(value);

console.log(" ");

// Index Of
value = firstName.indexOf("L");
console.log(value);

value = firstName.indexOf("l"); // aradığımız yoksa -1 değeri gelir
console.log(value);

console.log(" ");

// Cahar At
value = firstName.charAt(0);
console.log(value);
value = firstName.charAt(firstName.length - 1);
console.log(value);

console.log(" ");

//  Split
const langs = "Java, Phyton,C++";
console.log(langs);

value = langs.split(",");
console.log(value);

console.log(" ");

//  Replace
value = langs.replace("Phyton", "Script");
console.log(value);

console.log(" ");

// Includes
value = langs.includes("C++");
console.log(value);
value = langs.includes("Phyton");
console.log(value);
value = langs.includes("Script");
console.log(value);

console.log(" ");
console.log(" ");

let ad = "Cem"
let soyAd = "ÇELİK"
let email = "cemcelik.21.yy@outlook.com"

console.log(email.length);

console.log(ad[0]);
console.log(ad.charAt(0));

console.log(ad.toUpperCase());
console.log(ad.toLowerCase());

console.log(email.search("@"));
console.log(email[14]);

console.log(email.slice(0,8));  //  [0]  <=  x  < [8]
console.log(email.slice(10));   //  [10] <=  x
console.log(email.slice(14));

let mail = email.slice(email.search("@"));
console.log(mail);
let site = email.slice(email.search("@") + 1);
console.log(site);
const DOMAIN = site.slice(0, site.indexOf("."));
console.log(DOMAIN);

email = email.replace("outlook.com" , "kodluyoruz.org");
console.log(email);

console.log(email.includes("@"));
console.log(email.includes("!"));
console.log(email.search("@"));
console.log(email.search("!"));

console.log(email.endsWith("kodluyoruz.org"));
console.log(email.endsWith("gro"));