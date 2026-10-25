const o = {};
console.log(o);

const obj = {
  test1: function () {
    console.log('Test 1');
  },
  test2: function () {
    console.log('Test 2');
  }
}
console.log(obj);

const emp = Object.create(obj);
console.log(emp);
emp.name = 'Mustafa';
emp.age = 25;
console.log(emp);

function Person() {
  
}
Person.prototype.test3 = function () {
  console.log('Test 3');
}
Person.prototype.test4 = function () {
  console.log('Test 4');
}
console.log(Person);
console.log(Person.prototype);
const person = new Person;
console.log(person);

function Employee(name, age) {
  this.name = name;
  this.age = age;
}
const emp3 = new Employee('Mustafa', 25);
console.log(emp3);
Employee.prototype = Object.create(Person.prototype);
const emp4 = new Employee('Mustafa', 25);
console.log(emp4);