const now = new Date();
console.log(now);

const date1 = new Date("9-19-1993 06:15:00");
const date2 = new Date("September 19 1993");
const date3 = new Date("9/19/1993");
console.log(date1);
console.log(date2);
console.log(date3);

console.log(date1.getMonth());  // Yılın kaçıncı ayı olduğunu söylüyor, Ocak ayı 0 sayılıyor
console.log(date1.getDate());   // Ayın kaçıncı günü olduğunu söylüyor
console.log(date1.getDay());    // Haftanın kaçıncı günü olduğunu söylüyor, Pazar günü 0 sayılıyor
console.log(date1.getHours());
console.log(date1.getMinutes());
console.log(date1.getSeconds());
console.log(date1.getMilliseconds());

const date4 = new Date("1-1-2000 00:00:00");
 date4.setMonth(7);
 date4.setDate(22);
 date4.setFullYear(1993);
 date4.setHours(12);
 date4.setMinutes(0);
 date4.setSeconds(0);
 console.log(date4);
