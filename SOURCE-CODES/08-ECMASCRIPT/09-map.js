// Map veri yapısı: Key (anahtar) - Value (değer) çiftleriyle çalışır
// Anahtarlar her türden olabilir: string, number, boolean, object vs.

const map1 = new Map(); // Yeni bir Map oluşturduk

// SET → Map'e veri eklemek
map1.set(34, "İstanbul");
map1.set(35, "İzmir");
map1.set(6, "Ankara");
map1.set(1, "Adana");

// Obje anahtar olarak kullanılabilir:
let key = { username: "Enes" };
map1.set(key, "Obje");

// GET → Map'ten veri almak
console.log("34:", map1.get(34)); // İstanbul
console.log("Objenin değeri:", map1.get(key)); // Obje

// SIZE → Map'in eleman sayısı
console.log("Map boyutu:", map1.size); // 5

// DELETE → Belirli bir anahtarı siler
map1.delete(6);
console.log("Silme sonrası boyut:", map1.size); // 4

// HAS → Belirli bir anahtarın var olup olmadığını kontrol eder
console.log("35 var mı?:", map1.has(35)); // true
console.log("99 var mı?:", map1.has(99)); // false

// For...of ile Map üzerinde dönme
for (let [key, value] of map1) {
  console.log("Key:", key, "| Value:", value);
}

// Map'teki sadece anahtarlar
for (let key of map1.keys()) {
  console.log("Key:", key);
}

// Map'teki sadece değerler
for (let value of map1.values()) {
  console.log("Value:", value);
}

// forEach ile dönme
map1.forEach((value, key) => {
  console.log("forEach →", key, value);
});

// Map → Array'e çevirme
const arrayFromMap = Array.from(map1);
console.log("Map'ten array'e:", arrayFromMap);

// Array → Map'e çevirme
const array2 = [
  [10, "Eskişehir"],
  [16, "Bursa"],
];
const newMap = new Map(array2);
console.log("Yeni Map:", Array.from(newMap));

// Bonus: destructuring örneği
let exampleArray = [101, "Deneme"];
let [plaka, sehir] = exampleArray;
console.log("Destructuring:", plaka, sehir);
