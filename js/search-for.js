  const searchInput = document.getElementById("searchInput");
  const resultList = document.getElementById("result-list");
  resultList.style.display = "none";

  function searchTodos (searchValue) {
    resultList.innerHTML = ""; //tömmer gamla resultat
    
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    
    if(searchValue.trim() === "") {
      resultList.style.display = "none";
      return;
    }
      resultList.style.display = "block";

    
  
    const filteredTodos = todos.filter (todo => 
      todo.name.toLowerCase().includes(searchValue.toLowerCase())
    );

    if (filteredTodos.length === 0) {
      resultList.innerHTML = "<li>No to-dos found</li>";
    }

    filteredTodos.forEach(todo => {
      const list = document.createElement("li");
      list.textContent = `${todo.name} - ${todo.date} - ${todo.description} - ${todo.status}`
      resultList.append(list);
    });

  }

  searchInput.addEventListener("input", function() {
    searchTodos(searchInput.value);
  });

  const goBackButton = document.getElementById("go-back-button")

goBackButton.addEventListener("click", function() {
  window.location.href = "/todo/index.html";
});