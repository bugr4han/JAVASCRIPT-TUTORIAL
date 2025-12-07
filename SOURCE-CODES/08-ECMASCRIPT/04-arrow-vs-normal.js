// 0️⃣ FONKSİYONDAN ÖNCE ÇAĞIRMA

// ✅ Normal fonksiyon: Hoisting (Yukarı kaldırılır)
console.log("0️⃣ Önce çağrılan normal fonksiyon:", toplaNormal(3, 4)); // 7

// ❌ Arrow fonksiyon: Hoisting YOK (hata verir)
try {
  console.log("0️⃣ Önce çağrılan arrow fonksiyon:", toplaArrow(3, 4)); // ❌ TypeError
} catch (e) {
  console.log("0️⃣ Arrow fonksiyon önce çağrılırsa HATA:", e.message);
}

// Tanımlar:
function toplaNormal(a, b) {
  return a + b;
}

const toplaArrow = (a, b) => a + b;

// -----------------------------------------------------

// 1️⃣ SÖZDİZİMİ FARKI
console.log("1️⃣ Normal:", toplaNormal(2, 3)); // 5
console.log("1️⃣ Arrow :", toplaArrow(2, 3)); // 5

// -----------------------------------------------------

// 2️⃣ 'this' FARKI
const obje = {
  isim: "Ece",

  normalFonksiyon: function () {
    console.log("2️⃣ Normal this:", this.isim); // ✅ Ece
  },

  arrowFonksiyon: () => {
    console.log("2️⃣ Arrow this:", this.isim); // ❌ undefined (global this)
  },
};

obje.normalFonksiyon();
obje.arrowFonksiyon();

// -----------------------------------------------------

// 3️⃣ arguments Nesnesi
function normalArgs() {
  console.log("3️⃣ Normal arguments:", arguments); // ✅ var
}

const arrowArgs = () => {
  try {
    console.log("3️⃣ Arrow arguments:", arguments); // ❌ hata
  } catch (e) {
    console.log("3️⃣ Arrow arguments HATA:", e.message);
  }
};

normalArgs("a", "b", "c");
arrowArgs("x", "y", "z");

// -----------------------------------------------------

// 4️⃣ new ile Kullanım
function KisiNormal(ad) {
  this.ad = ad;
}

const kisi1 = new KisiNormal("Ali"); // ✅ çalışır
console.log("4️⃣ new ile normal fonksiyon:", kisi1);

const KisiArrow = (ad) => {
  this.ad = ad;
};

try {
  const kisi2 = new KisiArrow("Veli"); // ❌ hata
} catch (e) {
  console.log("4️⃣ new ile arrow fonksiyon HATA:", e.message);
}
