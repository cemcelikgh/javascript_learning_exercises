const element = document.querySelector("#clear-todos");

console.log(" -> Element Özellikleri");

console.log(element);
console.log(element.id);
console.log(element.className);
console.log(element.classList);
console.log(element.classList[1]);
console.log(element.textContent);
console.log(element.href);
console.log(element.style);

console.log(" ");
console.log(" -> Style ve Element Özelliklerini Değiştirme");

element.className = "btn btn-primary";
element.style.color = "white";
element.style.marginLeft = "50px";
element.href = "https://www.google.com.tr";
element.target = "_blank";
// element.textContent = "Tüm Yapılacakları Temizleyin";
// element.textContent = "<span>Tüm</span> Yapılacakları Temizleyin";
element.innerHTML =  "<span style='color: #00FF00'>Tüm</span> Taskları Temizleyin";
console.log(element.innerHTML);

const liElements = document.querySelectorAll(".list-group-item");
console.log(liElements);

// liElements.forEach(function(ele) {
//   ele.style.color = "red";
//   ele.style.background= "#EEE";
// });

let element2 = document.querySelector("li:first-child");
console.log(element2);
element2 = document.querySelector("li:last-child");
console.log(element2);
element2 = document.querySelector("li:nth-child(3)");
console.log(element2);
element2 = document.querySelectorAll("li:nth-child(odd)");
console.log(element2);
element2 = document.querySelectorAll("li:nth-child(even)");
console.log(element2);

// element2.forEach(function(eleman) {
//   eleman.style.color = "red";
//   eleman.style.background = "grey";
// });