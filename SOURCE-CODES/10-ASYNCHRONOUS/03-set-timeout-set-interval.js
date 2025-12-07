// Asenkron JavaScript - setTimeout Örneği
// setTimeout, belirli bir süre sonra bir kez çalışacak kodu tanımlar.
// Süre milisaniye cinsindendir (1000 ms = 1 saniye).

console.log("1. Zamanlama işlemi başlıyor...");

setTimeout(() => {
  console.log("2. Bu mesaj 2 saniye sonra geldi.");
}, 2000);

console.log("3. setTimeout ayarlandı, diğer kodlar çalışmaya devam ediyor.");

// -------------------------------------------------------------------------------------------

setTimeout(function () {
  console.log("Naber");
}, 5000);

let i = 0;
let value = setInterval(function () {
  i++;
  console.log("Sayı:", i);
}, 1000);
document.getElementById("btn").addEventListener("click", function () {
  clearInterval(value);
});
