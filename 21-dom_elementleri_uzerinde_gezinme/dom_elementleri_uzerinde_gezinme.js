const todoList = document.querySelector(".list-group");
const todo = document.querySelector(".list-group-item:nth-child(2)");
const cardrow = document.querySelector(".card.row");
console.log(cardrow);

//  Child Nodes

console.log(todoList.childNodes);
console.log(todoList.childNodes[0]);
// Elementler arası alt satıra geçmeleri de sayıyor, tek satırda yazarsam saymıyor.


//  Children
// Yalnızca elementler
console.log(todoList.children);
console.log(todoList.children[2]);
console.log(todoList.children[todoList.children.length - 1]);
console.log(todoList.children[2].textContent = "Metni değiştir");
console.log(cardrow.children[2].children[1].textContent = "Yapılacaklar Listesi");

console.log(todoList.firstElementChild);
console.log(todoList.lastElementChild);
console.log(todoList.children.length);
console.log(todoList.childElementCount);

console.log(cardrow);
console.log(cardrow.parentElement);
console.log(cardrow.parentElement.parentElement);

console.log(todo);
console.log(todo.previousElementSibling);
console.log(todo.nextElementSibling);
console.log(todo.nextElementSibling.nextElementSibling);
console.log(todo.nextElementSibling.nextElementSibling.nextElementSibling);