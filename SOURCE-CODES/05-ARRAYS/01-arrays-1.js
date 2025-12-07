// Dizi (Array) Nedir?
// Birden fazla veriyi tek bir değişkende saklamamıza olanak sağlar.

let value; // İşlemler sonucu buraya atacağız

// Dizi Tanımlama
const numbers = [43, 56, 33, 23, 44, 35, 5]; // Sayı dizisi
const langs = ["Python", "Java", "C++", "JavaScript"]; // String dizisi
const mixed = ["Merhaba", 22, null, undefined, 3.14]; // Karışık veri tipleri içeren dizi

// Dizi Uzunluğu (kaç eleman var?)
value = numbers.length; // 7

// İndeksleme (elemanlara erişim)
// Not: İndeksler 0'dan başlar
value = numbers[0]; // İlk eleman: 43
value = numbers[2]; // Üçüncü eleman: 33
value = numbers[numbers.length - 1]; // Son eleman: 5

// Bir elemanı değiştirme
numbers[2] = 1000; // 33 yerine artık 1000 var

// Dizi içeriğini tamamen görme
value = numbers; // [43, 56, 1000, 23, 44, 35, 5]

// Sonucu konsola yazdıralım
console.log(value);