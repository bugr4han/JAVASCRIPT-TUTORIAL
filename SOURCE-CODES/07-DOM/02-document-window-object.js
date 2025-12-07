// Document Objesi İncelemesi

// let value ile geçici veri tutarız
let value;

// Sayfa yapısını göster
console.log(document);

// Sayfa başlığı
value = document.title;

// Tüm <script> etiketleri ve sayısı
value = document.scripts;
value = document.scripts.length;
value = document.scripts[9]; // varsa 10. script

// Tüm <a> etiketleri ve bazı bilgileri
value = document.links;
value = document.links[0]; // ilk link
value = document.links[document.links.length - 1]; // son link
value = document.links[document.links.length - 1].getAttribute("class");
value = document.links[document.links.length - 1].className;
value = document.links[document.links.length - 1].classList;

// Tüm <form> etiketleri ve bilgileri
value = document.forms;
value = document.forms.length;
value = document.forms["form"];
value = document.forms[0].id;
value = document.forms[0].getAttribute("id");
value = document.forms[0].name;
value = document.forms[0].getAttribute("name");
value = document.forms.item(1).children; // 2. formun çocukları

// 5. linkin bazı özellikleri
value = document.links.item(4);
value = document.links.item(4).id;
value = document.links.item(4).getAttribute("id");
value = document.links.item(4).getAttribute("class");
value = document.links.item(4).classList[3]; // 4. class (varsa)

// Sayfa adres bilgileri
value = document.location.href;
value = document.location.hostname;
value = document.location.port;
value = document.location.pathname;

// Diğer bilgiler
value = document.all; // tüm HTML elemanları
value = document.characterSet; // örn: UTF-8
value = document.domain;       // site.com
value = document.contentType;  // text/html

// Son değeri yazdır
console.log(value);
