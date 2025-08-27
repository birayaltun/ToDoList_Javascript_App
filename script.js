const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todoList");

const savedTodosJSON = localStorage.getItem('todos');
const savedTodos = savedTodosJSON ? JSON.parse(savedTodosJSON)
    : [];

for (const todo of savedTodos) {
    addTodoToList(todo);
}

// Yeni bir görev eklemek için fonksiyon.
function addTodo() {
    const todoText = todoInput.value.trim();
    if (todoText === "") return;

    const todo = {
        id: Date.now(),
        text: todoText,
        complated: false,
    }

    savedTodos.push(todo);
    localStorage.setItem('todos', JSON.stringify(savedTodos));
    addTodoToList(todo);
    input.value = "";
}

// Görevin tamamlanma durumunu değiştirmek için fonksiyon
function toggleComplete(id) {
    const todo = savedTodos.find((todo) => todo.id === id);
    todo.complated = !todo.complated;

    localStorage.setItem = ("todos", JSON.stringify(savedTodos));
    const todoElement = document.getElementById(id);   // xxxxxxxxxxxxxxx
    todoElement.classList.toggle('complated', todo.complated);
}

// Görevi düzenleme fonksiyonu
function editTodo(id) {
    const todo = savedTodos.find((todo) => todo.id === id);
    const newText = prompt("Görevi düzenleyin: ", todo.text);

    if (newText !== null) {
        todo.text = newText.trim();
        localStorage.setItem("todos", JSON.stringify(savedTodos));
        const todoElement = document.getElementById(id);
        todoElement.querySelector("span").textContent = newText;
    }
}

// Görevi listeden silme fonksiyonu 
function removeTodo(id) {
    const todoElement = document.getElementById(id);
    todoElement.style.animation = 'fadeOut 0.3s ease';

    setTimeout(() => {
        savedTodos.splice(
            savedTodos.findIndex((todo)=> todo.id === id),1
        );
        localStorage.setItem('todos', JSON.stringify(savedTodos));
        todoElement.remove();
    }, 300);


};

// Listeye ekleme fonksiyonu 
function addTodoToList(todo) {
    const li = document.createElement("li");
    li.setAttribute("id", todo.id);
    li.innerHTML = `
         <span title="${todo.text}">${todo.text}</span>
         <button onclick="toggleComplete(${todo.id})"><i class="fa-solid fa-check"></i></button>
         <button onclick="editTodo(${todo.id})"><i class="fa-solid fa-pen-to-square"></i></button>
         <button onclick="removeTodo(${todo.id})"><i class="fa-solid fa-trash"></i></button>
    `

    li.classList.toggle("complated", todo.complated)
    todoList.appendChild(li);
}


