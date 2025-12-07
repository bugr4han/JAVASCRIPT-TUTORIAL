// Matematiksel sabitler
console.log("Math.E:", Math.E); // Euler sayısı
console.log("Math.PI:", Math.PI); // Pi sayısı

let num = 4.7;
let negativeNum = -10;
let numbers = [3, 7, 2, 9, 5];

// Math.floor(): Aşağı yuvarlar
console.log("Math.floor():", Math.floor(num));

// Math.ceil(): Yukarı yuvarlar
console.log("Math.ceil():", Math.ceil(num));

// Math.round(): En yakına yuvarlar
console.log("Math.round():", Math.round(num));

// Math.max(): En büyük değeri bulur
console.log("Math.max():", Math.max(...numbers));

// Math.min(): En küçük değeri bulur
console.log("Math.min():", Math.min(...numbers));

// Math.random(): 0–1 arası rastgele sayı üretir
console.log("Math.random():", Math.random());

// Math.abs(): Mutlak değer alır
console.log("Math.abs():", Math.abs(negativeNum));

// Math.sqrt(): Karekök alır
console.log("Math.sqrt():", Math.sqrt(16));

// Math.pow(): Üs alma işlemi yapar
console.log("Math.pow():", Math.pow(2, 3));

// Math.exp(): e üzeri x hesaplar
console.log("Math.exp():", Math.exp(1));

// Math.sin(): Sinüs hesaplar (radyan)
console.log("Math.sin():", Math.sin(Math.PI / 2));

// Math.cos(): Kosinüs hesaplar (radyan)
console.log("Math.cos():", Math.cos(0));

// Math.tan(): Tanjant hesaplar (radyan)
console.log("Math.tan():", Math.tan(Math.PI / 4));

// Math.trunc(): Ondalık kısmı atar
console.log("Math.trunc():", Math.trunc(num));

// Math.sign(): Sayının işaretini döndürür
console.log("Math.sign():", Math.sign(negativeNum));

// Math.log(): Doğal logaritma (e tabanlı)
console.log("Math.log():", Math.log(Math.E));

// Math.log2(): 2 tabanında logaritma
console.log("Math.log2():", Math.log2(8));