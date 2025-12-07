// Şu anki tarih–saat
let date = new Date();

// ===== GET METHODS =====

// getFullYear(): Yılı döndürür
console.log("getFullYear():", date.getFullYear());

// getMonth(): Ayı döndürür (0–11)
console.log("getMonth():", date.getMonth());

// getDate(): Ayın gününü döndürür
console.log("getDate():", date.getDate());

// getDay(): Haftanın gününü döndürür (0–6)
console.log("getDay():", date.getDay());

// getHours(): Saati döndürür
console.log("getHours():", date.getHours());

// getMinutes(): Dakikayı döndürür
console.log("getMinutes():", date.getMinutes());

// getSeconds(): Saniyeyi döndürür
console.log("getSeconds():", date.getSeconds());

// getMilliseconds(): Milisaniyeyi döndürür
console.log("getMilliseconds():", date.getMilliseconds());

// getTime(): 1970’ten itibaren geçen ms
console.log("getTime():", date.getTime());

// getTimezoneOffset(): Dakika cinsinden saat farkı
console.log("getTimezoneOffset():", date.getTimezoneOffset());

// getUTCFullYear(): UTC yılı
console.log("getUTCFullYear():", date.getUTCFullYear());

// getUTCMonth(): UTC ay
console.log("getUTCMonth():", date.getUTCMonth());

// getUTCDate(): UTC gün
console.log("getUTCDate():", date.getUTCDate());

// getUTCDay(): UTC haftanın günü
console.log("getUTCDay():", date.getUTCDay());

// getUTCHours(): UTC saat
console.log("getUTCHours():", date.getUTCHours());

// getUTCMinutes(): UTC dakika
console.log("getUTCMinutes():", date.getUTCMinutes());

// getUTCSeconds(): UTC saniye
console.log("getUTCSeconds():", date.getUTCSeconds());

// getUTCMilliseconds(): UTC milisaniye
console.log("getUTCMilliseconds():", date.getUTCMilliseconds());


// ===== SET METHODS =====

// setFullYear(): Yılı değiştirir
date.setFullYear(2025);

// setMonth(): Ayı değiştirir
date.setMonth(0);

// setDate(): Günü değiştirir
date.setDate(15);

// setHours(): Saati değiştirir
date.setHours(10);

// setMinutes(): Dakikayı değiştirir
date.setMinutes(30);

// setSeconds(): Saniyeyi değiştirir
date.setSeconds(45);

// setMilliseconds(): Milisaniyeyi değiştirir
date.setMilliseconds(500);

// setUTCFullYear(): UTC yılı değiştirir
date.setUTCFullYear(2026);

// setUTCMonth(): UTC ay
date.setUTCMonth(5);

// setUTCDate(): UTC gün
date.setUTCDate(20);

// setUTCHours(): UTC saat
date.setUTCHours(12);

// setUTCMinutes(): UTC dakika
date.setUTCMinutes(0);

// setUTCSeconds(): UTC saniye
date.setUTCSeconds(0);

// setUTCMilliseconds(): UTC milisaniye
date.setUTCMilliseconds(0);


// ===== TO / FORMAT METHODS =====

// toString(): Tam tarih stringi
console.log("toString():", date.toString());

// toDateString(): Tarih kısmı
console.log("toDateString():", date.toDateString());

// toTimeString(): Saat kısmı
console.log("toTimeString():", date.toTimeString());

// toUTCString(): UTC string
console.log("toUTCString():", date.toUTCString());

// toISOString(): ISO format
console.log("toISOString():", date.toISOString());

// toLocaleDateString(): Yerel tarih
console.log("toLocaleDateString():", date.toLocaleDateString());

// toLocaleTimeString(): Yerel saat
console.log("toLocaleTimeString():", date.toLocaleTimeString());

// toLocaleString(): Yerel tarih + saat
console.log("toLocaleString():", date.toLocaleString());

// valueOf(): Timestamp (ms)
console.log("valueOf():", date.valueOf());
