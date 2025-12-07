/*
====================================================
ESMODULES (ES MODÜLLERİ)
====================================================

ES Modülleri, JavaScript'te kodu parçalara ayırarak
farklı dosyalarda tekrar kullanılabilir hale getirir.

Amaç:
- Daha düzenli kod
- Daha okunabilir yapı
- Daha sürdürülebilir projeler

Bir modülde tanımlanan değişken, fonksiyon veya objeler
başka dosyalara aktarılabilir (export / import).
*/


/*
====================================================
EXPORT / IMPORT TÜRLERİ
====================================================

JavaScript'te iki temel export/import türü vardır:

1) Named Export  (İsimli dışa aktarma)
2) Default Export (Varsayılan dışa aktarma)
*/


/*
====================================================
NAMED EXPORT (İSİMLİ DIŞA AKTARMA)
====================================================

- Bir dosyadan BİRDEN FAZLA değer export edilebilir
- Import edilirken isimler AYNI olmalıdır
- Süslü parantez {} kullanılır
*/


/*
--------------------------------------------
1) TANIMLANDIĞI YERDE EXPORT
--------------------------------------------
*/

// Değişken export edilir
export let isim = "Mehmet";

// Obje export edilir
export const kullanici = {
    isim,
    yas: 35
};

// Fonksiyon export edilir
export function merhaba(isim) {
    return `Merhaba, ${isim}`;
}


/*
--------------------------------------------
2) ÖNCE TANIMLAYIP SONRA EXPORT
--------------------------------------------
*/

let isim2 = "Mehmet";

const kullanici2 = {
    isim: isim2,
    yas: 35
};

function merhaba2(isim) {
    return `Merhaba, ${isim}`;
}

// Tek satırda birden fazla export
export { isim2, kullanici2, merhaba2 };


/*
--------------------------------------------
3) BAŞKA DOSYADA IMPORT ETME
--------------------------------------------

Not:
/kullanici.js dosyasından named export'lar geliyor
*/

// import { isim, kullanici, merhaba } from "./kullanici.js";


/*
--------------------------------------------
4) FARKLI İSİMLE IMPORT ETME (ALIAS)
--------------------------------------------

as anahtar kelimesi ile isim değiştirilebilir
*/

// import {
//     isim as name,
//     kullanici as user,
//     merhaba as hello
// } from "./kullanici.js";


/*
====================================================
DEFAULT EXPORT (VARSAYILAN DIŞA AKTARMA)
====================================================

- Her dosyada SADECE 1 tane olabilir
- Import ederken {} kullanılmaz
- Import edilen isim SERBESTTİR
*/


/*
--------------------------------------------
DEFAULT EXPORT TANIMI
--------------------------------------------
*/

// merhaba.js
export default function merhaba(isim) {
    return `Merhaba, ${isim}!`;
}


/*
--------------------------------------------
DEFAULT IMPORT
--------------------------------------------
*/

// anasayfa.js
// import merhaba from "./merhaba.js";


/*
====================================================
DEFAULT + NAMED EXPORT BİRLİKTE
====================================================
*/

function merhaba3(isim) {
    return `Merhaba, ${isim}`;
}

let isim3 = "Ahmet";

const kullanici3 = {
    isim: isim3,
    yas: 40
};

/*
- merhaba3 → default export
- isim3 ve kullanici3 → named export
*/
export { merhaba3 as default, isim3, kullanici3 };


/*
--------------------------------------------
HEM DEFAULT HEM NAMED IMPORT
--------------------------------------------
*/

// import { default as merhaba, isim3, kullanici3 } from "./kullanici.js";


/*
====================================================
IMMEDIATE RE-EXPORT
(ANINDA YENİDEN DIŞA AKTARMA)
====================================================

Amaç:
- Başka bir modülden gelen export'u
  tekrar başka modüle aktarmak
- Merkezi bir export dosyası oluşturmak
*/


/*
--------------------------------------------
DEFAULT EXPORT'U YENİDEN DIŞA AKTARMA
--------------------------------------------
*/

// moduleA.js'teki default export
// export { default as merhaba } from "./moduleA.js";


/*
--------------------------------------------
TÜM NAMED EXPORT'LARI YENİDEN DIŞA AKTARMA
--------------------------------------------
*/

// moduleA.js içindeki tüm named export'ları dışa aktar
// export * from "./moduleA.js";
