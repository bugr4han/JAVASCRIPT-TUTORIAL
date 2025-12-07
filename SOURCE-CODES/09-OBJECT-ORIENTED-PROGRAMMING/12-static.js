//! STATIC NEDİR?
//! static olarak tanımlanan özellik ve metotlar CLASS'a özgüdür.
//! static olmayanlar ise nesnelere (instance) özgüdür.

//! CLASS: İnsan
class Insan {
  // static property (class'a ait)
  static ulke = "Türkiye";
  static sayac = 0;

  constructor(isim, yas) {
    this.isim = isim;
    this.yas = yas;

    // her nesne oluşturulduğunda sayaç 1 artar
    Insan.sayac++;
  }

  // instance metodu (nesneye ait)
  kendiniTanit() {
    console.log(`Benim adım ${this.isim}, yaşım ${this.yas}`);
  }

  // static metot (class'a ait)
  static toplamInsanSayisi() {
    console.log(`Toplam insan sayısı: ${Insan.sayac}`);
  }

  static ulkeyiGoster() {
    console.log(`Ülke: ${Insan.ulke}`);
  }
}

// İnsan nesneleri
const insan1 = new Insan("Ali", 28);
const insan2 = new Insan("Elif", 32);

insan1.kendiniTanit(); // ✅ instance metodu
insan2.kendiniTanit();

Insan.toplamInsanSayisi(); // ✅ static metot
Insan.ulkeyiGoster();

// ------------------------------------------------------------------------------------------------

//! CLASS: Matematik - Tüm metodlar static
class Matematik {
  static topla(a, b) {
    return a + b;
  }

  static cikar(a, b) {
    return a - b;
  }

  static carp(a, b) {
    return a * b;
  }

  static bol(a, b) {
    return b !== 0 ? a / b : "Sıfıra bölünemez!";
  }
}

// Matematik class'ı (tamamen static, nesne oluşturmaya gerek yok)
console.log("Topla:", Matematik.topla(10, 5));
console.log("Çıkar:", Matematik.cikar(10, 3));
console.log("Çarp:", Matematik.carp(4, 7));
console.log("Böl:", Matematik.bol(10, 2));

// ------------------------------------------------------------------------------------------------

//! CLASS: Araba
class Araba {
  static tekerlekSayisi = 4;

  constructor(marka) {
    this.marka = marka;
  }

  // instance metot
  bilgiGoster() {
    console.log(`${this.marka} markalı arabanın ${Araba.tekerlekSayisi} tekerleği var.`);
  }

  // static metot
  static genelBilgi() {
    console.log(`Genelde arabalar ${Araba.tekerlekSayisi} tekerleklidir.`);
  }
}

// Araba örneği
const araba1 = new Araba("BMW");
araba1.bilgiGoster(); // ✅ instance method
Araba.genelBilgi();   // ✅ static method
