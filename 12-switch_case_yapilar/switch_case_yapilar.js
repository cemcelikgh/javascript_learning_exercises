const process = 2;

switch (process) {
  case 1:
    console.log("İşlem 1");
    break;
  case 2:
    console.log("İşlem 2");
    break;
  case 3:
    console.log("İşlem 3");
    break;

  default:  // uygun değer bulunmazsa default altındaki kod çalıştırılır
    console.log("Geçersiz işlem");
    break;  // burada break kullanmayabiliriz
}

console.log(" ");

switch (process) {
  case 1:
    console.log("İşlem 1");
    break;
  case 2:
    console.log("İşlem 2");
    // break;  // burada break kullanmazsak aşağıdaki kodu da çalıştırır
  case 3:
    console.log("İşlem 3");
    break;

  default:
    console.log("Geçersiz işlem");
    break;
}