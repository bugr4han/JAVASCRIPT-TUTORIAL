// mekan kontrol fonksiyonu
function mekan_kontrol(yas) {
  if (yas < 18) {
    // hata fırlatma
    throw new Error("yas_hatasi");
  } else {
    console.log("Mekana hoşgeldiniz...");
  }
}

// kullanıcıdan input alma (tarayıcı için)
const yas = Number(prompt("Lütfen yaşınızı giriniz:"));

try {
  mekan_kontrol(yas);
} catch (e) {
  console.log("18 yaşından küçükler mekana giremez...");
}
