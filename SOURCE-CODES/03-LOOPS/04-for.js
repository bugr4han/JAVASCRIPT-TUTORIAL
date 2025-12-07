const N = parseInt(prompt("Enter a Number : "));
let factorial = 1;
for (let i = 1; i <= N; i++) {
  factorial *= i;
}
console.log(N + "! : " + factorial);

// ---------------------------------------------------------------------------------

let sayac,
  toplam = 0;

for (sayac = 1; sayac <= 10; sayac += 2) {
  console.log(sayac + " ");
}

for (sayac = 1; sayac <= 10; sayac += 2) {
  toplam += sayac;
}

console.log();
console.log(toplam);

// ---------------------------------------------------------------------------------

let number,
  i,
  count = 0;

for (i = 1; i <= 5; i++) {
  number = parseInt(prompt("Enter the " + i + ". number: "));

  if (number % 3 === 0 && number % 5 === 0) {
    count++;
  }
}

console.log(count + " numbers are divisible by both 3 and 5.");
