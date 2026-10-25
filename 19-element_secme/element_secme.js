console.log(" -> Elementi ID'ye göre seçme");

let element;

element = document.getElementById("todo-form");
console.log(element);
element = document.getElementById("tasks-title");
console.log(element);


console.log(" -> Elementi Class'ye göre seçme");

element = document.getElementsByClassName("card-header");
console.log(element);
element = document.getElementsByClassName("list-group-item")[0];
console.log(element);

console.log(" -> Elementi Tag'e göre seçme");

element = document.getElementsByTagName("li");
console.log(element);
element = document.getElementsByTagName("div");
console.log(element);

console.log(" -> Query Selector - CSS Selector");
//  Tek element seçiyor, sayfada bulduğu ilkini

element = document.querySelector("#todo-form");
console.log(element);
element = document.querySelector("#tasks-title");
console.log(element);
element = document.querySelector(".list-group-item");
console.log(element);
element = document.querySelector("li");
console.log(element);
element = document.querySelector("div");
console.log(element);

//  tümünü seçmek için: querySelectorAll

element = document.querySelectorAll(".list-group-item");
console.log(element);

element.forEach(function(el) {
  console.log(el);
});