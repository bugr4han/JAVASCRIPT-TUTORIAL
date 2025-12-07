// 1. String'e Dönüştürme (To String)
let sayi = 123;
let boolDeger = true;

console.log("sayi:", sayi, "=>", typeof sayi);
let str1 = String(sayi);         // "123"
let str2 = sayi.toString();      // "123"
let str3 = String(boolDeger);    // "true"

console.log("String(sayi):", str1, "=>", typeof str1);
console.log("sayi.toString():", str2, "=>", typeof str2);
console.log("String(boolDeger):", str3, "=>", typeof str3);

// 2. Sayıya Dönüştürme (To Number)
let strSayi = "42";
let strSayi2 = "42.5";
let kelime = "merhaba";

let num1 = Number(strSayi);      // 42
let num2 = parseInt(strSayi2);   // 42
let num3 = parseFloat(strSayi2); // 42.5
let num4 = +strSayi;             // 42
let num5 = Number(kelime);       // NaN (Not a Number)

console.log("Number('42'):", num1);
console.log("parseInt('42.5'):", num2);
console.log("parseFloat('42.5'):", num3);
console.log("+strSayi:", num4);
console.log("Number('merhaba'):", num5);

// 3. Boolean'a Dönüştürme (To Boolean)
// False değerler: false, 0, "", null, undefined, NaN
// Diğer her şey true sayılır

console.log("Boolean(0):", Boolean(0));           // false
console.log("Boolean(''):", Boolean(""));         // false
console.log("Boolean(null):", Boolean(null));     // false
console.log("Boolean(undefined):", Boolean(undefined)); // false
console.log("Boolean(NaN):", Boolean(NaN));       // false

console.log("Boolean(1):", Boolean(1));           // true
console.log("Boolean('merhaba'):", Boolean("merhaba")); // true
console.log("Boolean([]):", Boolean([]));         // true
console.log("Boolean({}):", Boolean({}));         // true

// 4. Otomatik (Zorunlu) Tür Dönüşümü (Type Coercion)
console.log("'5' + 3:", '5' + 3);   // "53" → string birleştirme
console.log("'5' - 3:", '5' - 3);   // 2   → string '5' sayıya dönüşür
console.log("'5' * '2':", '5' * '2'); // 10 → ikisi de sayıya dönüşür
console.log("true + 1:", true + 1); // 2   → true → 1
console.log("false + 1:", false + 1); // 1 → false → 0

// 5. typeof ile veri türünü kontrol etme
let veri = "123";
console.log("typeof veri:", typeof veri);         // string
veri = Number(veri);
console.log("typeof veri sonra:", typeof veri);   // number

// === Type Conversion Kavramları ===

// **Explicit Type Conversion** (Açık Tür Dönüşümü):
// Geliştirici tarafından açıkça yapılan dönüşümdür.
let explicit1 = String(456);  // "456"
let explicit2 = Number("99"); // 99
let explicit3 = Boolean(0);   // false

// **Implicit Type Conversion** (Örtük Tür Dönüşümü):
// JavaScript'in otomatik olarak yaptığı dönüşümdür.
let implicit1 = '10' + 5;     // "105" (string birleştirme)
let implicit2 = '10' - 5;     // 5   (string → number)
let implicit3 = true + 1;     // 2   (boolean → number)

console.log("Explicit:", explicit1, explicit2, explicit3);
console.log("Implicit:", implicit1, implicit2, implicit3);