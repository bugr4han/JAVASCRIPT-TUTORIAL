/*
----------------------------
    Bitwise Operators (JS)
----------------------------
 - Bitwise AND           "&"
 - Bitwise OR            "|"
 - Bitwise XOR           "^"
 - Bitwise NOT           "~"
 - Left shift            "<<"
 - Right shift           ">>"
 - Unsigned right shift  ">>>"
 - AND assignment        "&="
 - OR assignment         "|="
 - XOR assignment        "^="
 - Left shift assign     "<<="
 - Right shift assign    ">>="
 - Unsigned RS assign    ">>>="
--------------------------------------------
    A    B   A & B   A | B   A ^ B
    1    1     1       1       0
    1    0     0       1       1
    0    1     0       1       1
    0    0     0       0       0
--------------------------------------------
*/

// Bitwise Operations in JavaScript

let b = 12; // 1100 binary
let c = 5;  // 0101 binary
let result; // Variable for bitwise operations

// Bitwise AND
result = b & c; // 1100 & 0101 = 0100
console.log("Bitwise AND : " + result); // 4

// Bitwise OR
result = b | c; // 1100 | 0101 = 1101
console.log("Bitwise OR : " + result); // 13

// Bitwise XOR
result = b ^ c; // 1100 ^ 0101 = 1001
console.log("Bitwise XOR : " + result); // 9

// Bitwise NOT
result = ~b; // ~1100 = ...0011 (inverts all bits)
console.log("Bitwise NOT : " + result); // -13 (two's complement)

// Left shift
result = b << 2; // 1100 << 2 = 110000
console.log("Left shift : " + result); // 48

// Right shift
result = b >> 2; // 1100 >> 2 = 0011
console.log("Right shift : " + result); // 3

// Bitwise AND assignment
b &= c; // b = b & c
console.log("Bitwise AND assignment : " + b); // 4

// Bitwise OR assignment
b |= c; // b = b | c
console.log("Bitwise OR assignment : " + b); // 5

// Bitwise XOR assignment
b ^= c; // b = b ^ c
console.log("Bitwise XOR assignment : " + b); // 0

// Left shift assignment
b <<= 1; // b = b << 1
console.log("Left shift assignment : " + b); // 0

// Right shift assignment
b = 5;    // reset for clear result
b >>= 1;  // b = b >> 1
console.log("Right shift assignment : " + b); // 2

// --- Ekstra: Unsigned Right Shift (>>>) ---
let x = -8; // in binary: 11111111111111111111111111111000
let unsignedResult = x >>> 2; // shift without preserving sign
console.log("Unsigned Right Shift : " + unsignedResult); // 1073741822

// --- Ekstra: Unsigned Right Shift Assignment (>>>=) ---
x >>>= 1; // same as x = x >>> 1
console.log("Unsigned Right Shift Assignment : " + x); // 536870911

// Ekstra örnekler
let a2 = 5; // 0101
let b2 = 3; // 0011

// Bitwise AND
let andResult = a2 & b2;
console.log("5 & 3 = " + andResult); // 1

// Bitwise OR
let orResult = a2 | b2;
console.log("5 | 3 = " + orResult); // 7

// Bitwise XOR
let xorResult = a2 ^ b2;
console.log("5 ^ 3 = " + xorResult); // 6