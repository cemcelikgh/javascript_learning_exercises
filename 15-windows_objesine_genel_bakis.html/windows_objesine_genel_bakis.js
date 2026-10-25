console.log(window);  //  window objesi JavaScript'teki en genel objedir

// alert("Merhaba");  //  alert , window içindeki bir fonksiyon


// console.log("-> Confirm");
// const cevap = confirm("Emin misiniz?");
// console.log(cevap);  //  Tamam'a basınca true, İptal'e basınca false değeri gelecek

// if (cevap) {
//   console.log("Tamam'a tıkladın");
// } else {
//   console.log("İptal'e tıkladın");
// }

//  Yukarıdaki kodları kısa şekilde yazabiliriz

// if (confirm("Emin misiniz?")) {
//   console.log("Tamam'a tıkladın");
// } else {
//   console.log("İptal'e tıkladın");
// }

// const answer = prompt("2 + 2 = ?");
// console.log(answer, typeof answer);
// if (answer == "4") {
//   console.log("Doğru Cevap");
// } else {
//   console.log("Yanlış Cevap");
// }

console.log(" ");

console.log(window);
console.log(window.location);
console.log(window.location.href);
console.log(window.location.host);
console.log(window.location.hostname);
console.log(window.location.port);

// window.location.reload();  //  sayfayı yeniler. bu şekilde yazıp bırakırsam sonsuz döngüye girer

console.log(" ");

console.log(window.outerHeight);
console.log(window.outerWidth);
console.log(window.innerHeight);
console.log(window.innerWidth);

console.log(window.scrollX);  //  scroll'un kaydırılma ölçüsü
console.log(window.scrollY);