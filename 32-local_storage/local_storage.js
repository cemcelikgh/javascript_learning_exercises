//  LOCAL STORAGE

// Set Item

localStorage.setItem("hareket", "burpee");
localStorage.setItem("tekrar", 50);


// Get Item

const value = localStorage.getItem("tekrar");
console.log(value, typeof value);


// Clear Local Storage

// localStorage.clear();


console.log(localStorage.getItem("sport"));

if (localStorage.getItem("sport") === null) {
  console.log("Sorguladığınız veri bulunmuyor.");
} else {
  console.log("Sorguladığınız veri bulunuyor.");
}

if (localStorage.getItem("hareket") === null) {
  console.log("Sorguladığınız veri bulunmuyor.");
} else {
  console.log("Sorguladığınız veri bulunuyor.");
}


// Local Storage - Array Yazma

const yapılacaklar = ["Yapılacak 1", "Yapılacak 2", "Yapılacak 3"];

localStorage.setItem("yapılacaklar", yapılacaklar);
console.log(localStorage.getItem("yapılacaklar"));
console.log(typeof localStorage.getItem("yapılacaklar"));  //  Local Strorage'a yalnızca string yazılabiliyor.
localStorage.setItem("yapılacaklar", JSON.stringify(yapılacaklar));
console.log(localStorage.getItem("yapılacaklar"));
console.log(JSON.parse(localStorage.getItem("yapılacaklar")));



const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo");

form.addEventListener("submit", addTodo);

function addTodo(e) {
  const value = todoInput.value;
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  todos.push(value);
  localStorage.setItem("todos", JSON.stringify(todos));
  e.preventDefault();
}