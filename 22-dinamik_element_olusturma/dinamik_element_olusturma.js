//  Yeni Element Oluşturma

// mesela: <a id="clear-todos" class="btn btn-dark" href="#">Tüm Taskları Temizleyin</a>

const newLink = document.createElement("a");
let cardbody = document.getElementsByClassName("card-body");
console.log(cardbody);
cardbody = document.getElementsByClassName("card-body")[1];
console.log(cardbody);
newLink.id = "go-google";
console.log(newLink);
newLink.className = "btn btn-danger";
console.log(newLink);
newLink.href = "https://www.google.com.tr";
newLink.target = "_blank";
// newLink.textContent = "Google'a git"  // textContent ile yazı eklendiğinde elementin içindeki diğer elementlerın üzerine yazar
// console.log(newLink);

// Text Node
// const youtube = document.createTextNode("YouTube'a git");
// cardbody.appendChild(youtube);
// console.log(cardbody);
newLink.appendChild(document.createTextNode("Google'a git"));
cardbody.appendChild(newLink);
console.log(document.getElementById("go-google"));