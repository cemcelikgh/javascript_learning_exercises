console.log(this);
// [object Window]


function Employee(name, age, salary) { // Constructor - Yapıcı Fonksiyon
  this.name = name;
  this.age = age;
  this.salary = salary;
}

const emp1 = new Employee('mustafa', 25, 4000);
console.log(emp1);
// {
//   "name": "mustafa",
//   "age": 25,
//   "salary": 4000
// }

const emp2 = new Employee('ahmet', 30, 12000);
console.log(emp2);
// {
//   "name": "ahmet",
//   "age": 30,
//   "salary": 12000
// }


function Emplo(name, age, salary) {
  this.name = name;
  this.age = age;
  this.salary = salary;
  console.log(this);
}

const emp3 = new Emplo('mahmut', 35, 20000);
// {
//   "name": "mahmut",
//   "age": 35,
//   "salary": 20000
// }

function Emp(name, age, salary) {
  this.name = name;
  this.age = age;
  this.salary = salary;
  this.showInfos = function () {
    console.log(this.name, this.age, this.salary);
  }
}

const emp4 = new Emp('murat', 40, 40000);
emp4.showInfos();
// murat 40 40000