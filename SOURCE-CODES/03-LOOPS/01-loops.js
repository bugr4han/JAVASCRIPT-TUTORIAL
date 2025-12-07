/*
    DÖNGÜLER (LOOPS) - JavaScript'te tekrar eden işlemleri yapmak için kullanılır:
        1. for          → Sayaç belli olduğunda kullanılır.
        2. while        → Koşul doğru olduğu sürece devam eder.
        3. do...while   → En az bir kez çalışır, sonra koşulu kontrol eder.
*/

// 1. FOR DÖNGÜSÜ
console.log("🔢 FOR DÖNGÜSÜ:");
for (let i = 1; i <= 10; i++) {
    console.log(i + ". sayı");
}


// 2. WHILE DÖNGÜSÜ
console.log("\n🔁 WHILE DÖNGÜSÜ:");
let sayac = 1;

while (true) {
    console.log("Sayı:", sayac);
    
    if (sayac === 50) {
        console.log("50'ye ulaşıldı, döngü durduruldu.");
        break; // Döngüden çık
    }

    sayac++;
}


// 3. DO...WHILE DÖNGÜSÜ
console.log("\n📥 DO...WHILE DÖNGÜSÜ:");

let girilenSifre;
let dogruSifre = "1234";
let deneme = 0;

do {
    // Simülasyon için sabit değer veriyoruz. Gerçekte: prompt("Şifrenizi girin:");
    girilenSifre = (deneme === 2) ? "1234" : "yanlis"; // 3. denemede doğru
    console.log("Girilen şifre:", girilenSifre);
    deneme++;
} while (girilenSifre !== dogruSifre);

console.log("Giriş başarılı, doğru şifre girildi!");