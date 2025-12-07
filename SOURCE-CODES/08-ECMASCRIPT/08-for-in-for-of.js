// 📌 Dizi: İsimler listesi
let names = ["Enes", "Ali", "Yusuf", "Betül", "Ceyda"];

// ✅ 1. forEach Döngüsü (en sık kullanılan)
// Dizi elemanlarını tek tek işler

// Uzun hali:
names.forEach(function (name) {
  console.log(name);
});

// Kısa hali (Arrow Function ile):
names.forEach((name) => {
  console.log("name");
});

// Daha Kısa hali (Arrow Function ile):
names.forEach((name) => console.log(name));

// ✅ 2. for-in Döngüsü
// Dizi üzerinde indeks (index) numaralarında gezinir (in -> indexin kısaltması gibi)
for (let index in names) {
  console.log(index, names[index]);
}

// ✅ 3. for-of Döngüsü
// Dizi elemanları üzerinde direkt olarak gezinir (indeks değil, değer verir)
for (let isim of names) {
  console.log(isim, names.indexOf(isim));
}
