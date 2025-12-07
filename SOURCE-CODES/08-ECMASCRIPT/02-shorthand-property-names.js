// Basit veri
const kitapAdi = "1984";
const yazar = "George Orwell";

// ❌ Uzun yöntem (ES5)
const kitapES5 = {
  kitapAdi: kitapAdi,
  yazar: yazar
};

// ✅ Shorthand Property Names (ES6)
const kitapES6 = {
  kitapAdi,
  yazar
};

console.log("📚 Basit Örnek - ES5:", kitapES5);
console.log("📚 Basit Örnek - ES6:", kitapES6);

// -------------------------------------------------------------------------------

var ad = "Ece";
var soyad = "Yılmaz";
var yas = 27;
var sehir = "Ankara";

// 🔸 ES5 Yöntemi (Uzun ve tekrar içerir)
var kullaniciES5 = {
  ad: ad,
  soyad: soyad,
  yas: yas,
  sehir: sehir,
  selamVer: function() {
    return "Merhaba, ben " + ad + " " + soyad + ", " + sehir + "'de yaşıyorum.";
  },
  adres: {
    il: sehir,
    detay: "Çankaya Mahallesi",
    tamAdres: function() {
      return sehir + ", " + this.detay;
    }
  }
};

// 🔹 ES6 Yöntemi (Shorthand + Shorthand method + iç içe nesne)
const kullaniciES6 = {
  ad,
  soyad,
  yas,
  sehir,
  selamVer() {
    return `Merhaba, ben ${ad} ${soyad}, ${sehir}'de yaşıyorum.`;
  },
  adres: {
    il: sehir,
    detay: "Çankaya Mahallesi",
    tamAdres() {
      return `${sehir}, ${this.detay}`;
    }
  }
};

// Çıktılar
console.log("📦 ES5 Nesnesi:");
console.log(kullaniciES5);
console.log(kullaniciES5.selamVer());
console.log("Tam Adres:", kullaniciES5.adres.tamAdres());

console.log("\n🚀 ES6 Nesnesi:");
console.log(kullaniciES6);
console.log(kullaniciES6.selamVer());
console.log("Tam Adres:", kullaniciES6.adres.tamAdres());