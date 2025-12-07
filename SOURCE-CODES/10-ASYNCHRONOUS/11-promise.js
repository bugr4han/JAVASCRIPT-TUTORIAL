/************************************************************
 * PROMISE ve ASYNC/AWAIT – BAŞTAN SONA ÖĞRETİCİ ÖRNEKLER
 * Kodun tamamı yorum satırlarıyla açıklanmıştır.
 ************************************************************/

/* ==========================================================
   1) PROMISE NEDİR?
   ----------------------------------------------------------
   Promise, gelecekte tamamlanacak bir işlemi temsil eder.
   - resolve  → işlem başarılı
   - reject   → işlem başarısız
   ========================================================== */

// Basit bir Promise örneği
const veriGetir = new Promise((resolve, reject) => {
  // Asenkron bir işlem yapıyormuş gibi düşün (API çağrısı vb.)
  const veriBasariliMi = true; // false yaparak hatayı görebilirsin

  const veri = {
    isim: "OpenAI",
    konu: "Yapay Zeka",
  };

  if (veriBasariliMi) {
    // İşlem başarılıysa resolve çalışır
    resolve(veri);
  } else {
    // İşlem başarısızsa reject çalışır
    reject("Veri getirilemedi.");
  }
});

/* ==========================================================
   2) .then() ve .catch() KULLANIMI
   ----------------------------------------------------------
   - then  → resolve durumunda çalışır
   - catch → reject durumunda çalışır
   ========================================================== */

veriGetir
  .then((gelenVeri) => {
    // Promise başarılıysa burası çalışır
    console.log("Veri başarıyla geldi:", gelenVeri);
  })
  .catch((hata) => {
    // Promise başarısızsa burası çalışır
    console.log("Hata oluştu:", hata);
  })
  .finally(() => {
    // Promise başarılı ya da başarısız olsa da çalışır
    console.log("Promise işlemi bitti.");
  });

/* ==========================================================
   3) PROMISE DÖNDÜREN FONKSİYON
   ----------------------------------------------------------
   Promise’leri genelde fonksiyon içinde kullanırız
   ========================================================== */

function createPromise(check) {
  return new Promise((resolve, reject) => {
    if (check) {
      resolve("Promise başarılı ✅");
    } else {
      reject("Promise başarısız ❌");
    }
  });
}

createPromise(true)
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.log(error);
  });

/* ==========================================================
   4) PROMISE + setTimeout (ASENKRON SİMÜLASYON)
   ----------------------------------------------------------
   Gerçek hayatta bu genelde API çağrısı olur
   ========================================================== */

function getData(data) {
  return new Promise((resolve, reject) => {
    // 3 saniye gecikmeli çalışır
    setTimeout(() => {
      if (typeof data === "string") {
        resolve("Gelen veri: " + data);
      } else {
        reject("Lütfen string bir değer gir.");
      }
    }, 3000);
  });
}

getData("Merhaba")
  .then((res) => console.log(res))
  .catch((err) => console.error(err));

/* ==========================================================
   5) PROMISE CHAIN (BİRDEN FAZLA then)
   ----------------------------------------------------------
   Bir then içinde return edilen değer,
   bir sonraki then’e gider
   ========================================================== */

function addTwo(number) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof number === "number") {
        resolve(number + 2);
      } else {
        reject("Lütfen sayı gir.");
      }
    }, 2000);
  });
}

addTwo(2)
  .then((res1) => {
    console.log("İlk sonuç:", res1);
    return res1 + 2; // diğer then’e gider
  })
  .then((res2) => {
    console.log("İkinci sonuç:", res2);
  })
  .catch((err) => {
    console.error(err);
  });

/* ==========================================================
   6) Promise.all()
   ----------------------------------------------------------
   Birden fazla Promise’i aynı anda çalıştırır
   - Hepsi başarılı olursa then
   - Biri bile hatalıysa catch
   ========================================================== */

const p1 = Promise.resolve("1. işlem başarılı");
const p2 = Promise.resolve("2. işlem başarılı");
const p3 = Promise.resolve("3. işlem başarılı");
const p4 = Promise.reject("4. işlem hatalı");

Promise.all([p1, p2, p3, p4])
  .then((sonuclar) => {
    // Tüm promise'lar başarılıysa çalışır
    console.log(sonuclar);
  })
  .catch((err) => {
    // En az biri hata verirse çalışır
    console.log("Hata:", err);
  });

/* ==========================================================
   7) ASYNC / AWAIT NEDİR?
   ----------------------------------------------------------
   Promise’leri daha okunabilir şekilde yazmamızı sağlar
   then/catch yerine try/catch kullanılır
   ========================================================== */

function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Ahmet" });
    }, 2000);
  });
}

async function userGetir() {
  try {
    // await → Promise’in bitmesini bekler
    const user = await getUser();
    console.log("Kullanıcı:", user);
  } catch (error) {
    console.log("Hata:", error);
  }
}

// async fonksiyon çağrılır
userGetir();

/* ==========================================================
   ÖZET
   ----------------------------------------------------------
   - Promise → asenkron işlemleri yönetir
   - then / catch → klasik kullanım
   - async / await → daha temiz ve okunabilir kullanım
   - try / catch → hata yakalama
   ========================================================== */
