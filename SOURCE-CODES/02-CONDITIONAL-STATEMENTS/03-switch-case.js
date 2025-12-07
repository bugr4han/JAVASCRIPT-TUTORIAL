let grade = prompt("Enter your grade (A, B, C, D, F):");

switch (grade) {
  case "A":
    alert("Excellent");
    break;
  case "B":
    alert("Good grade");
    break;
  case "C":
    alert("Fair grade");
    break;
  case "D":
    alert("At least not an F");
    break;
  case "F":
    alert("You failed");
    break;
  default:
    alert("Enter a valid grade");
}

// ---------------------------------------------------------------------------------

let islem = parseInt(prompt("Bir işlem numarası girin (1-4):"));

switch (islem) {
  case 1:
    alert("1.işlem");
    break;
  case 2:
    alert("2.işlem");
    break;
  case 3:
    alert("3.işlem");
    break;
  case 4:
    alert("4.işlem");
    break;
  default:
    alert("Geçersiz işlem...");
    break;
}

// ---------------------------------------------------------------------------------

let number = 5;

switch (number) {
  case 1:
    console.log("Girilen Sayi : 1");
    break;
  case 2:
    console.log("Girilen Sayi : 2");
    break;
  case 3:
    console.log("Girilen Sayi : 3");
    break;
  case 4:
    console.log("Girilen Sayi : 4");
    break;
  case 5:
    console.log("Girilen Sayi : 5");
    break;
  default:
    console.log("1 ile 5 Arasında bir sayı giriniz!");
}
