// Dinamik Element Silme

const todoList = document.querySelector("ul.list-group");
console.log(todoList);
const todos = document.querySelectorAll("li.list-group-item");
console.log(todos);

// Remove
todos[0].remove();

// Remove Child
todoList.removeChild(todoList.lastElementChild);  //  veya //  todoList.removeChild(todos[3]);