var isim = "Murat";
console.log(isim);
var isim = "Mustafa Murat";
console.log(isim);

var soyisim = "YALÇIN";
console.log(soyisim);

soyisim = "YALÇINKAYA";
console.log(soyisim);

let muallim = "Hakan";
console.log(muallim);

/*  let muallim = "Murat";  // let'te bu şekilde var'daki gibi tanım değiştiremiyoruz
console.log(muallim);  */

muallim = "Murat";
console.log(muallim);

let a, b;
a=1;
b=2;
console.log(a, b);  // var'da da oluyor

/*  const sunucuSifresi;
console.log();  // const'a atama yapınca aynı zamanda tanımlama yapmak lazım  */

const SERVER_PASSWORD = "15253545"
console.log(SERVER_PASSWORD);

/*  SERVER_PASSWORD = "15253545"  // const ile atanan bilgi değiştirilemez  */

//  Mülakatlarda

const c = [1,2,3,4,5];

console.log(c);

// d = [1,2,3,4,5,6] yapamıyoruz fakat

c.push(6); // yapabiliyoruz

console.log(c);