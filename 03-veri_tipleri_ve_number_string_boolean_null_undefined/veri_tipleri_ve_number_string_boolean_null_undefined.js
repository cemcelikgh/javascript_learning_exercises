console.log("-> PRIMITIVE <- veri tipleri");

console.log(" ");

var a = 10;
console.log(a);
console.log(typeof a);

console.log(" ");

var b = "Mustafa"
console.log(b);
console.log(typeof(b));

console.log(" ");

var c = true;  //  boolean yalnızca true veya false değerlerini alabiliyor
console.log(c);
console.log(typeof c);
console.log(c, typeof c);
console.log(typeof(typeof c));
console.log(c + typeof c);  //  + koyunca string'e dönüştürdü

console.log(" ");

var d = null;
console.log(d);
console.log(typeof d , "//aslında primitive fakat bug var ve object yazıyor");

console.log(" ");

var e;
console.log(e, typeof(e));

console.log(" ");
console.log(" ");

console.log("-> REFERENCE <- veri tipleri");

console.log(" ");

var numbers = [1, 2, 3, 4, 5];
console.log(numbers, typeof(numbers));
console.log(typeof numbers);

console.log(" ");

var person = {
  name: "Mustafa Murat",
  surname: "COŞKUN"
};
console.log(person, typeof person);

console.log(" ");

var date = new Date();
console.log(date);
console.log(typeof date);

console.log(" ");

var merhaba = function () {
  console.log("Merhaba");
}
console.log(merhaba);
console.log(typeof merhaba);
console.log(merhaba, typeof merhaba);

console.log(" ");
console.log(" ");

console.log("Primitive ve Reference veri tipi farkları");

console.log(" ");

var a = 10;
var b = a;
console.log(a, b);

var a = 20;
console.log(a, b);

console.log(" ");

var c = [10, 10];
var d = c;
console.log(c, d);

c.push(4);
console.log(c, d);

//  yukarıdakilerin nedeni primitive ile reference veri tiplerinin bellekte ne şekilde yer tuttukları ile alakalıdır. not: var veya let olması ile alakası yok