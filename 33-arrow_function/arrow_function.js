const Hi = function () {
  console.log("Hi");
}

Hi();  //  Hi


const merhaba = () => {
  console.log("Merhaba");
}

merhaba();  //  Merhaba



const selamlama = (firstName, lastName) => {
  console.log("Merhaba", firstName, lastName);
}

selamlama("Murat", "Coşkun");  //  Merhaba Murat Coşkun



const karşılama = firstName => {  // fonksiyon tek parametre alıyorsa parantezleri kaldırabiliriz
  console.log("Merhaba", firstName);
}

karşılama("Murat");  //  Merhaba Murat



const greeting = firstName => console.log("Merhaba", firstName);  //  fonksiyonumuzun içindeki kodumuz tek satır ise çengelli parantezleri kaldırabiliriz

greeting("Murat");  //  Merhaba Murat


const meeting = (firstName, lastName) => console.log("Merhaba", firstName, lastName);  //  fonksiyonumuzun içindeki kodumuz tek satır ise çengelli parantezleri kaldırabiliriz. Not: iki değişken olduğu için parantezleri tekrar koyduk.

meeting("Murat", "Coşkun");  //  Merhaba Murat Coşkun



const küp = x => {
  return x * x * x;
}

console.log(küp(4));  //  64


const cube = x => x * x * x;  //  kodumuz tek satırsa VE return işlemi yapıyorsak çengelli parantezleri kaldırabiliriz.

console.log(cube(4));  //  64