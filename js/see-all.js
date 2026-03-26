if (window.location.pathname === "/todo/see-all.html") {  //om sidan är see all
  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  const seeAllButton = document.getElementById("see-all-button"); //hämta alla element innan dom ska användas (i funktion)
  seeAllButton.textContent = "View all todos";
  const ul = document.getElementById("todo-list"); //skapa en lista som heter todo-list
  ul.style.display = "none";

  function renderTodos () {
  
  ul.innerHTML = ""; //innerHTML = allt som finns inuti html-elementet, dvs i detta fall allt från html som finns i ul

  
  todos.forEach(todo => {  //foreach = gör ngt med listan. För varje todo som skapas så skapas en li som läggs intui existerande ul
    const li = document.createElement("li");
    li.textContent = `${todo.name} - ${todo.date}  - ${todo.description} - ${todo.status}`; //värden från array
    ul.append(li);
    
  });
 }
 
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

const goBackButton = document.getElementById("go-back-button")

goBackButton.addEventListener("click", function() {
  window.location.href = "/todo/index.html";
});