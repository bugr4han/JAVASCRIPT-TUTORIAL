/*
----------------------------
    Assignment operators
----------------------------
     - Assignment "="
     - Addition assignment "+="
     - Subtraction assignment "-="
     - Multiplication assignment "*="
     - Division assignment "/="
     - Modulus assignment "%="
----------------------------
*/

let a = 10;      // = Basit atama
// a değişkenine 10 değeri atandı
console.log("= ile atama:", a);

// == Eşitlik karşılaştırması (tür kontrolü yapmaz)
console.log("== karşılaştırma:", a == "10"); 
// true çünkü değerler eşit, türler farklı olsa da

// === Sıkı eşitlik karşılaştırması (hem değer hem tür)
console.log("=== karşılaştırma:", a === "10"); 

// JavaScript'te == ve === farkı
let sayi = 5;         // Number türünde
let metin = "5";      // String türünde

// == (Gevşek eşitlik): Değerler eşitse true döner, türleri kontrol etmez
console.log("== karşılaştırması:");
console.log(sayi == metin);  
// true çünkü "5" stringi otomatik olarak 5 sayısına dönüştürülür

// === (Sıkı eşitlik): Değer VE tür aynıysa true döner
console.log("=== karşılaştırması:");
console.log(sayi === metin); 
// false çünkü biri number (5), diğeri string ("5")

// === doğru kullanım örneği:
let x = 10;
let y = 10;

console.log("x === y:", x === y); 
// true çünkü hem değer hem tür aynı

// === ile nesnelerde dikkat!
let obj1 = { ad: "Ali" };
let obj2 = { ad: "Ali" };

console.log("obj1 === obj2:", obj1 === obj2); 
// false çünkü içerikleri aynı olsa da referansları farklı

let obj3 = obj1;

console.log("obj1 === obj3:", obj1 === obj3); 
// true çünkü aynı nesneye referans veriyorlar