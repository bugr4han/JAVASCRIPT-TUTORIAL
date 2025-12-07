// Callback -> Promise
// AJAX(XMLHttpRequest) -> Fetch API
// fetch kullandığımızda, bu bize doğrudan veriyi vermez.
// Onun yerine, Response denen özel bir yapı döner.
// Yani aslında biz veriyi değil, o verinin sarmalanmış bir halini alıyoruz —
// sanki dışı ambalajlı bir paket gibi düşün.
//
// Ama bizim işimiz o paketin içindeki veriyledir.
// İşte bu yüzden, o Response nesnesinin içindeki veriye ulaşmak için
// .json() isimli bir metodu çağırmamız gerekiyor.
// Bu metod, o paketin içini açar ve bize gerçek veriyi verir.
//
// Ama response.json() çağrıldığında bu işlem de zaman alan (asenkron) bir işlemdir.
// Yani bu da bize hemen sonucu vermez, yine bir söz (Promise) verir.
// Bu yüzden onu da .then ile yakalamamız gerekir.
//
// Sonuç olarak:
// İlk .then  -> fetch ile gelen Response nesnesini alırız.
// İkinci .then -> Response’un içindeki veriyi çözüp alırız.
//
// Bu yüzden fetch kullandığımızda genelde iki kez .then kullanmamız gerekir:
// İlki paketi almak için, ikincisi o paketi açıp veriyi çıkarmak için. 🎁✨

/************************************************************
 * FETCH API – PROMISE MANTIĞIYLA ADIM ADIM AÇIKLAMA
 * Callback -> Promise -> Fetch
 * fetch her zaman bize VERİYİ DEĞİL,
 * Response isimli bir “paket” (ambalaj) döndürür.
 ************************************************************/

/* ==========================================================
   FETCH NASIL ÇALIŞIR?
   ----------------------------------------------------------
   1) fetch(url) çağrılır
      → Promise<Response> döner (paket)
   2) response.json() çağrılır
      → Promise<Data> döner (paketin içi)
   3) data kullanılır
   ========================================================== */

/* ==========================================================
   1) TEMEL FETCH ÖRNEĞİ (LOCAL JSON)
   ========================================================== */

function getStudents(url) {
  fetch(url)
    .then((response) => {
      // fetch başarılı olursa buraya Response gelir
      // AMA bu veri değildir, ambalajdır
      console.log("Response nesnesi:", response);

      // Paketi açıyoruz (bu da asenkron!)
      return response.json();
    })
    .then((data) => {
      // Artık gerçek veriye ulaştık
      console.log("Gerçek veri:", data);
    })
    .catch((err) => {
      // fetch veya json parsing hatası
      console.log("Hata:", err);
    });
}

getStudents("students.json");

/* ==========================================================
   2) FETCH + DIŞ API
   ========================================================== */

function getData(url) {
  fetch(url)
    .then((res) => {
      // Response geldi (paket)
      return res.json(); // paketi aç
    })
    .then((data) => {
      // Açılmış veri
      console.log("API Verisi:", data);
    })
    .catch((err) => {
      console.log("Hata:", err);
    });
}

getData("https://jsonplaceholder.typicode.com/users");

/* ==========================================================
   3) FETCH'İ PROMISE GİBİ GERİ DÖNDÜRME
   ----------------------------------------------------------
   fetch zaten Promise döndürür
   burada bunu dışarıya aynen paslıyoruz
   ========================================================== */

function getDataWithReturn(url) {
  // fetch → Promise<Response>
  return fetch(url);
}

getDataWithReturn("https://jsonplaceholder.typicode.com/users")
  .then((res) => {
    return res.json(); // Response → Data
  })
  .then((data) => {
    console.log("Kullanıcılar:", data);
  })
  .catch((err) => {
    console.log(err);
  });

/* ==========================================================
   4) TEXT DOSYASI OKUMA
   ========================================================== */

function getTextFile() {
  fetch("example.txt")
    .then((response) => {
      // text dosyası olduğu için json değil
      return response.text();
    })
    .then((data) => {
      console.log("Text içerik:", data);
    })
    .catch((err) => {
      console.log(err);
    });
}

/* ==========================================================
   5) LOCAL JSON DOSYASI OKUMA
   ========================================================== */

function getJsonFile() {
  fetch("example.json")
    .then((response) => response.json())
    .then((data) => {
      console.log("JSON içeriği:", data);
    })
    .catch((err) => console.log(err));
}

/* ==========================================================
   6) DIŞ API'DEN VERİ ÇEKME
   ========================================================== */

function getExternalAPI() {
  fetch("https://api.exchangeratesapi.io/latest")
    .then((response) => response.json())
    .then((data) => {
      // Dönen verinin içinden istediğimiz alanı alıyoruz
      console.log("TRY kuru:", data.rates.TRY);
    })
    .catch((err) => console.log(err));
}

// getTextFile();
// getJsonFile();
// getExternalAPI();

/* ==========================================================
   7) FETCH İLE CLASS YAPISI (CRUD)
   ----------------------------------------------------------
   GET  → Veri al
   POST → Veri ekle
   PUT  → Veri güncelle
   DELETE → Veri sil
   ========================================================== */

class Request {
  // GET isteği
  get(url) {
    return new Promise((resolve, reject) => {
      fetch(url)
        .then((response) => response.json()) // paket açılır
        .then((data) => resolve(data)) // dışarı gönderilir
        .catch((err) => reject(err));
    });
  }

  // POST isteği
  post(url, data) {
    return new Promise((resolve, reject) => {
      fetch(url, {
        method: "POST",
        body: JSON.stringify(data), // JS objesi → JSON
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
      })
        .then((response) => response.json())
        .then((data) => resolve(data))
        .catch((err) => reject(err));
    });
  }

  // PUT isteği
  put(url, data) {
    return new Promise((resolve, reject) => {
      fetch(url, {
        method: "PUT",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
      })
        .then((response) => response.json())
        .then((data) => resolve(data))
        .catch((err) => reject(err));
    });
  }

  // DELETE isteği
  delete(url) {
    return new Promise((resolve, reject) => {
      fetch(url, {
        method: "DELETE",
      })
        .then(() => resolve("Veri silme işlemi başarılı"))
        .catch((err) => reject(err));
    });
  }
}

const request = new Request();

/*
// GET
request.get("https://jsonplaceholder.typicode.com/albums")
  .then(albums => console.log(albums))
  .catch(err => console.log(err));

// POST
request.post("https://jsonplaceholder.typicode.com/albums", {
  userId: 1,
  title: "Thriller"
})
.then(album => console.log(album))
.catch(err => console.log(err));

// PUT
request.put("https://jsonplaceholder.typicode.com/albums/10", {
  userId: 10,
  title: "Tarkan Karma"
})
.then(album => console.log(album))
.catch(err => console.log(err));

// DELETE
request.delete("https://jsonplaceholder.typicode.com/albums/1")
.then(message => console.log(message))
.catch(err => console.log(err));
*/

/* ==========================================================
   KISA ÖZET
   ----------------------------------------------------------
   fetch → Promise<Response>
   response.json() → Promise<Data>
   Bu yüzden:
      fetch().then().then().catch()
   ========================================================== */
