// Orijinal string
let text = "   Hello JavaScript World! 123.456   ";

// trim(): Baş ve sondaki boşlukları siler
let trimmedText = text.trim();

// charAt(): Belirtilen indexteki karakteri döndürür
let firstChar = trimmedText.charAt(0);

// concat(): Stringleri birleştirir
let concatenated = trimmedText.concat(" CONCAT");

// indexOf(): Aranan ifadenin ilk indexini döndürür
let indexJs = trimmedText.indexOf("JavaScript");

// lastIndexOf(): Aranan ifadenin son geçtiği indexi döndürür
let lastIndexO = trimmedText.lastIndexOf("o");

// toUpperCase(): Tüm harfleri büyük yapar
let upper = trimmedText.toUpperCase();

// toLowerCase(): Tüm harfleri küçük yapar
let lower = trimmedText.toLowerCase();

// slice(): Belirtilen aralıkta parça alır
let sliced = trimmedText.slice(0, 5);

// substring(): Slice benzeri, negatif kabul etmez
let subStr = trimmedText.substring(6, 16);

// replace(): İlk eşleşeni değiştirir
let replaced = trimmedText.replace("World", "Universe");

// split(): Stringi diziye çevirir
let splitted = trimmedText.split(" ");

// valueOf(): Primitive string değeri döndürür
let value = trimmedText.valueOf();

// startsWith(): Belirtilen ifade ile başlıyor mu?
let starts = trimmedText.startsWith("Hello");

// endsWith(): Belirtilen ifade ile bitiyor mu?
let ends = trimmedText.endsWith("456");

// at(): Verilen indexteki karakteri döndürür (negatif destekler)
let lastChar = trimmedText.at(-1);

// charCodeAt(): Karakterin UTF-16 kodunu döndürür
let charCode = trimmedText.charCodeAt(1);

// codePointAt(): Unicode code point döndürür
let codePoint = trimmedText.codePointAt(1);

// substr(): Başlangıç ve uzunluğa göre parça alır (deprecated)
let substrResult = trimmedText.substr(0, 5);

// trimStart(): Baştaki boşlukları siler
let trimStartResult = text.trimStart();

// trimEnd(): Sondaki boşlukları siler
let trimEndResult = text.trimEnd();

// padStart(): Başa karakter ekler
let paddedStart = "5".padStart(3, "0");

// padEnd(): Sona karakter ekler
let paddedEnd = "5".padEnd(3, "0");

// repeat(): Stringi tekrarlar
let repeated = "JS".repeat(3);

// replaceAll(): Tüm eşleşmeleri değiştirir
let replaceAllResult = "a-b-a-b".replaceAll("a", "x");

// includes(): İçeriyor mu?
let includesJs = trimmedText.includes("JavaScript");

// search(): Regex ile arama yapar
let searchResult = trimmedText.search(/World/);

// match(): Regex eşleşmesini döndürür
let matchResult = trimmedText.match(/o/g);

// matchAll(): Tüm regex eşleşmelerini iterator olarak döndürür
let matchAllResult = [...trimmedText.matchAll(/o/g)];

// isWellFormed(): String geçerli Unicode mu?
let wellFormed = trimmedText.isWellFormed();

// toWellFormed(): Stringi geçerli Unicode hale getirir
let wellFormedText = trimmedText.toWellFormed();

// Number örneği
let num = 123.456;

// toFixed(): Ondalık basamak sayısını sabitler
let fixed = num.toFixed(2);

// toPrecision(): Toplam basamak sayısını ayarlar
let precision = num.toPrecision(4);

// toExponential(): Bilimsel gösterim yapar
let exponential = num.toExponential(2);

// toString(): Değeri stringe çevirir
let numToString = num.toString();

// Konsola yazdırma
console.log({
  trimmedText,
  firstChar,
  concatenated,
  indexJs,
  lastIndexO,
  upper,
  lower,
  sliced,
  subStr,
  replaced,
  splitted,
  value,
  starts,
  ends,
  lastChar,
  charCode,
  codePoint,
  substrResult,
  trimStartResult,
  trimEndResult,
  paddedStart,
  paddedEnd,
  repeated,
  replaceAllResult,
  includesJs,
  searchResult,
  matchResult,
  matchAllResult,
  wellFormed,
  wellFormedText,
  fixed,
  precision,
  exponential,
  numToString
});
