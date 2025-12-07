// Toplama fonksiyonu
function toplama(a, b, c) {
    let deneme = 10;  // Bu değişken sadece bu fonksiyon içinde geçerli
    console.log("Toplama Sonucu: " + (a + b + c));
}

// Fonksiyon çağrısı
toplama(10, 20, 30);

console.log(deneme);  // HATA: deneme tanımlı değil