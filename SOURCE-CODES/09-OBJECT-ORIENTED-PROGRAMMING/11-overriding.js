// Üst sınıf (Parent class)
class Hayvan {
  sesCikar() {
    console.log("Hayvan bir ses çıkarıyor...");
  }
}

// Alt sınıf - Override YAPMIYOR (Parent'ın metodunu kullanır)
class Kopek extends Hayvan {
  // Burada herhangi bir override yapılmadı
}

// Alt sınıf - Override YAPIYOR
class Kedi extends Hayvan {
  sesCikar() {
    // Aynı isimli metodu yeniden tanımlıyoruz
    console.log("Kedi miyavlıyor...");
  }
}

// Kullanım
const hayvan1 = new Hayvan();
hayvan1.sesCikar(); // "Hayvan bir ses çıkarıyor..."

const kopek1 = new Kopek();
kopek1.sesCikar(); // "Hayvan bir ses çıkarıyor..." (override yok)

const kedi1 = new Kedi();
kedi1.sesCikar(); // "Kedi miyavlıyor..." (override var)
