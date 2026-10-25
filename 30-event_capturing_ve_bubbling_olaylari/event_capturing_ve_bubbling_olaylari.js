//  EVENT BUBBLING

// document.querySelector(".container").addEventListener("click", function () {
//   console.log("Div Container");
// });

// document.querySelector(".card.row").addEventListener("click", function () {
//   console.log("Card Row");
// });   //  yalnızca .card-body 'ye tıklasam bile onu kaplayan elementin eventListener'ını da tetikliyor.

// document.querySelectorAll(".card-body")[1].addEventListener("click", function () {
//   console.log("Card Body");
// });   //  yalnızca .card-body 'ye tıklasam bile onu kaplayan elementlerin eventListener'larını da tetikliyor.


// document.querySelector(".card.row").addEventListener("click", function (e) {
//   console.log("Card Row");
//   e.stopPropagation();
// });

// document.querySelectorAll(".card-body")[1].addEventListener("click", function (e) {
//   console.log("Card Body");
//   e.stopPropagation();  //  sadece tıkladığım etiketin eventListener'ı tetiklensin.
// });


//  EVENT CAPTURING & DELAGATION
//  addEventListener'ın 3. parametresi varsayılan olarak false, bunu true 'ya çevirdiğimizde dıştan içe doğru algılayacak

document.querySelector(".container").addEventListener("click", function () {
  console.log("Div Container");
}, true);

document.querySelector(".card.row").addEventListener("click", function () {
  console.log("Card Row");
}, true);

document.querySelectorAll(".card-body")[1].addEventListener("click", function () {
  console.log("Card Body");
}, true);