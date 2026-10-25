//  SESSION STORAGE - Key & Value

const add = document.querySelector("#add");
const del = document.querySelector("#delete");
const clear = document.querySelector("#clear");

const addkey = document.querySelector("#addkey");
const addvalue = document.querySelector("#addvalue");
const deletekey = document.querySelector("#deletekey");

add.addEventListener("click", addItem);
del.addEventListener("click", deleteItem);
clear.addEventListener("click", clearItems);

function addItem() {
  sessionStorage.setItem(addkey.value, addvalue.value);
}
function deleteItem() {
  sessionStorage.removeItem(deletekey.value);
}
function clearItems() {
  sessionStorage.clear();
}