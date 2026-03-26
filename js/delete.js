let todos = JSON.parse(localStorage.getItem("todos")) || []; 

if (window.location.pathname === "/todo/delete.html") {  
  renderTodos();
}


function renderTodos () {
  
  const ul = document.getElementById("todo-list");

  ul.innerHTML = "";

  todos.forEach((todo, index) => {

    const li = document.createElement("li");

    li.textContent =
      `${todo.name} - ${todo.date} - ${todo.description} - ${todo.status}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete To-do";
    deleteBtn.classList.add("deleteBtn");

    deleteBtn.addEventListener("click", function () {
      deleteTodo(index);
    });

    li.append(deleteBtn);
    ul.append(li);

  });
} 

function deleteTodo (index) {
  todos.splice(index, 1);

  localStorage.setItem("todos", JSON.stringify(todos));

  renderTodos();

  const message = document.getElementById("message");
  message.textContent = "✅ Todo deleted successfully!";
}

const goBackButton = document.getElementById("go-back-button")

goBackButton.addEventListener("click", function() {
  window.location.href = "/todo/index.html";
});