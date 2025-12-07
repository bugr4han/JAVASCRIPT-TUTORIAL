/*
====================================================
JAVASCRIPT ENCAPSULATION (KAPSÜLLEME)
====================================================

Amaç:
- Nesnenin iç durumunu (state) KORUMAK
- Veriye doğrudan erişimi ENGELLEMEK
- Sadece kontrollü metotlar üzerinden erişim sağlamak

JavaScript’te encapsulation 3 şekilde görülür:
1) Closure (ES5)
2) Getter / Setter (ES6)
3) Convention (_ ile private gibi davranma)
*/

// ==================================================
// 1️⃣ CLOSURE İLE ENCAPSULATION (ES5)
// ==================================================
function Araba_ES5() {
  // 🔒 Private değişkenler
  // Dışarıdan DOĞRUDAN erişilemez
  let model = "Renault";
  let kapilar = 4;

  // ✅ Public metotlar
  // Private veriye kontrollü erişim sağlar
  this.getModel = function () {
    return model;
  };

  this.setModel = function (yeniModel) {
    // ✅ Validasyon
    if (!yeniModel || yeniModel.trim() === "") {
      console.error("Model boş olamaz");
      return;
    }
    model = yeniModel;
  };
}

const araba1 = new Araba_ES5();
// araba1.model ❌ erişilemez
araba1.getModel(); // ✅ "Renault"
araba1.setModel(""); // ❌ Hata

/*
Avantaj:
- Gerçek anlamda private

Dezavantaj:
- Her nesne için fonksiyonlar yeniden oluşturulur
*/

// ==================================================
// 2️⃣ CLASS + GETTER / SETTER (ES6)
// ==================================================
class Araba {
  constructor() {
    // ⚠️ _ ile başlayanlar "private gibi" kabul edilir
    this._model = "Renault";
    this._kapilar = 4;
  }

  // ✅ Getter -> okuma
  get model() {
    return this._model;
  }

  // ✅ Setter -> yazma (kontrollü)
  set model(yeniModel) {
    if (!yeniModel || yeniModel.trim() === "") {
      console.error("Model boş olamaz!");
      return;
    }
    this._model = yeniModel;
  }

  get kapilar() {
    return this._kapilar;
  }

  set kapilar(sayi) {
    if (sayi < 0) {
      console.error("Kapı sayısı negatif olamaz!");
      return;
    }
    this._kapilar = sayi;
  }
}

const araba2 = new Araba();
araba2.model; // ✅ Getter çalışır
araba2.model = ""; // ❌ Setter engeller
araba2.kapilar = 5; // ✅

// ==================================================
// 3️⃣ ENCAPSULATION OLMAZSA NE OLUR?
// ==================================================
class Araba_Kotu {
  constructor() {
    this.model = "Renault";
  }
}

const araba3 = new Araba_Kotu();
araba3.model = ""; // ❌ kontrol yok
// Veri bütünlüğü bozulur

// ==================================================
// 4️⃣ ENCAPSULATION İLE ÇÖZÜM
// ==================================================
class Araba_Iyi {
  constructor() {
    this._model = "Renault";
  }

  set model(yeniModel) {
    if (!yeniModel) {
      throw new Error("Model boş olamaz!");
    }
    this._model = yeniModel;
  }
}

const araba4 = new Araba_Iyi();
// araba4.model = "" ❌ hata fırlatır

/*
====================================================
ENCAPSULATION ÖZET
====================================================

✅ Ne sağlar?
- Veri güvenliği
- Mantık kontrolü (validation)
- Daha sağlam ve bakımı kolay kod

✅ Hangi yöntemi ne zaman?
- ES5 projeler → Closure
- Modern projeler → class + getter/setter

📌 KURAL:
"Property açık, kontrol kapalıysa → hata kaçınılmazdır"
*/
