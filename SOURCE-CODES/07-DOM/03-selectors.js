// ---------------------------------------------
// 🔍 DOM Elemanlarını Seçme Yöntemleri
// ---------------------------------------------

// getElementById("id")            → Belirtilen ID'ye sahip tek elementi getirir
// getElementsByClassName("class") → Aynı class'a sahip tüm elementleri getirir (HTMLCollection)
// getElementsByTagName("tag")     → Belirtilen tag'e sahip tüm elementleri getirir (HTMLCollection)
// querySelector("seçici")         → CSS seçiciyle ilk eşleşen elementi getirir
// querySelectorAll("seçici")      → CSS seçiciyle eşleşen tüm elementleri getirir (NodeList)

// ---------------------------------------------
// 🔍 DOM Elemanlarını Seçme Yöntemleri
// ---------------------------------------------

// ID ile seçim
const todoForm = document.getElementById("todo-form");
const tasksTitle = document.getElementById("tasks-title");
const todoAddButton = document.getElementById("todoAddButton");
console.log(todoAddButton); // Buton elementi
console.log(todoAddButton.getAttribute("id")); // "todoAddButton"

// Class ile seçim
const listItems = document.getElementsByClassName("list-group-item");
const cardHeaders = document.getElementsByClassName("card-header");
console.log(listItems); // HTMLCollection
Array.from(listItems).forEach((item) => console.log(item)); // Her birini yazdır

// Tag ile seçim
const allDivs = document.getElementsByTagName("div");
const forms = document.getElementsByTagName("form");
const liTags = document.getElementsByTagName("li");
console.log(forms[1]?.id, forms[1]?.name);

// querySelector → CSS seçiciyle ilk eşleşen
const firstListItem = document.querySelector(".list-group-item");
const anyLi = document.querySelector("li");
const anyDiv = document.querySelector("div");
const clearButton = document.querySelector("#todoClearButton");
const clearTodos = document.querySelector("#clear-todos");

console.log(firstListItem, anyLi, anyDiv, clearButton, clearTodos);

// querySelectorAll → CSS seçiciyle tüm eşleşenler
const allListItems = document.querySelectorAll(".list-group-item");
allListItems.forEach((el) => console.log(el)); // Hepsini yazdır

// 🔹 Pseudo Seçiciler ile liste elemanları
const firstLi = document.querySelectorAll("li:first-child");
const lastLi = document.querySelectorAll("li:last-child");
const thirdLi = document.querySelectorAll("li:nth-child(3)");
const oddLi = document.querySelectorAll("li:nth-child(odd)");
const evenLi = document.querySelectorAll("li:nth-child(even)");

console.log(firstLi, lastLi, thirdLi);

// ---------------------------------------------
// 🧪 DOM Özellikleri
// ---------------------------------------------

// Class işlemleri
console.log(todoAddButton.className); // string olarak class
console.log(todoAddButton.classList); // classList dizisi
console.log(todoAddButton.classList[3]); // 4. class
todoAddButton.classList.forEach((c) => console.log(c)); // Tüm classlar

// Metin ve HTML içerikleri
console.log(todoAddButton.textContent); // Düz metin
console.log(todoAddButton.innerHTML); // HTML'li içerik

todoAddButton.textContent = "<b>Todo Ekleyin</b>"; // Düz yazar
todoAddButton.innerHTML = "<b>Todo Ekleyin</b>"; // Kalın yapar

// clearTodos özellikleri
console.log(clearTodos.id);
console.log(clearTodos.className);
console.log(clearTodos.classList[1]);
console.log(clearTodos.textContent);
console.log(clearTodos.innerHTML);
console.log(clearTodos.href);
console.log(clearTodos.style);
