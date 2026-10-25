let sayı1, sayı2;
arr = [100, 200, 300, 400];

sayı1 = arr[0];
sayı2 = arr[1];
console.log(sayı1, sayı2);  //  100 200

let sayı3, sayı4;

[sayı3, sayı4] = arr;
console.log(sayı3, sayı4);  //  100 200

let [sayı5, sayı6] = arr;
console.log(sayı5, sayı6);  //  100 200



const sayılar = {
  a: 10,
  b: 20,
  c: 30,
  d: 40,
  e: 50,
}

const {a, c, e} = sayılar;
console.log(a, c, e);  //  10 30 50

const {a:sayı7, b:sayı8, c:sayı9} = sayılar;
console.log(sayı7, sayı8, sayı9);  //  10 30 50



const getLangs = () => ["Phyton", "Java", "C++"];

const [lang1, lang2, lang3] = getLangs();
console.log(lang1, lang2, lang3);  //  Pyton, Java, C++


const şahıs = {
  ad: "Mustafa Murat",
  "doğum yılı": 1993,
  maaş: 60000,
  bilgileriGöster: () => console.log("Bilgiler: ...")
}

const {ad:firstName, ["doğum yılı"]:birthYear, maaş:salary, bilgileriGöster:showInfos} = şahıs;
console.log(firstName, birthYear, salary);  //  Mustafa Murat 1993 60000
showInfos();  //  Bilgiler: ...