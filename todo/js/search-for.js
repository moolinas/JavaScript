let todos = [
    {name: "Laundry",
     date: "23/2-2026",
     status: "Not done",
     todo: "Do laundry, black & white"},
     {name: "Grocery shopping",
     date: "24/2-2026",
     status: "Not done",
     todo: "Apples, Oranges, Mustard, Juice"},
     {name: "Vacuum clean",
     date: "24/2-2026",
     status: "Not done",
     todo: "Vacuum clean the house"}
    
  ];

  const searchInput = document.getElementById("searchInput");
  const resultList = document.getElementById("result-list");
  resultList.style.display = "none";

  function searchTodos (searchValue) {
    resultList.innerHTML = ""; //tömmer gamla resultat

    if(searchValue.trim() === "") {
      resultList.style.display = "none";
      return;
    }
      resultList.style.display = "block";
  
    const filteredTodos = todos.filter (todo => 
      todo.name.toLowerCase().includes(searchValue.toLowerCase())
    );

    filteredTodos.forEach(todo => {
      const list = document.createElement("li");
      list.textContent = `${todo.name} - ${todo.date} - ${todo.todo} - ${todo.status}`
      resultList.append(list);
    });

    seeAllButton.addEventListener("click", function() {
  if(ul.style.display === "none"){
    ul.style.display = "block";
    renderTodos();
    seeAllButton.textContent = "Close all todos";
  } else {
    ul.style.display = "none";
    seeAllButton.textContent = "View all todods";
  }
});
  }

  searchInput.addEventListener("input", function() {
    searchTodos(searchInput.value);
  });

  const goBackButton = document.getElementById("go-back-button")

goBackButton.addEventListener("click", function() {
  window.location.href = "/todo/index.html";
});