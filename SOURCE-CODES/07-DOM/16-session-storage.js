// app.js

/*
============================================
SESSION STORAGE (EĞİTİCİ KOD)
============================================
*/

/*
--------------------------------------------
TEMEL KAVRAM
--------------------------------------------

- sessionStorage verileri string olarak saklar
- Tarayıcı kapanınca veriler silinir
*/

/*
--------------------------------------------
VERİ EKLEME
--------------------------------------------
*/

sessionStorage.setItem("1", "Ben Fero");
sessionStorage.setItem("2", "Pop Smoke");
sessionStorage.setItem("3", "Travis Scott");
sessionStorage.setItem("4", "Future");

// Sayılar da string olur
sessionStorage.setItem(5, 5);

/*
--------------------------------------------
VERİ SİLME VE OKUMA
--------------------------------------------
*/

sessionStorage.removeItem("3");

let value = sessionStorage.getItem("2");

if (value === null) {
    console.log("Değer bulunamadı");
} else {
    console.log("Değer bulundu:", value);
}

// Tip her zaman string
let value2 = sessionStorage.getItem(5);
console.log("Tip:", typeof value2);


/*
--------------------------------------------
DİZİ SAKLAMA
--------------------------------------------
*/

// Yanlış yöntem
let namesWrong = ["Ali", "Enes", "Kübra"];
sessionStorage.setItem("namesWrong", namesWrong);

console.log(sessionStorage.getItem("namesWrong")); // string

// Doğru yöntem
let names = ["Ali", "Enes", "Kübra", "Adem", "Ayşenur"];
sessionStorage.setItem("names", JSON.stringify(names));

let parsedNames = JSON.parse(sessionStorage.getItem("names"));
console.log(parsedNames);


/*
============================================
BUTTON EVENTS
============================================
*/

const addBtn = document.querySelector("#addBtn");
const deleteBtn = document.querySelector("#deleteBtn");
const clearBtn = document.querySelector("#clearBtn");

const addKey = document.querySelector("#addKey");
const addValue = document.querySelector("#addValue");
const deleteKey = document.querySelector("#deleteKey");

// Veri ekle
addBtn.addEventListener("click", function () {
    if (addKey.value && addValue.value) {
        sessionStorage.setItem(addKey.value, addValue.value);
        console.log("Eklendi:", addKey.value, addValue.value);
    }
});

// Veri sil
deleteBtn.addEventListener("click", function () {
    sessionStorage.removeItem(deleteKey.value);
    console.log("Silindi:", deleteKey.value);
});

// Her şeyi temizle
clearBtn.addEventListener("click", function () {
    sessionStorage.clear();
    console.log("Session storage temizlendi");
});
