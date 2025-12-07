// Başlangıç dizisi
let arr = [1, 2, 3, 4, 5];

// push(): Sona eleman ekler
arr.push(6);
console.log("push():", arr);

// unshift(): Başa eleman ekler
arr.unshift(0);
console.log("unshift():", arr);

// pop(): Sondan eleman siler
arr.pop();
console.log("pop():", arr);

// shift(): Baştan eleman siler
arr.shift();
console.log("shift():", arr);

// splice(): Belirtilen indexten eleman siler/ekler
arr.splice(2, 1, 99);
console.log("splice():", arr);

// find(): Şarta uyan ilk elemanı döndürür
console.log("find():", arr.find(n => n > 3));

// some(): En az bir eleman şartı sağlıyor mu?
console.log("some():", arr.some(n => n > 4));

// every(): Tüm elemanlar şartı sağlıyor mu?
console.log("every():", arr.every(n => n > 0));

// filter(): Şarta uyanları yeni diziye alır
console.log("filter():", arr.filter(n => n > 2));

// map(): Her elemana işlem uygular
console.log("map():", arr.map(n => n * 2));

// reduce(): Diziyi tek değere indirger
console.log("reduce():", arr.reduce((t, n) => t + n, 0));

// toString(): Diziyi string yapar
console.log("toString():", arr.toString());

// join(): Özel ayraçla string yapar
console.log("join():", arr.join(" - "));

// concat(): Dizileri birleştirir
console.log("concat():", arr.concat([7, 8]));

// slice(): Dizinin bir bölümünü alır
console.log("slice():", arr.slice(1, 4));

// reverse(): Diziyi ters çevirir
arr.reverse();
console.log("reverse():", arr);

// indexOf(): Elemanın ilk indexini döndürür
console.log("indexOf():", arr.indexOf(99));

// lastIndexOf(): Elemanın son indexini döndürür
arr.push(99);
console.log("lastIndexOf():", arr.lastIndexOf(99));

// includes(): Eleman var mı?
console.log("includes():", arr.includes(3));

// at(): Verilen indexteki elemanı döndürür
console.log("at():", arr.at(-1));

// copyWithin(): Dizinin bir kısmını başka yere kopyalar
let copyArr = [1, 2, 3, 4, 5];
copyArr.copyWithin(0, 3);
console.log("copyWithin():", copyArr);

// flat(): İç içe dizileri düzleştirir
let nested = [1, [2, [3, 4]]];
console.log("flat():", nested.flat(2));

// toSpliced(): Orijinali bozmadan splice yapar
console.log("toSpliced():", arr.toSpliced(1, 1));

// findIndex(): Şarta uyan ilk elemanın indexi
console.log("findIndex():", arr.findIndex(n => n === 99));

// findLast(): Şarta uyan son eleman
console.log("findLast():", arr.findLast(n => n > 3));

// findLastIndex(): Şarta uyan son index
console.log("findLastIndex():", arr.findLastIndex(n => n > 3));

// forEach(): Her eleman için işlem yapar
arr.forEach(n => console.log("forEach():", n));

// sort(): Diziyi sıralar (string mantığı)
let sortArr = [10, 3, 25, 1];
sortArr.sort((a, b) => a - b);
console.log("sort():", sortArr);

// toSorted(): Orijinali bozmadan sıralar
console.log("toSorted():", sortArr.toSorted((a, b) => b - a));

// toReversed(): Orijinali bozmadan ters çevirir
console.log("toReversed():", sortArr.toReversed());

// length: Eleman sayısı
console.log("length:", arr.length);

// delete array[index]: Belirtilen indexi siler (boşluk bırakır)
delete arr[1];
console.log("delete array[index]:", arr);