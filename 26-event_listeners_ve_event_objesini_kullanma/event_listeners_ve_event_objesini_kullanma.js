const filterInput = document.getElementById("filter");

// filterInput.onfocus = function () {
//   console.log("filtre");
// }

// filterInput.addEventListener("focus", function () {
//   console.log("filtre");
// })

filterInput.addEventListener("focus", function (event) {
  console.log(event);
  console.log(event.type);
  console.log(event.target);
  console.log(event.target.placeholder);
  console.log(event.target.className);
});


todoForm = document.getElementById("todo-form");

todoForm.addEventListener("submit", submitForm);

function submitForm(e) {
  console.log("Gönder Eylemi");

  e.preventDefault();  //  Bunu koymaz isek Submit ile birlikte bilgi gönderilip sayfa yenileniyor, bunu koyarak Submit eyleminin varsayılan özelliklerini engellemiş olduk. *Bunu kodların en altına koymak yararlı
}