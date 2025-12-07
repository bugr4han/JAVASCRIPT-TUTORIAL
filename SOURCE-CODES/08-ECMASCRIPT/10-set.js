// SET NEDİR?
// Set, sadece benzersiz (unique) değerler tutan bir koleksiyondur.
// Aynı değeri birden fazla kez ekleyemezsin.

// Yeni boş bir Set oluşturuyoruz:
const set = new Set();

// ADD METODU
set.add(true);
set.add(3.14);
set.add("Enes");
set.add(7);
set.add({ username: "enes", password: "1" });
set.add([1, 2, 3, 4]);

// Aynı değeri tekrar eklemeye çalışırsak, Set bunu engeller:
set.add("Enes"); // Bu eklenmez, çünkü zaten var.

// SIZE
console.log("Set'in boyutu (size):", set.size); // Örneğin 6

// DELETE
set.delete("Enes"); // "Enes" değerini siler.
console.log("Silme sonrası boyut:", set.size);

// Dikkat: Object veya Array silerken referans önemlidir, aynı yapıyı yeni oluşturursan silmez:
set.delete([1, 2, 3, 4]); // Silmez çünkü bu farklı bir dizi referansı.

// HAS
console.log("Set 'Ali' içeriyor mu?", set.has("Ali")); // false
console.log("Set 7 içeriyor mu?", set.has(7)); // true

// SET İÇİNDE DÖNGÜ KULLANMA
for (let value of set) {
  console.log("Set elemanı:", value);
}

// Aynı şekilde Array.from ile diziye çevirip forEach ile de dönebiliriz:
const valuesArray = Array.from(set);
valuesArray.forEach((value) => console.log("Array'den dönen:", value));

// SET'DEN ARRAY OLUŞTURMA
const arrayFromSet = Array.from(set);
console.log("Set'den oluşturulan dizi:", arrayFromSet);

// ARRAY'DEN SET OLUŞTURMA
const array = [1, "Enes", true, "Mustafa", 15, [1, 2, 3]];
const newSet = new Set(array);
console.log("Array'den oluşturulan Set:", newSet);
