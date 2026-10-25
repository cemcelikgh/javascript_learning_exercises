const todoInput = document.getElementById("todo");
console.log(todoInput);
console.log(todoInput.classList);
todoInput.className = "form-control newClass";   //  veya
todoInput.classList.add("newClass");
console.log(todoInput.classList);
todoInput.classList.add("newClass2");
console.log(todoInput.classList);
todoInput.classList.remove("form-control");
console.log(todoInput);

console.log(todoInput.placeholder);
// todoInput.placeholder = "yer-tutucu";
todoInput.setAttribute("placeholder", "yer-turucu");
console.log(todoInput.placeholder);

todoInput.setAttribute("title", "Input");
console.log(todoInput);

console.log(todoInput.hasAttribute("required"));
console.log(todoInput.hasAttribute("name"));
todoInput.removeAttribute("name");
console.log(todoInput);
console.log(todoInput.hasAttribute("name"));