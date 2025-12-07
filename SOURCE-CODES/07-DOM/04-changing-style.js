// ---------------------------------------------
// 🎨 Stil Özelliklerini Uygulama ve Anlamak
// ---------------------------------------------

// 🔹 Tek Bir Liste Öğesi (.list-group-item) Üzerinde Stil Değişikliği
const todo = document.querySelectorAll(".list-group-item")[0];

todo.style.color = "#fff";               // Yazı rengi: beyaz
todo.style.backgroundColor = "purple";  // Arka plan: mor
todo.style.fontWeight = "bold";         // Kalın yazı
todo.style.paddingTop = "20px";         // Üstten boşluk
todo.style.paddingLeft = "70px";        // Soldan boşluk

// 🔹 Liste Konteyneri (.list-group) Üzerinde Stil Değişikliği
const todoList = document.querySelector(".list-group");
todoList.style.marginTop = "60px";      // Üstten boşluk

// 🔹 Silme Butonu (#todoClearButton) Üzerinde Stil Değişikliği
const clearButton = document.querySelector("#todoClearButton");

clearButton.style.backgroundColor = "red";   // Arka plan: kırmızı
clearButton.style.fontWeight = "bold";       // Kalın yazı
clearButton.style.padding = "10px";          // İç boşluk
clearButton.style.borderRadius = "50px";     // Tam oval kenar

// 🔹 Alternatif Silme Butonu (#clear-todos) İçin Özellik ve Stil Ayarları
const clearTodos = document.querySelector("#clear-todos");

clearTodos.className = "btn btn-primary";                        // Class değişimi
clearTodos.style.color = "#000";                                 // Yazı rengi: siyah
clearTodos.style.marginLeft = "50px";                            // Soldan boşluk
clearTodos.href = "https://www.google.com.tr";                   // Link hedefi
clearTodos.target = "_blank";                                    // Yeni sekmede aç
clearTodos.textContent = "Silin";                                // Düz yazı
clearTodos.innerHTML = "<span style='color:green'>Silin</span>"; // HTML içeriği

// ---------------------------------------------
// 🟦 Liste Öğelerine Toplu Stil Uygulama
// ---------------------------------------------

// 🔸 Tek sıra (odd) olan <li> öğelerine stil
const oddListItems = document.querySelectorAll("li:nth-child(odd)");
oddListItems.forEach(el => {
  el.style.background = "#ccc";  // Gri arka plan
  el.style.color = "red";        // Kırmızı yazı
});

// 🔸 Çift sıra (even) olan <li> öğelerine stil
const evenListItems = document.querySelectorAll("li:nth-child(even)");
evenListItems.forEach(el => {
  el.style.background = "#eee";  // Açık gri arka plan
  el.style.color = "blue";       // Mavi yazı
});