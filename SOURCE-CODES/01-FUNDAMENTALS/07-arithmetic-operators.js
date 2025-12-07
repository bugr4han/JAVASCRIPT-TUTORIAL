/*
----------------------------
    Arithmetic operators
----------------------------
     - Addition "+"
     - Subtraction "-"
     - Multiplication "*"
     - Division "/"
     - Mods "%"
     - Increment "++"
     - Decrement "--"
*/

let a = 10;
let b = 3;

// + Toplama
let toplam = a + b; // 10 + 3 = 13
console.log("Toplama:", toplam);

// - Çıkarma
let fark = a - b; // 10 - 3 = 7
console.log("Çıkarma:", fark);

// * Çarpma
let carpim = a * b; // 10 * 3 = 30
console.log("Çarpma:", carpim);

// / Bölme
let bolum = a / b; // 10 / 3 ≈ 3.333
console.log("Bölme:", bolum);

// % Mod (Kalan)
let kalan = a % b; // 10 % 3 = 1
console.log("Mod (Kalan):", kalan);

// ++ Artırma (Önce artır, sonra kullan)
let x = 5;
console.log("Önce:", x);   // 5
console.log("++x:", ++x);  // 6 (önce artırdı, sonra yazdı)

// -- Azaltma (Sonra azalt)
let y = 5;
console.log("Önce:", y);   // 5
console.log("y--:", y--);  // 5 (önce yazdı, sonra azalttı)
console.log("Sonra:", y);  // 4

// ** Üs Alma (Exponentiation)
let us = a ** b; // 10 ** 3 = 1000
console.log("Üs Alma:", us);

// + -> Toplama
// - -> Çıkarma
// * -> Çarpma 
// / -> Bölme 
// % -> Kalan

console.log(3 + 4.2);
console.log(3 - 3.2);

console.log(3 * 4.5);

console.log(10 / 4);
console.log(10.0 / 4);

console.log(10 % 4);

a = 7;
console.log("a++ : " + a++);
console.log("After a++ value of a : " + a);
console.log("++a : " + ++a);
console.log("After ++a value of a : " + a);