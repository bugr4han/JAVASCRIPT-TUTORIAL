// Örnek number ve string değerler
let num = 123.456;
let nanValue = NaN;
let bigNum = 9007199254740991;
let stringInt = "42";
let stringFloat = "3.14abc";

// toFixed(): Ondalık basamak sayısını sabitler
console.log("toFixed():", num.toFixed(2));

// toPrecision(): Toplam basamak sayısını ayarlar
console.log("toPrecision():", num.toPrecision(5));

// toExponential(): Bilimsel gösterim yapar
console.log("toExponential():", num.toExponential(2));

// toString(): Sayıyı stringe çevirir
console.log("toString():", num.toString());

// valueOf(): Primitive number değeri döndürür
console.log("valueOf():", num.valueOf());

// Number.isFinite(): Sonlu sayı mı?
console.log("Number.isFinite():", Number.isFinite(num));

// Number.isInteger(): Tam sayı mı?
console.log("Number.isInteger():", Number.isInteger(num));

// Number.isNaN(): NaN mı?
console.log("Number.isNaN():", Number.isNaN(nanValue));

// Number.isSafeInteger(): Güvenli tam sayı mı?
console.log("Number.isSafeInteger():", Number.isSafeInteger(bigNum));

// Number.parseInt(): Stringi tam sayıya çevirir
console.log("Number.parseInt():", Number.parseInt(stringInt));

// Number.parseFloat(): Stringi ondalıklı sayıya çevirir
console.log("Number.parseFloat():", Number.parseFloat(stringFloat));
