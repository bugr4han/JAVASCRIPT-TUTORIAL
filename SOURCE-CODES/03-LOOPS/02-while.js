let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}

// ---------------------------------------------------------------------------------

let number = 1;
while (number != 0) {
  number = parseInt(prompt("Enter a number: "));

  if (number < 0 || number > 10) {
    console.log("Please enter a number between 1 and 10.");
  } else {
    i = 1;
    while (i <= 10 && number != 0) {
      console.log(number + " X " + i + " = " + number * i);
      i++;
    }
    console.log("");
  }
}

// ---------------------------------------------------------------------------------

const N1 = parseInt(prompt("Enter a Number : "));
let factorial = 1;
i = 1;
while (i <= N1) {
  factorial *= i;
  i++;
}
console.log(N1 + "! : " + factorial);

// ---------------------------------------------------------------------------------
const N = parseInt(prompt("Enter a Number : "));
let reverse = 0;
let remainder;
while (N > 0) {
  remainder = N % 10;
  reverse = reverse * 10 + remainder;
  N = Math.floor(N / 10);
}
console.log("Reverse : " + reverse);
