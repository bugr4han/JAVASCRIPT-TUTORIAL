// BREAK kullanımı - for döngüsüyle
console.log("BREAK kullanımı:");
for (let i = 0; i < 10; i++) {
    if (i === 5) 
        break; // i 5 olunca döngüyü tamamen durdur
    console.log(i);
}

console.log("\n");

// CONTINUE kullanımı - for döngüsüyle
console.log("CONTINUE kullanımı:");
for (let i = 0; i < 10; i++) {
    if (i === 5) 
        continue; // i 5 olunca bu turu atla
    console.log(i);
}

console.log("\n");

// CONTINUE kullanımı - while döngüsüyle
console.log("CONTINUE kullanımı (while):");
let i = 0;
while (i < 10) {
    if (i === 5) {
        i++;
        continue; // i 5 olduğunda yazmadan atla
    }
    console.log(i);
    i++;
}