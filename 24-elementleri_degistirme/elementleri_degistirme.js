//  REPLACE

//  <h5 class="card-title" id ="tasks-title">Todolar</h5>


const newElement = document.createElement("h3");
newElement.className = "card-title";
newElement.id = "tasks-title";
newElement.textContent = "Yeni Yapılacaklar";

const oldElement = document.querySelector("#tasks-title");

const cardbody = document.querySelectorAll(".card-body")[1];

cardbody.replaceChild(newElement, oldElement);