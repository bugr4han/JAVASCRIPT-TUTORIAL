/*
----------------------------
     Logical operators
----------------------------
     - Logical AND "&&"
     - Logical OR "||"
     - Logical NOT "!"
--------------------------------------------
    A    B   A AND B   A OR B  A XOR B
    1    1      1        1        0
    1    0      0        1        1
    0    1      0        1        1
    0    0      0        0        0
--------------------------------------------
*/

// && (VE) operatörü
console.log("true && true:", true && true);   // true
console.log("true && false:", true && false); // false
console.log("a && b:", a && b);               // false

// || (VEYA) operatörü
console.log("true || false:", true || false); // true
console.log("false || false:", false || false); // false
console.log("a || b:", a || b);               // true

// ! (NOT) operatörü
console.log("!true:", !true);   // false
console.log("!false:", !false); // true
console.log("!a:", !a);         // false
console.log("!b:", !b);         // true

let yas = 20;
let ehliyetVar = true;

// && (VE) operatörü: Yaş 18'den büyük VE ehliyet varsa true
console.log("Yas >= 18 && ehliyetVar:", yas >= 18 && ehliyetVar); // true

// || (VEYA) operatörü: Yaş 18'den büyük VEYA ehliyet varsa true
console.log("Yas >= 18 || ehliyetVar:", yas >= 18 || ehliyetVar); // true

// ! (NOT) operatörü: Ehliyet yoksa true
console.log("!ehliyetVar:", !ehliyetVar); // false

// Daha düşük yaşta örnek
yas = 16;
ehliyetVar = false;

console.log("Yas >= 18 && ehliyetVar:", yas >= 18 && ehliyetVar); // false
console.log("Yas >= 18 || ehliyetVar:", yas >= 18 || ehliyetVar); // false
console.log("!ehliyetVar:", !ehliyetVar); // true