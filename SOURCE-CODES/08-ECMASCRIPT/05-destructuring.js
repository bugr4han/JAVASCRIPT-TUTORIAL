// 📌 Array Destructuring (Dizi Yapı Bozumu)

let langs = ["C#", "C++", "JavaScript", "Python"];

// Klasik yöntemle tek tek atama:
// let lang1 = langs[0];
// let lang2 = langs[1];
// let lang3 = langs[2];
// let lang4 = langs[3];

// Destructuring yöntemiyle kısa ve temiz atama:
let [lang1, lang2, lang3, lang4] = langs;

console.log(lang1, lang2, lang3, lang4);
// Çıktı: C# C++ JavaScript Python

// 📌 Fonksiyon Dönüşünden Destructuring

const hesapla = (a, b) => {
  const toplam = a + b;
  const cikar = a - b;
  const carp = a * b;
  const bol = a / b;

  // Sonuçları bir dizi olarak döndürüyoruz
  return [toplam, cikar, carp, bol];
};

// Fonksiyondan dönen diziyi destructuring ile değişkenlere ayırıyoruz
let [a, b, c, d] = hesapla(10, 2);
console.log(a, b, c, d);
// Çıktı: 12 8 20 5

// 📌 Object Destructuring (Nesne Yapı Bozumu)
const person = {
  firstName: "Enes",
  lastName: "Bayram",
  salary: 5000,
  age: 23,
};

// Klasik yöntem:
// let isim = person.firstName;
// let soyisim = person.lastName;
// let maas = person.salary;
// let yas = person.age;

// Destructuring ile kısaca nesne içinden veri çekme:
let { firstName: isim, lastName: soyisim, salary: maas, age: yas } = person;
console.log(isim, soyisim, maas, yas);
// Çıktı: Enes Bayram 5000 23

// ----------------------------------------------------------------------------------------------------

// Kullanıcı verisi içeren bir nesne
const kullanici = {
  ad: "Ece",
  yas: 27,
  sehir: "Ankara",
};

// Destructuring parametreli fonksiyon
function bilgileriYazdir({ ad, yas, sehir }) {
  console.log(
    `Merhaba, ben ${ad}, ${yas} yaşındayım ve ${sehir}'de yaşıyorum.`
  );
}

// Fonksiyonu çağırıyoruz
bilgileriYazdir(kullanici);
