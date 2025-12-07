// Orijinal kullanıcı nesnesi
let kullanici = { isim: "Mehmet", yas: 35, sehir: "İstanbul" };

// ❌ Yanlış yöntem: doğrudan nesneyi değiştiriyorsun (mutasyon)
kullanici.sehir = "Ankara"; // Bu, eski nesneyi değiştirir (immutability bozulur)

// ✅ Doğru yöntem: spread ile yeni nesne oluştur, eskisini bozma
kullanici = { ...kullanici, sehir: "Ankara" };

console.log(kullanici);
// Çıktı: { isim: "Mehmet", yas: 35, sehir: "Ankara" }

// ----------------------------------------------------------------------------------------

const urun = {
  ad: "Laptop",
  fiyat: 15000,
};

// Yeni özellik ekleyerek yeni nesne oluştur
const yeniUrun = {
  ...urun,
  indirim: true,
};

console.log(yeniUrun);
// { ad: 'Laptop', fiyat: 15000, indirim: true }

// ----------------------------------------------------------------------------------------

// 📌 Spread Operatörü ( ... )
// Dizi veya nesneleri genişletmeye (spread etmeye) yarar.
// ------------------------------------------------------
// ✅ Fonksiyona Dizi Elemanlarını Tek Tek Aktarma
let numbers = [10, 20, 30, 40];
function add(a, b, c, d) {
  console.log(a + b + c + d);
}

// 🧱 Eski yöntemle tek tek yazmak gerekir
// add(numbers[0], numbers[1], numbers[2], numbers[3]);

// ✅ Spread ile kolayca dizi elemanlarını fonksiyona aktarabiliriz
add(...numbers);
// Çıktı: 100

/*
    ...numbers → numbers[0], numbers[1], numbers[2], numbers[3]
*/
// ------------------------------------------------------
// ✅ İki Diziyi Birleştirme
const diller1 = ["Java", "C#"];

// const diller2 = ["Php", "Python", diller1[0], diller1[1]];

// Spread ile daha temiz:
const diller2 = ["Php", "Python", ...diller1];
console.log(diller2);
// Çıktı: [ 'Php', 'Python', 'Java', 'C#' ]
// ------------------------------------------------------
// ✅ Destructuring ile Kalan Elemanları Alma

const sayilar = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// İlk iki elemanı al, kalanları başka bir diziye koy
let [a, b, ...kalanSayilar] = sayilar;

console.log(a, b); // Çıktı: 1 2
console.log(kalanSayilar); // Çıktı: [3, 4, 5, 6, 7, 8, 9]
// ------------------------------------------------------
// ✅ Dizi Kopyalama (Referans yerine yeni kopya oluşturur)

const array1 = ["Enes", "Ali", "Veli", "Mehmet"];

// 🧱 Eski yöntem: Tek tek eleman kopyalama
// let array2 = [];
// array2[0] = array1[0]; ...

// ✅ Yeni yöntem: Spread ile dizi kopyalama
const array2 = [...array1];

console.log(array2);
// Çıktı: [ 'Enes', 'Ali', 'Veli', 'Mehmet' ]
// ------------------------------------------------------
