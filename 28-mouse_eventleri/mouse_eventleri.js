const cardBody = document.querySelectorAll(".card-body")[1];

const title = document.querySelector("#tasks-title");

console.log(cardBody);
console.log(title);


//  Click Event

title.addEventListener("click", run);

function run(e) {
  console.log(e.type);
}


// //  Double Click Event

// title.addEventListener("dblclick", run2);

// function run2(e) {
//   console.log(e.type);
// }


// //  Mouse Down Event

// title.addEventListener("mousedown", run3);

// function run3(e) {
//   console.log(e.type);
// }

// //  Mouse Up Event

// title.addEventListener("mouseup", run4);

// function run4(e) {
//   console.log(e.type);
// }

// //  Mouse Over

// title.addEventListener("mouseover", run5);

// function run5(e) {
//   console.log(e.type);
// }

// //  Mouse Out

// title.addEventListener("mouseout", run6);

// function run6(e) {
//   console.log(e.type);
// }


// cardBody.addEventListener("mouseover", run7);
// cardBody.addEventListener("mouseout", run7);

// function run7(e) {
//   console.log(e.type);
// }  //  cardBody elemanları üzerinde gezindikçe mouseover ve mouseout oluşmaya devam edecek.


// // Mouse Enter ve Mouse Leave
// // mouseover ve mouseout'tan farkı, cardBody elemanları arasında dolaştıkça event gerçekleşmez

// cardBody.addEventListener("mouseenter", run8);
// cardBody.addEventListener("mouseleave", run8);

// function run8(e) {
//   console.log(e.type);
// }