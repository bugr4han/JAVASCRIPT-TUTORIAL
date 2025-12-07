/*
    Diyalog Kutuları
        1. Alert
        2. Prompt
        3. Confirm
*/

// 1. Alert: Kullanıcıya bilgi vermek için basit bir uyarı penceresi açar.
// Kullanıcı sadece "Tamam" butonuna basabilir.
alert("Bu bir alert kutusudur!");

// 2. Prompt: Kullanıcıdan bilgi almak için bir giriş kutusu açar.
// Girilen değeri string olarak döner.
let kullaniciAdi = prompt("Lütfen adınızı girin:", "Misafir");
console.log("Kullanıcı adı:", kullaniciAdi);

// 3. Confirm: Kullanıcıya bir soru sorar, "Tamam" veya "İptal" seçenekleri vardır.
// Dönen değer boolean (true/false) türündedir.
let onay = confirm("Devam etmek istiyor musunuz?");
if (onay) {
    console.log("Kullanıcı devam etmek istedi.");
} else {
    console.log("Kullanıcı devam etmek istemedi.");
}