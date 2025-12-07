/*
============================================
EVENTS (OLAYLAR)
============================================

| Event        | Açıklama                                   |
|-------------|---------------------------------------------|
| onchange    | Bir HTML elemanı değiştirildiğinde           |
| onclick     | Kullanıcı bir elemana tıkladığında           |
| onmouseover | Mouse elemanın üzerine geldiğinde            |
| onmouseout  | Mouse elemandan çıktığında                   |
| onkeydown   | Klavyeden bir tuşa basıldığında              |
| onload      | Sayfa tamamen yüklendiğinde                  |
*/

/*
--------------------------------------------
CLICK EVENT – addEventListener
--------------------------------------------
*/

// Todo temizleme butonunu seç
const clearButton = document.querySelector("#todoClearButton");

// Click olayı dinlenir
clearButton.addEventListener("click", changeTitle);

/*
// Basit metin değiştirme örneği
function changeTitle() {
    document.querySelectorAll(".card-title")[1].textContent = "Değiştirdim.";
}
*/

/*
// Event nesnesini inceleme
function changeTitle(e) {
    console.log(e);                  // Event objesi
    console.log(e.type);             // Event tipi
    console.log(e.target);           // Tetiklenen element
    console.log(e.target.textContent);
    console.log(e.target.className);
}
*/


/*
============================================
SAYFA YÜKLENME EVENTLERİ
============================================
*/

// DOMContentLoaded → HTML yüklendiğinde çalışır
document.addEventListener("DOMContentLoaded", function () {
    console.log("1 - DOM yüklendi");
});

// load → Tüm kaynaklar (CSS, resimler vs.) yüklendiğinde çalışır
window.addEventListener("load", function () {
    console.log("2 - Sayfa tamamen yüklendi");
});


/*
============================================
MOUSE EVENTLERİ
============================================
*/

const cardTitle = document.querySelectorAll(".card-title")[1];

// Çift tıklama (dblclick)
cardTitle.addEventListener("dblclick", function (e) {
    console.log(e.type);
    console.log("İki kere tıklandı");
});


/*
--------------------------------------------
mouseover / mouseout
--------------------------------------------
*/

const cardBody = document.querySelectorAll(".card-body")[1];

cardBody.addEventListener("mouseover", function () {
    console.log("Mouse üzerine geldi");
});

cardBody.addEventListener("mouseout", function () {
    console.log("Mouse üzerinden çıktı");
});

// NOT:
// mouseover → elemanın içindeki çocuk elementlerde de tetiklenir
// mouseout  → çocuk elementlere geçince de çalışır


/*
--------------------------------------------
mouseenter / mouseleave
--------------------------------------------
*/

cardBody.addEventListener("mouseenter", function () {
    console.log("Mouse elemanın üzerine geldi");
});

cardBody.addEventListener("mouseleave", function () {
    console.log("Mouse elemandan çıktı");
});

// NOT:
// mouseenter / mouseleave
// SADECE hedeflenen elementte çalışır
// İç içe elementlerde tetiklenmez


/*
============================================
DİĞER MOUSE EVENTLERİ (ÖRNEKLER)
============================================
*/

const title = document.querySelector("#tasks-title");

// Tek tıklama
// title.addEventListener("click", run);

// Çift tıklama
// title.addEventListener("dblclick", run);

// Mouse basılı tutuldu
// title.addEventListener("mousedown", run);

// Mouse bırakıldı
// title.addEventListener("mouseup", run);

// Mouse üstüne geldi
// title.addEventListener("mouseover", run);

// Mouse çıktı
// title.addEventListener("mouseout", run);

// mouseenter / mouseleave
// cardBody.addEventListener("mouseenter", run);
// cardBody.addEventListener("mouseleave", run);


/*
--------------------------------------------
ORTAK EVENT FONKSİYONU
--------------------------------------------
*/

function run(e) {
    console.log(e.type);
}
