// Bir sayıyı 2 ile çarpan fonksiyon
function ikiilecarp(a) {
    return a * 2;
}

// Bir sayıya 2 ekleyen fonksiyon
function ikiiletopla(a) {
    return a + 2;
}

// Bir sayıyı 4 ile çarpan fonksiyon
function dortilecarp(a) {
    return a * 4;
}

// Fonksiyonları iç içe kullanarak sonuç hesaplama
console.log("Sonuç " + dortilecarp(ikiiletopla(dortilecarp(4))));