console.log(document);
console.log(document.all);  //  HTMLAllCollection / eski

const allElements = document.querySelectorAll("*");

console.log(allElements);
// for (let index = 0; index < allElements.length; index++) {
//   console.log(allElements[index]);
// }
console.log(allElements.length);
console.log(allElements[0]);
console.log(allElements[5]);
console.log(allElements[allElements.length - 1]);


console.log(" ");

console.log(document.body);
console.log(document.head);
console.log(document.location);
console.log(document.location.hostname);
console.log(document.location.port);

console.log(document.URL);

console.log(document.characterSet);