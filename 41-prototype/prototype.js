function Employee(name, age) {
  this.name = name;
  this.age = age;
  this.showInfos = function () {
    console.log('isim: ' + this.name + ' Yaş: ' + this.age);
  }
}

const emp1 = new Employee('Mustafa', 25);
console.log(emp1);
// {
//   "name": "Mustyafa",
//   "age": 25
//   "showInfos: f ()"
// }


function Emplo(name, age) {
  this.name = name;
  this.age = age;
}

Emplo.prototype.showInfos = function () { //  showInfo'yu Emplo constructor'ının __proto__'ları arasına aldık. Her işlemde bellekte ayrıca yer kaplamayacak.
  console.log('isim: ' + this.name + ' Yaş: ' + this.age);
}

const emp2 = new Emplo('Oğuz', 25);
emp2.showInfos();
// İsim: Oğuz Yaş: 25
console.log(emp2);
// {
//   "name": "Oğuz",
//   "age": 25
// }