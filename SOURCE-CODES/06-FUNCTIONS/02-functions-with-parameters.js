// Toplama fonksiyonu
function toplama(a, b, c) {
    console.log("Toplamları = " + (a + b + c));
}

// Selamlama fonksiyonu
function selamlama(isim) {
    console.log("Selamlar " + isim);
}

// Fonksiyon çağrıları
selamlama("Murat");
selamlama("Ayşe");
toplama(3, 4, 5);
toplama(10, 12, 20);

// ------------------------------------------------------------------------------

let sentence = "Merhaba bu bir test cümlesidir hadi kodunu yazalım";

function kelimeSayisiBul(mySentence) {
    let counter = 0;
    for(let i = 0; i < mySentence.length; i++) {
        if(mySentence.charAt(i) == " ") {
            counter++;
        }
    }
    return counter+1;
}

let SentenceCount = kelimeSayisiBul(sentence);

console.log(SentenceCount);