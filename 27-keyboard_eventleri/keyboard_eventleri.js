//  KEYPRESS EVENTLERİ


//  Keypress
//  ASCII

// document.addEventListener("keypress", run);

// function run(event) {
//   console.log("Tuşa basıldı: ", event.key, event.which);
// }


//  Keydown
//  diğer tuşları da algılıyor

// document.addEventListener("keydown", run2);

// function run2(bas) {
//   console.log("Tuşa basıldı: ", bas.key, bas.which);
// }


//  Keyup
// Tuştan elimizi çektiğimiz anda oluşuyor

// document.addEventListener("keyup", run3);

// function run3(kaldır) {
//   console.log("Tuş bırakıldı: ", kaldır.key, kaldır.which);
// }



const header = document.querySelector(".card-header");
const todoInput = document.querySelector("#todo");

todoInput.addEventListener("keyup", changeText);

function changeText(e) {
  console.log(header.textContent = e.target.value);
}

// function changeText() {
//   console.log(header.textContent = todoInput.value);
// }