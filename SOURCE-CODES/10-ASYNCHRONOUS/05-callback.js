// ✅ Callback olarak çalışacak fonksiyon
function mesajGoster() {
  console.log("✅ İşlem tamamlandı! Bu bir callback fonksiyonudur.");
}

// ✅ Ana fonksiyon, içine bir fonksiyon (callback) alır
function uzunSurenIslem(callback) {
  console.log("⏳ İşlem başlıyor...");

  // 2 saniyelik gecikmeyle işlem simülasyonu
  setTimeout(() => {
    console.log("✅ İşlem bitti.");

    // Callback fonksiyonu çağırılıyor
    callback(); // ← İşlem bittikten sonra verilen fonksiyon çağrılıyor
  }, 2000);
}

// ✅ mesajGoster fonksiyonu, uzunSurenIslem'e parametre olarak geçiriliyor
uzunSurenIslem(mesajGoster);

// ---------------------------------------------------------------------------------------------------

function getName(callback) {
  setTimeout(() => {
    let name = "Eray"; // Web servisten geldi
    callback(name);
  }, 1000);
}

function getSurname(name) {
  setTimeout(() => {
    let surname = "Özkenar"; // Web servisten geldi
    console.log(name, surname);
  }, 500);
}

getName(getSurname);

// ---------------------------------------------------------------------------------------------------

function getName(callback) {
  setTimeout(() => {
    let name = "Eray"; // Web servisten geldi
    callback(name);
  }, 1000);
}

function getSurname(name, callback) {
  setTimeout(() => {
    let surname = "Özkenar"; // Web servisten geldi
    callback(surname);
  }, 500);
}

function getAge(name, surname, callback) {
  setTimeout(() => {
    let age = 24;
    callback(age);
  }, 300);
}

//getName(getSurname);
getName((name) => {
  getSurname(name, (surname) => {
    getAge(name, surname, (age) => {
      console.log(name, surname, age);
    });
  });
});

// ---------------------------------------------------------------------------------------------------
