// Toplama fonksiyonu
function toplama(a, b) {
    return a + b;
}

let x = 5, y = 3;
let sonuc = toplama(x, y); // Fonksiyon çağrısı
console.log("Toplam: " + sonuc);

// Selamlama fonksiyonu
function selamlama() {
    console.log("Merhaba Nasılsınız ?");
    console.log("Selamlar...");
}

// Faktöriyel hesaplayan fonksiyon
function faktoriyel() {
    let sayi = 5; // Kullanıcıdan almak yerine sabit sayı
    let faktoriyel = 1;

    while (sayi > 0) {
        faktoriyel *= sayi;
        sayi--;
    }

    console.log("Faktöriyel = " + faktoriyel);
}

// Fonksiyon çağrıları
selamlama();
faktoriyel();