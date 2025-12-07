function siparisVer(urunAdi, adet = 1, musteri = "Genel Müşteri") {
  console.log(`${musteri} adlı kişi ${adet} adet "${urunAdi}" siparişi verdi.`);
}

// 🚀 Fonksiyon çağrıları:

// Tüm parametreler verildi (default'lar kullanılmadı)
siparisVer("Laptop", 2, "Ece");
// Ece adlı kişi 2 adet "Laptop" siparişi verdi.

// Sadece 1 parametre verildi, diğerleri default oldu
siparisVer("Telefon");
// Genel Müşteri adlı kişi 1 adet "Telefon" siparişi verdi.

// Sadece musteri verildi, adet bilinmiyor → default olur (1)
siparisVer("Tablet", undefined, "Ali");
// Ali adlı kişi 1 adet "Tablet" siparişi verdi.

// Adet verildi, müşteri verilmedi → müşteri default olur
siparisVer("Kamera", 3);
// Genel Müşteri adlı kişi 3 adet "Kamera" siparişi verdi.