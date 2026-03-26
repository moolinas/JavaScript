const todos = JSON.parse(localStorage.getItem("todos")) || [];

document.getElementById("addToDoBtn").addEventListener("click", addTodo);

function addTodo() {
  let name = document.getElementById("searchInput").value;
  let description = document.getElementById("todo").value;
  let status = document.getElementById("status").value;
  let date = document.getElementById("myDate").value;

  let newTodo = {
    name,
    description,
    status,
    date
  };

  todos.push(newTodo);

  localStorage.setItem("todos", JSON.stringify(todos));

  const message = document.getElementById("message");
  message.textContent = "✅ Todo added successfully!";
}

const goBackButton = document.getElementById("go-back-button")

goBackButton.addEventListener("click", function() {
  window.location.href = "/todo/index.html";
});