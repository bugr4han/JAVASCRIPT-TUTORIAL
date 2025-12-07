/*
    var:
        - Eski yöntemdir (ES5 öncesi).
        - Function Scope (Sadece fonksiyon içinde tanımlıysa o fonksiyona özeldir).
        - Aynı isimle tekrar tanımlanabilir (bu hata yaratmaz ama karışıklık oluşturabilir).
        - Hoisting (Yukarı çekme) özelliğine sahiptir: Tanımlama satırı kodun en başına taşınır.

    let:
        - Yeni nesil değişken tanımlama yöntemidir (ES6).
        - Block Scope'a sahiptir ({} süslü parantez içinde tanımlandıysa sadece orada geçerlidir).
        - Aynı isimle tekrar tanımlanamaz (hata verir).
        - Hoisting vardır ama tanımlanmadan önce kullanılamaz (Temporal Dead Zone).

    const:
        - let ile aynı scope kurallarına sahiptir (Block Scope).
        - Sabit (constant) değerler için kullanılır.
        - Tanımlandıktan sonra değeri değiştirilemez.
        - Genellikle sabit ve değişmeyecek veriler için tercih edilir.
*/

var myNumber1 = 10; // var ile tanımlandı, global veya function scope'tadır
var myNumber2 = 20;

console.log(myNumber1 + myNumber2); // 30

let myNumber3 = 30; // let ile tanımlandı, block scope'tadır
let myNumber4 = 40;

console.log(myNumber3 + myNumber4); // 70

const myNumber5 = 50; // const ile tanımlandı, değeri değiştirilemez
const myNumber6 = 60;

console.log(myNumber5 + myNumber6); // 110
// myNumber5 = 40; // HATA! const ile tanımlanan bir değişkenin değeri değiştirilemez