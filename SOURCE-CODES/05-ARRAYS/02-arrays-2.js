// Dizi tanımlamaları
let sayilar = [0,1,2,3,4,5,6,7,8,9];

let dizi1 = [];                         // Boş dizi (literal)
let dizi2 = new Array();               // Boş dizi (constructor)
let dizi3 = ["Enes", "Ali"];           // Elemanlı dizi (literal)
let dizi4 = new Array("Enes", "Ali");  // Elemanlı dizi (constructor)
let dizi5 = new Array(5);              // [ <5 empty items> ]

// 1. Normal for döngüsü
let result1 = 0;
for (let i = 0; i < sayilar.length; i++) {
    result1 += sayilar[i];
}
console.log("1. Normal for:", result1);

// 2. for...of döngüsü
let result2 = 0;
for (let sayi of sayilar) {
    result2 += sayi;
}
console.log("2. for...of:", result2);

// 3. forEach (function ile)
let result3 = 0;
sayilar.forEach(function(sayi) {
    result3 += sayi;
});
console.log("3. forEach (function):", result3);

// 4. forEach (arrow function ile)
let result4 = 0;
sayilar.forEach(sayi => {
    result4 += sayi;
});
console.log("4. forEach (arrow):", result4); 