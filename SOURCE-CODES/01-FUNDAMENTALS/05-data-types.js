// Veri Türleri (Data Types)
// ==========================================
// 🟢 Primitive (İlkel) Veri Türleri
// ==========================================
// Primitive türler doğrudan değeri tutar.
// Bu türler immutable'dır (değiştirilemez).
// Değerler bellekte stack üzerinde saklanır.

// 1. string     → Metinsel veri tipidir.
// 2. number     → Sayısal veri (tamsayı veya ondalıklı).
// 3. boolean    → true veya false değerini alır.
// 4. undefined  → Değişken tanımlanmış ama değer atanmamıştır.
// 5. null       → Bilinçli olarak boş bırakılmış bir değerdir.
// 6. bigint     → Çok büyük tamsayılar için kullanılır.
// 7. symbol     → Benzersiz ve değiştirilemez tanımlayıcı oluşturur.

// ==========================================
// 🔵 Reference (Referans) Veri Türleri
// ==========================================
// Referans türleri bellekte adres (referans) ile tutulur.
// Değişken, değerin kendisini değil, onu işaret eden adresi taşır.
// Bu türler mutable’dır (değiştirilebilir).
// Veriler heap bellekte saklanır, referansı stack'te tutulur.

// 1. object     → Ana referans veri türüdür. Anahtar-değer çifti içerir.
// 2. array      → Sıralı veri listesi tutar. Aslında bir object türüdür.
// 3. function   → JavaScript’te fonksiyonlar da birer object’tir.
// 4. date, map, set, regexp → Özel yapılar da referans türlerine girer.

// 1. String (Metin) - Metinsel verileri ifade eder.
let isim = "Ahmet";
let soyad = 'Yılmaz';
console.log("Değer (String - isim +):", isim);          // Ahmet
console.log("Tür (String - isim):", typeof isim);     // string
console.log("Değer (String - soyad):", soyad);        // Yılmaz
console.log("Tür (String - soyad):", typeof soyad);   // string

// 2. Number (Sayı) - Tam sayılar veya ondalıklı sayılardır.
let yas = 25;
let maas = 4250.50;
console.log("Değer (Number - yas):", yas);            // 25
console.log("Tür (Number - yas):", typeof yas);       // number
console.log("Değer (Number - maas):", maas);          // 4250.5
console.log("Tür (Number - maas):", typeof maas);     // number

//3. Boolean (Mantıksal) - Sadece iki değer alır: true (doğru) veya false (yanlış).
let aktifMi = true;
let yasliMi = false;
console.log("Değer (Boolean - aktifMi):", aktifMi);        // true
console.log("Tür (Boolean - aktifMi):", typeof aktifMi);   // boolean
console.log("Değer (Boolean - yasliMi):", yasliMi);        // false
console.log("Tür (Boolean - yasliMi):", typeof yasliMi);   // boolean

// 4. Null (Boş - bilinçli olarak yok) - Bir değişkene "boş" değer atamak için kullanılır.
let araba = null; 
console.log("Değer (Null):", araba);                 // null
console.log("Tür (Null):", typeof araba);            // object - Bu bir HATA!


// 5. Undefined (Tanımsız) - Bir değişken tanımlanmış ama henüz bir değer atanmamışsa undefined olur.
let telefon;
console.log("Değer (Undefined):", telefon);          // undefined
console.log("Tür (Undefined):", typeof telefon);     // undefined


// 6. Object (Nesne) - Birden fazla veriyi bir arada tutmak için kullanılır (anahtar:değer çiftleri şeklinde).
let kisi = {
    ad: "Mehmet",
    yas: 30,
    evliMi: false
};
console.log("Değer (Object):", kisi);                // { ad: 'Mehmet', yas: 30, evliMi: false }
console.log("Tür (Object):", typeof kisi);           // object
console.log("kisi.ad:", kisi.ad);                    // Mehmet
let rakamlar = [1,2,3,4,5];
console.log("Tür Rakamlar (Object):", typeof rakamlar);           // object

/*
7. Function (Fonksiyon) - Belirli bir işi yapan kod bloklarıdır.
    - Bir tür "nesne"dir ama typeof sonucu "function" döner.
*/
function topla(a, b) {
    return a + b;
}
console.log("Değer (Function):", topla);             // function topla(a, b) { return a + b; }
console.log("Tür (Function):", typeof topla);        // function
console.log("topla(5, 3):", topla(5, 3));             // 8



// ----------------------------------------------------------
// Anlatım 2 : 
// =====================
// Değer (Primitive) Tipler
// =====================
// number, string, boolean, null, undefined, symbol, bigInt

let sayi1 = 10;
let sayi2 = sayi1; // Değeri kopyalanır, bağımsız olur

sayi2 = 20;
console.log("sayi1:", sayi1); // 10
console.log("sayi2:", sayi2); // 20
// sayi1 değişmedi çünkü primitive tipler bellekte ayrı yer kaplar (kopyalanır)

let metin1 = "Merhaba";
let metin2 = metin1; // Kopyalama
metin2 = "Selam";
console.log("metin1:", metin1); // "Merhaba"
console.log("metin2:", metin2); // "Selam"

// =====================
// Referans (Non-Primitive) Tipler
// =====================
// object, array, function

let dizi1 = [1, 2, 3];
let dizi2 = dizi1; // Referans kopyalanır, aynı adresi gösterir

dizi2.push(4);
console.log("dizi1:", dizi1); // [1, 2, 3, 4]
console.log("dizi2:", dizi2); // [1, 2, 3, 4]
// dizi1 de değişti çünkü dizi2 onunla aynı adresi gösteriyor (aynı referans)

let obje1 = { ad: "Ali" };
let obje2 = obje1;

obje2.ad = "Veli";
console.log("obje1:", obje1); // { ad: "Veli" }
console.log("obje2:", obje2); // { ad: "Veli" }
// obje1 de değişti çünkü obje2 aynı nesneye referans verir

// =====================
// NOT: Referans Tiplerde Kopyalama için spread veya structuredClone kullanılabilir
// =====================

let orijinal = [10, 20, 30];
let kopya = [...orijinal]; // spread ile yeni bir kopya oluşturulur
kopya.push(40);

console.log("orijinal:", orijinal); // [10, 20, 30]
console.log("kopya:", kopya);       // [10, 20, 30, 40]

// Object için:
let kisi1 = { isim: "Ahmet", yas: 30 };
let kisiKopya = { ...kisi1 };
kisiKopya.yas = 40;

console.log("kisi:", kisi1);         // { isim: "Ahmet", yas: 30 }
console.log("kisiKopya:", kisiKopya); // { isim: "Ahmet", yas: 40 }

// https://duygutemur.medium.com/javascript-primitif-ve-referans-tipleri-primitives-vs-reference-types-3b043f2845d0