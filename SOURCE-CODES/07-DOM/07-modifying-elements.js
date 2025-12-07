// Elementleri Değiştirmek

const cardBody = document.querySelectorAll(".card-body")[1];

// <h5 class="card-title">Todo Listesi</h5>

const newTitle = document.createElement("h2");
newTitle.className="card-title";
newTitle.textContent = "Todo Listesi - Yeni";

cardBody.replaceChild(newTitle,cardBody.childNodes[1]);

// -----------------------------------------------------------------------------------

const todoInput = document.getElementById("todo");
let element;

element = todoInput;
element = todoInput.classList;

// todoInput.classList.add("newClass");
// todoInput.classList.add("newClass2");
// todoInput.classList.remove("form-control");

element = todoInput;
element = todoInput.placeholder;
element = todoInput.getAttribute("placeholder");
todoInput.setAttribute("placeholder", "Naber");
todoInput.setAttribute("title", "Input");
todoInput.removeAttribute("name");

element = todoInput;
// element = todoInput.hasAttribute("name");

console.log(element);
