let value;

const programmer = {

  name : "Mustafa Murat Coşkun",
  age : 25,
  email : "coskun.m.murat@gmail.com",
  langs : ["Phyton", "Java", "JavaScript"],

  address : {
    city : "Anakara",
    street : "Bahçelievler"
  },

  work : function(){
    console.log("Programcı çalışıyor...");
  }

};

value = programmer;
console.log(value);

console.log(programmer.email);
console.log(programmer["email"]);
console.log(programmer.langs);
console.log(programmer.address.city);

programmer.work();


const programmers = [
  {ad : "Mustafa Murat", yas : "25"},
  {ad : "Coşkun", yas : "27"}
];

console.log(programmers[0]);
console.log(programmers[0].ad);