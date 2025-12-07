let sayi = parseInt(prompt("Lütfen bir sayı girin:"));

if (sayi < 0) {
  alert("Negatif");
} else {
  alert("Pozitif veya 0");
}

// ---------------------------------------------------------------------------------

let age = parseInt(prompt("Please enter your age:"));

if (age >= 18) {
  alert("You have successfully registered for the course.");
} else if (age < 0) {
  alert("You cannot register because you haven't been born yet.");
} else if (age === 0) {
  alert("You cannot register because you are just born.");
} else {
  alert("You are not old enough to register for the course.");
}

let text = (age > 18) ? "You are a big baby :)\n" : "You are a little baby\n";
alert(text);

// ---------------------------------------------------------------------------------

let not = parseInt(prompt("Lütfen notunuzu giriniz:"));

if (not >= 90) {
  alert("AA");
} else if (not >= 85) {
  alert("BA");
} else if (not >= 80) {
  alert("BB");
} else if (not >= 75) {
  alert("CB");
} else if (not >= 70) {
  alert("CC");
} else if (not >= 65) {
  alert("DC");
} else if (not >= 60) {
  alert("DD");
} else {
  alert("Dersten Kaldınız...");
}

// --------------------------------------------------------------------------------- 

let cevap = prompt("Sorunun Cevabını Giriniz:");

if (cevap === "A") {
  alert("Yanlış cevap");
} else if (cevap === "B") {
  alert("Yanlış cevap");
} else if (cevap === "C") {
  alert("Doğru cevap");
} else if (cevap === "D") {
  alert("Yanlış cevap");
} else {
  alert("Şıklar A, B, C, D olmalıdır");
}