const yas = 20;
const mesaj = yas >= 18 ? "Reşit" : "Reşit değil";
console.log(mesaj); // Reşit


function kullaniciDurumu(ad, girisYaptiMi, rol) {
  const mesaj = girisYaptiMi
    ? rol === "admin"
      ? `Hoş geldin yönetici ${ad}!`
      : `Hoş geldin ${ad}!`
    : "Lütfen giriş yapınız.";

  console.log(mesaj);
}

kullaniciDurumu("Ece", true, "admin");     // Hoş geldin yönetici Ece!
kullaniciDurumu("Ali", true, "kullanici"); // Hoş geldin Ali!
kullaniciDurumu("Ziyaretçi", false, "");   // Lütfen giriş yapınız.