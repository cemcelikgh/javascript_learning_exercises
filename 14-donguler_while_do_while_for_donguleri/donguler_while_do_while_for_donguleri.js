console.log("-> While Döngüleri");

let i= 0;

while (i < 3) {
  console.log(i);
  i++; 
}

console.log(" ");

let j = 4;

while (j > 0) {
  console.log(j);
  j--;
}

console.log(" ");

let k = 6;

while (k > 0) {
  console.log(k);
  k -= 2;
}

console.log("-> Break ve Continue");

let l = 0;

while (l < 10) {
  console.log(l);
  if (l == 6) {
    break;  //  if koşulu sağlandığında döngüyü bitirecek
  }
  l++;
}

console.log(" ");

let m = 0;

while (m < 7) {
  if (m == 3 || m == 5) {
    m++;  //  bu satır yazılmazsa sonsuz döngüye girer
    continue;  //  alttaki kodları çalıştırmadan döngünün en başına gider
  }
  console.log(m);
  m++;
}

console.log("-> Do While Döngüleri");

let n = 0;

do {
  console.log(n);
  n++;
} while (n > 5);  //  while sağlanmasa bile do en az bir defa çalışmış oluyor.

let nn = 0;

do {
  console.log(nn);
  nn++;
} while (nn < 5);  //  while sağlanmasa bile do en az bir defa çalışmış oluyor.

console.log("-> For Döngüleri");

const langs = ["Python", "JavaScript", "Java"];
let index = 0;

while (index < langs.length) {
  console.log(langs[index]);
  index++;
}  //  bu yapıyı for ile kurabiliyoruz

console.log(" ");

for (let ndx = 0; ndx < langs.length; ndx++) {
  console.log(langs[ndx]);
}

console.log("-> forEach");
//  her bir elemanı tek tek gez

langs.forEach(function(lang){  // lang'i biz göndermiyoruz, JS gönderiyor
  console.log(lang);
});

console.log("-> map");
//  map

const users = [
  {name: "Mustafa", age: 25},
  {name: "Zeynep", age: 40},
  {name: "Ali", age: 12}
];

const names = users.map(function(user){
  return user.name;
});
console.log(names);
// [
//   "Mustafa",
//   "Zeynep",
//   "Ali"
// ]

const ages = users.map(function(user){
  return user.age;
});
console.log(ages);
// [
//   25,
//   40,
//   12
// ]

console.log(" ");
// for in

const kullanici = {
  ad: "Mustafa",
  yas: 25
};

for (let key in kullanici){
  console.log(key);
};

for (let key in kullanici){
  console.log(key, kullanici[key]);
};