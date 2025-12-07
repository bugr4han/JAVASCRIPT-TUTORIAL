// while döngüsü = koşulu kontrol eder, eğer doğruysa kod bloğunu çalıştırır.
// do while döngüsü = ilk önce kodu çalıştır, ardından koşulu kontrol eder.

let number = 0;
let sum = 0;

do {
    number = parseInt(prompt("0'dan büyük bir sayı giriniz: "));
    
    if (number > 0) {
        sum += number;
    }
} while (number > 0);

console.log("Toplam: " + sum);

// ---------------------------------------------------------------------------------

number = 0;

do {
    number++;
    if (number % 2 === 0) {
        console.log("Square of " + number + ": " + (number * number));
    }
} while (number < 101);