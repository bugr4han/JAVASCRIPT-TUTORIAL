/*
----------------------------
    Comparison operators
----------------------------
     - Equal to "=="
     - Not equal to "!="
     - Greater than ">"
     - Less than "<"
     - Greater than or equal to ">="
     - Less than or equal to "<="
--------------------------------------------
    A    B   A AND B   A OR B  A XOR B
    1    1      1        1        0
    1    0      0        1        1
    0    1      0        1        1
    0    0      0        0        0
--------------------------------------------
*/

let a = 10;
let b = 20;

// Equal to "=="
// Tür dönüşümü yaparak sadece değerleri karşılaştırır
console.log("a == b:", a == b);         // false
console.log("a == '10':", a == '10');   // true (string '10' sayıya dönüşür)

// Not equal to "!="
// Tür dönüşümü yaparak sadece değerlerin eşit olmamasına bakar
console.log("a != b:", a != b);         // true
console.log("a != '10':", a != '10');   // false (değerler eşit)

// Strict not equal to "!=="
// Tür ve değer farkı varsa true döner
console.log("a !== b:", a !== b);       // true (farklı değer)
// Aynı değer ama farklı tür olduğu için true
console.log("a !== '10':", a !== '10'); // true

// Greater than ">"
console.log("a > b:", a > b);           // false
console.log("b > a:", b > a);           // true

// Less than "<"
console.log("a < b:", a < b);           // true
console.log("b < a:", b < a);           // false

// Greater than or equal to ">="
console.log("a >= 10:", a >= 10);       // true
console.log("b >= 25:", b >= 25);       // false

// Less than or equal to "<="
console.log("a <= 10:", a <= 10);       // true
console.log("b <= 15:", b <= 15);       // false