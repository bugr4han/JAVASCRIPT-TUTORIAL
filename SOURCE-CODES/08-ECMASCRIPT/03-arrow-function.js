// 📌 Normal Fonksiyon Tanımı
function yazdirNormal() {
  console.log("Hello!");
}
yazdirNormal(); // Çıktı: Hello!

// 📌 Arrow Function (Ok Fonksiyonu) - Temel Kullanım
const yazdirArrow = () => {
  console.log("Merhaba!");
};
yazdirArrow(); // Çıktı: Merhaba!

// 📌 Arrow Function - Parametreli Kullanım
const yazdirIsimle = (firstName) => {
  console.log("Merhaba " + firstName + "!");
};
yazdirIsimle("Lord Vader"); // Çıktı: Merhaba Lord Vader!

// 📌 Arrow Function - Tek Satırlı Fonksiyon (süslü parantez olmadan)
const yazdirKisa = (firstName) => console.log("Merhaba " + firstName + "!");
yazdirKisa("Lord Vader"); // Çıktı: Merhaba Lord Vader!

// 📌 Arrow Function - Tek Parametre (parantez olmadan)
const yazdirParantezsiz = (firstName) =>
  console.log("Merhaba " + firstName + "!");
yazdirParantezsiz("Lord Vader"); // Çıktı: Merhaba Lord Vader!

// 📌 Arrow Function - Return Gerektiren Fonksiyon (uzun hali)
const kupAlUzun = (x) => {
  return x * x * x;
};
console.log("5 Sayısının Küpü: ", kupAlUzun(5)); // Çıktı: 125

// 📌 Arrow Function - Tek Satır ve Return Olmadan
const kupAlKisa = (x) => x * x * x;
console.log("5 Sayısının Küpü: ", kupAlKisa(5)); // Çıktı: 125
