// Örnek veri
const urunler = [
  { id: 1, name: "Kalem", fiyat: 5 },
  { id: 2, name: "Defter", fiyat: 10 },
  { id: 3, name: "Silgi", fiyat: 2 },
  { id: 4, name: "Kalemtraş", fiyat: 7 },
];

// .find(): Şartı sağlayan ilk elemanı bulur
const bulunan = urunler.find((urun) => urun.fiyat > 5);
console.log(".find():", bulunan); // { id: 2, name: "Defter", fiyat: 10 }

// .some(): En az bir eleman koşulu sağlıyorsa true döner
console.log(".some() < 2:", urunler.some((urun) => urun.fiyat < 2)); // false
console.log(".some() > 9:", urunler.some((urun) => urun.fiyat > 9)); // true

// .every(): Tüm elemanlar koşulu sağlıyorsa true döner
console.log(".every() > 1:", urunler.every((urun) => urun.fiyat > 1)); // true
console.log(".every() < 10:", urunler.every((urun) => urun.fiyat < 10)); // false

// .includes() örneği (name içinde "Kalem" geçiyor mu?) → string üzerinde
console.log(".includes() (some):", urunler.some((urun) => urun.name.includes("Kalem"))); // true
console.log(".includes() (every):", urunler.every((urun) => urun.name.includes("Kalem"))); // false

// .map(): Her elemandan yeni bir dizi oluşturur
const urunBilgileri = urunler.map((urun) => `${urun.name} fiyatı ${urun.fiyat} liradır.`);
console.log(".map():", urunBilgileri);
// ["Kalem fiyatı 5 liradır.", "Defter fiyatı 10 liradır.", "Silgi fiyatı 2 liradır.", "Kalemtraş fiyatı 7 liradır."]

// .filter(): Belirli bir koşulu sağlayanları döndürür
const kalemUrunleri = urunler.filter((urun) => urun.name.includes("Kalem"));
console.log(".filter():", kalemUrunleri);
// [{ id: 1, name: "Kalem", fiyat: 5 }, { id: 4, name: "Kalemtraş", fiyat: 7 }]

// .filter() + .map(): Zincirleme kullanım
const kalemBilgileri = urunler
  .filter((urun) => urun.name.includes("Kalem"))
  .map((urun) => `${urun.name} fiyatı ${urun.fiyat} liradır.`);
console.log(".filter().map():", kalemBilgileri);
// ["Kalem fiyatı 5 liradır.", "Kalemtraş fiyatı 7 liradır."]

// .reduce(): Tüm elemanlardan tek bir değer üretir

// Toplam fiyat
const toplamFiyat = urunler.reduce((toplam, urun) => toplam + urun.fiyat, 0);
console.log(".reduce() toplam fiyat:", toplamFiyat); // 24

// Ürün isimlerini tek satırda birleştirme
const urunIsimleri = urunler.reduce((isimler, urun) => isimler + " " + urun.name, "Ürün İsimleri:");
console.log(".reduce() ürün isimleri:", urunIsimleri);
// "Ürün İsimleri: Kalem Defter Silgi Kalemtraş"

// Ürün açıklamalarını içeren yeni bir dizi
const urunAciklamalari = urunler.reduce((liste, urun) => {
  return [...liste, `${urun.name} ${urun.fiyat} liradır.`];
}, []);
console.log(".reduce() açıklamalar:", urunAciklamalari);
// ["Kalem 5 liradır.", "Defter 10 liradır.", "Silgi 2 liradır.", "Kalemtraş 7 liradır."]