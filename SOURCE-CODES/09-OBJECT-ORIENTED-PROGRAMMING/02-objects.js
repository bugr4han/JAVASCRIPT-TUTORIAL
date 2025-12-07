// Developer nesnesi tanımlanıyor
const developer = {
  name: "Liam Thompson",
  age: 32,
  email: "liam.thompson@devmail.com",
  isActive: true,

  // Yazılım dilleri (array)
  languages: ["JavaScript", "Python", "C++", "Ruby"],

  // Adres bilgileri (nested object)
  address: {
    city: "New York",
    district: "Brooklyn",
    postalCode: 11201,
  },

  // Çalışma metodu
  work: function () {
    console.log(this.name + " is currently working on a project...");
  },

  // Kendini tanıtma metodu
  introduce: function () {
    return (
      "Hi, I'm " +
      this.name +
      ". I'm " +
      this.age +
      " years old, know " +
      this.languages.length +
      " programming languages, and live in " +
      this.address.city +
      "."
    );
  },
};

// Değerlere erişim örnekleri
// Dot Notation
console.log(developer.name); // "Liam Thompson"
console.log(developer.email); // "liam@devmail.com"
console.log(developer.languages[1]); // "Python"
console.log(developer.address.city); // "New York"

// Bracket Notation
console.log(developer["name"]); // "Liam Thompson"
console.log(developer["languages"][2]); // "C++"
console.log(developer["address"]["district"]); // "Brooklyn"

// Dinamik erişim
let key = "email";
console.log(developer[key]); // "liam@devmail.com"

// Metotları çalıştırma
developer.work(); // Liam Thompson is currently working on a project...
console.log(developer.introduce()); // Tanıtım mesajı

// Birden fazla developer içeren dizi
const developers = [
  { name: "Liam Thompson", age: 32 },
  { name: "Emma Johnson", age: 29 },
  { name: "Noah Smith", age: 35 },
];

// Dizideki ilk developer'ın adını yazdırma
console.log(developers[0].name); // "Liam Thompson"

// Create an Object
const person = {};

// Add Properties
person.firstName = "John";
person.lastName = "Doe";
person.age = 50;
person.eyeColor = "blue";

// ---------------------------------------------------------------------------------------------

const kitap = {
  ad: "1984",
  yazar: "George Orwell",
  sayfa: 328,
};

// Object.keys / values / entries
console.log(Object.keys(kitap));
console.log(Object.values(kitap));
console.log(Object.entries(kitap));

// in ve hasOwnProperty
console.log("yazar" in kitap);
console.log(kitap.hasOwnProperty("sayfa"));

// Object destructuring
const ogrenci = { ad: "Ahmet", yas: 20 };
const { ad, yas } = ogrenci;
console.log(ad);
console.log(yas);

// Object.assign
const a = { x: 1 };
const b = { y: 2 };
const c = Object.assign({}, a, b);
console.log(c);

// Object.freeze
const ayarlar = { tema: "koyu" };
Object.freeze(ayarlar);
ayarlar.tema = "açık";
console.log(ayarlar.tema); // değişmediği için "koyu"

// Yeni örnek: Dizi içinde nesneler
const urunler = [
  { ad: "Kalem", fiyat: 10 },
  { ad: "Defter", fiyat: 25 },
  { ad: "Silgi", fiyat: 5 },
];

console.log(urunler[0].ad); // "Kalem"

for (let i = 0; i < urunler.length; i++) {
  console.log(urunler[i].ad + " - " + urunler[i].fiyat + " TL");
}
