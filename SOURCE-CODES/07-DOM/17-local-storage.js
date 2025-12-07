// app.js

/*
============================================
LOCAL STORAGE + TODO LIST (EĞİTİCİ)
============================================
*/

/*
--------------------------------------------
ELEMENT SEÇİMLERİ
--------------------------------------------
*/

const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo");
const todoList = document.getElementById("todo-list");
const clearTodosBtn = document.getElementById("clear-todos");

/*
--------------------------------------------
SAYFA YÜKLENİNCE TODOLARI GETİR
--------------------------------------------
*/

document.addEventListener("DOMContentLoaded", loadTodosFromStorage);

/*
--------------------------------------------
TODO EKLEME
--------------------------------------------
*/

form.addEventListener("submit", addTodo);

function addTodo(e) {
  const todoText = todoInput.value.trim();

  if (todoText === "") return;

  addTodoToUI(todoText);
  addTodoToStorage(todoText);

  todoInput.value = "";
  e.preventDefault();
}

/*
--------------------------------------------
UI'YA TODO EKLEME
--------------------------------------------
*/

function addTodoToUI(todo) {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between";
  li.textContent = todo;

  const deleteLink = document.createElement("a");
  deleteLink.href = "#";
  deleteLink.className = "delete-item";
  deleteLink.innerHTML = '<i class="fa fa-remove"></i>';

  li.appendChild(deleteLink);
  todoList.appendChild(li);
}

/*
--------------------------------------------
LOCAL STORAGE'A TODO EKLEME
--------------------------------------------
*/

function addTodoToStorage(todo) {
  let todos = getTodosFromStorage();
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
}

/*
--------------------------------------------
LOCAL STORAGE'DAN TODOS GETİRME
--------------------------------------------
*/

function getTodosFromStorage() {
  let todos;

  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }

  return todos;
}

function loadTodosFromStorage() {
  let todos = getTodosFromStorage();

  todos.forEach(function (todo) {
    addTodoToUI(todo);
  });
}

/*
--------------------------------------------
TEK TODO SİLME
--------------------------------------------
*/

todoList.addEventListener("click", deleteTodo);

function deleteTodo(e) {
  if (e.target.className === "fa fa-remove") {
    const todoLi = e.target.parentElement.parentElement;
    const todoText = todoLi.textContent;

    todoLi.remove();
    deleteTodoFromStorage(todoText);
  }
}

function deleteTodoFromStorage(todo) {
  let todos = getTodosFromStorage();

  todos = todos.filter(function (item) {
    return item !== todo;
  });

  localStorage.setItem("todos", JSON.stringify(todos));
}

/*
--------------------------------------------
TÜM TODOLARI TEMİZLE
--------------------------------------------
*/

clearTodosBtn.addEventListener("click", clearAllTodos);

function clearAllTodos(e) {
  localStorage.clear();
  todoList.innerHTML = "";
  e.preventDefault();
}

/*
============================================
EKSTRA: LOCAL STORAGE TEMEL ÖRNEKLER
============================================
*/

// Veri ekleme
localStorage.setItem("motion1", "Push up");
localStorage.setItem("motion2", "Barfix");

// Veri okuma
console.log(localStorage.getItem("motion1"));

// Dizi saklama
let motions = ["Push up", "Barfix", "Burpee", "Squat"];
localStorage.setItem("motions", JSON.stringify(motions));

// Dizi okuma
let storedMotions = JSON.parse(localStorage.getItem("motions"));
storedMotions.forEach(function (motion) {
  console.log("Egzersiz:", motion);
});
