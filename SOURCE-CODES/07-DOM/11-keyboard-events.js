/*
============================================
KEYBOARD EVENTS (KLAVYE OLAYLARI)
============================================

key events, kullanıcının klavye ile yaptığı
etkileşimleri yakalamak için kullanılır.
*/

/*
--------------------------------------------
TEMEL KLAVYE EVENTLERİ
--------------------------------------------

- keypress
  Sadece harf ve rakamları algılar.
  (Güncel projelerde artık pek tercih edilmez)

- keydown
  Tüm tuşları algılar.
  Tuşa basıldığı anda çalışır.

- keyup
  Tüm tuşları algılar.
  Tuştan el çekildiğinde çalışır.
*/

/*
--------------------------------------------
KEYPRESS ÖRNEĞİ
--------------------------------------------
*/

// document.addEventListener("keypress", run);

// function run(e) {
//     console.log(e.type);    // event tipi
//     console.log(e.key);     // basılan tuş
//     console.log(e.keyCode); // tuş kodu (deprecated)
//     console.log(e.which);   // tuş kodu (deprecated)
// }

/*
--------------------------------------------
KEYDOWN ÖRNEĞİ
--------------------------------------------
*/

// document.addEventListener("keydown", run);

// function run(e) {
//     console.log(e.type);
//     console.log(e.key);
//     console.log(e.keyCode);
//     console.log(e.which);
// }

/*
--------------------------------------------
KEYUP ÖRNEĞİ
--------------------------------------------
*/

// document.addEventListener("keyup", run);

// function run(e) {
//     console.log(e.type);
//     console.log(e.key);
//     console.log(e.keyCode);
//     console.log(e.which);
// }

/*
--------------------------------------------
BELİRLİ BİR TUŞU ENGELLEME
--------------------------------------------

Örnek: F5 (116) tuşu ile sayfa yenilemeyi engelleme
*/

// document.addEventListener("keydown", run);

// function run(e) {
//     if (e.keyCode === 116) {
//         e.preventDefault(); // varsayılan davranışı engeller
//         console.log("Sayfa yenileme engellendi");
//     }
// }

/*
--------------------------------------------
INPUT İLE KEYBOARD EVENT KULLANIMI
--------------------------------------------
*/

const cardTitle = document.querySelectorAll(".card-title")[0];
const input = document.querySelector("#todoName");

// Kullanıcı yazdıkça başlığı günceller
input.addEventListener("keyup", function (e) {
  cardTitle.textContent = e.target.value;
});
