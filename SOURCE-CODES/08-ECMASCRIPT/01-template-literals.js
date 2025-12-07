const isim = "Zeynep";
const yas = 28;
const meslek = "tasarımcı";
const mesaj = `Merhaba, ben ${isim}, ${yas} yaşındayım ve ${meslek} olarak çalışıyorum.`;
console.log(mesaj);

// ------------------------------------------------------------------------------
// Template Literals kullanarak fonksiyon yazımı
function write(firstName, lastName) {
    console.log(`
    İsim : ${firstName}
    Soyisim : ${lastName}
    `);
}
write("Enes", "Bayram"); 

// Başka bir örnek: URL oluşturma
function getUserById(userId) {
    console.log(`http://localhost:8080/users/${userId}`);
}
getUserById(10);