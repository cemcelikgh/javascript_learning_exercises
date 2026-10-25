const obj1 = {
  number1: 10,
  number2: 20
}

const obj2 = {
  number1: 30,
  number2: 40
}

function addNumbers(number3, number4) {
  console.log(this);
  console.log(this.number1);
  console.log(this.number1, this.number2, number3, number4);
}

addNumbers();

console.log(''); console.log('');

addNumbers.call(obj1, 100, 200)

console.log('');

addNumbers.call(obj2, 100, 200)

console.log(''); console.log('');

addNumbers.apply(obj1, [100,200]);

console.log('');

arr1 = [100, 200]
addNumbers.apply(obj1, arr1);

console.log(''); console.log('');

// const obj1 = {
//   number1: 10,
//   number2: 20
// }
function getNumbersTotal(number3, number4) {
  return this.number1, this.number2, number3, number4
}

const copyFunc1 = getNumbersTotal.bind(obj1); // bind, getNumbersTotal'ın kopya fonksiyonunu oluşturdu

console.log(copyFunc1);

console.log('');

console.dir(copyFunc1); // dir ile konsolda copyFunc1 daha detaylı görünüyor. bound ifadesinden getNumbersTotal'ın kopyası olduğunu anladık.

console.log(copyFunc1(100, 200));