/*document.querySelector("h1").textContent = "Hej på dig"; //skriver text med JS
document.querySelector("h1").style.color = "white";  //ändrar textfärg
document.querySelector("h1").style.fontSize = "2rem";  //ändrar storlek
document.querySelector("h1").style.fontWeight = "800"  //ändrar weight

document.body.style.backgroundColor = "grey";  //ändrar bakgrundsfärg på sidan

document.querySelectorAll("a").length;  //räknar antal länkar

let p = document.createElement("p");  //skapar nytt element
p.textContent = "Ny text";  //med text
document.body.append(p);  //lägger till den i p

let button = document.createElement("button");  //skapar knapp
button.textContent = "Klicka här";  //med text
document.body.append(button);

button.addEventListener("click", function () {
  alert("Du klickade på knappen!");
});
 

let p = document.createElement("p"); //skapar ett element, inget syns än
p.textContent = "Hej! Jag skapades med DOM"; //lägger till text, men syns fortfarand ej
document.body.append(p); //här skapar vi den så att den syns på sidan. "Lägg till element i body och det ska vara en paragraf (p)"

let button = document.createElement("button"); //skapar element (knapp)
button.textContent = "Klicka här!" //lägger till text
document.body.append(button);  //skapar den så att den syns på sidan

let h1 = document.createElement("h1");
h1.textContent = "H1 text";
document.body.append(h1);

let input = document.createElement("input"); //skapar input
//input.textContent = "Detta är en input"; //denna funkar ej då texter ej finns i inputs
document.body.append(input); //här skapar vi den så att den syns på sidan

//för att få en input att ha en text behöver man använda .value:

let input2 = document.createElement("input");
input2.value = "Detta är en input";  
document.body.append(input2); //nu syns input + text på sidan. Vi skapar element, ger den ett värde, sen skapar den på sidan

let input3 = document.createElement("input");
input3.placeholder = "Detta är en input2"; //placeholder funkar även för inputs, men texten blir svagare i färg
document.body.append(input3); //måste referera till rätt variabel i parentesen

let input4 = document.createElement("input");
input4.value = "Detta är en input";
document.body.append(input4);*/

let input = document.createElement("input"); //skapar en input
input.placeholder = "Skriv något här";  //lägger till text i input
document.body.append(input); //lägger till den på sidan

input.style.border = "2px solid black"; //lägger till svart färg på border
input.style.padding = "1rem"; //ändrar storlek på input
input.style.outline = "none"; //tar bort det svarta (för att det gröna/röda ska komma fram)
input.style.boxShadow = "none";   //tar bort det svarta (för att det gröna/röda ska komma fram)

let button = document.createElement("button"); //skapar en knapp
button.textContent = "Visa text från input när trycker här"; //lägger till text i knapp
document.body.append(button); //lägger till den på sidan

button.style.backgroundColor = "black"; //ändrar färg på knapp
button.style.color = "white"; //ändrar textfärg
button.style.padding = "1rem";  //ändrar storlek

let p = document.createElement("p");  //skapar en text-rad
p.style.display = "none"; //text syns ej från start, döljer den
document.body.append(p);  //lägger till den på sidan

p.style.color = "blue";  //ändrar färg på text
p.style.fontSize ="2rem";  //ändrar storlek

input.addEventListener("input", function () { //skapar funktion för att ändra borderfärg vid skrivande
  if(input.value !== "") { //om value i input inte är tomt
    input.style.border = "2px solid green"; //gör border grön
  } else {
    input.style.border = "2px solid red"; //annars (dvs om tomt) gör den röd
  }
});

button.addEventListener("click", function(){  //skapar en funktion för att ngt ska hända när vi trycker på knappen
  p.textContent = input.value;  //"paragrafens text kommer att bli värder av input (dvs det som anv skriver i input)"

  if (p.style.display === "none") {  //när text är dold (startläge) och du trycker på knapp (eftersom ligger inuti click-funktion):
    p.style.display = "block";  //så tas text fram (block)
    button.textContent = "Dölj text från input"; //och denna text ersätter förra
  } else {
    p.style.display = "none"; //annars (dvs om den är dold) så döljs text igen, genom att vi klickar
    button.textContent = "Visa text från input när trycker här"; //och denna text ersätter
  }
});

let button2 = document.createElement("button");  //skapar knapp
button2.textContent = "Tryck här för att se hemligt ord";
document.body.append(button2);

button2.style.backgroundColor = "red"; //ger den styling
button2.style.padding = "1rem";
button2.style.fontWeight = "bold";

let p2 = document.createElement("p"); //skapar ett ord
p2.textContent = "Tjilevippen";
p2.style.display = "none"; //döljer ordet genom display none
document.body.append(p2);

button2.addEventListener("click", function() { //funktion för att klicka på knapp
  if (p2.style.display === "none") {  //om vi klickar på knapp när text är dold
    p2.style.display = "block";  //ta fram text
    button2.textContent = "Dölj hemligt ord";  //och byt ut text på knapp
  } else {
    p2.style.display = "none"; //annars (dvs om text är synlig), dölj text
    button2.textContent = "Tryck här för att se hemligt ord"; //ändrar knapp-text
  }
});


let button3 = document.createElement("button");
button3.textContent = "Tryck här för att se dagens datum";
document.body.append(button3);

button3.style.backgroundColor = "black";
button3.style.padding = "1rem";
button3.style.fontWeight = "bold";
button3.style.color = "limegreen";


let p3 = document.createElement("p");
p3.textContent = "21 Februari 2026";
p3.style.display = "none";
document.body.append(p3);

button3.addEventListener("click", function (){
  if(p3.style.display === "none"){
    p3.style.display = "block";
    button3.textContent = "Dölj dagens datum";
  } else {
    p3.style.display = "none";
    button3.textContent = "Tryck här för att se dagens datum";
  }
});


//skapa knapp som räknar varje gång du trycker på den
let button4 = document.createElement("button");
button4.textContent = "Klicka här";
document.body.append(button4);

button4.style.backgroundColor = "white";
button4.style.padding = "1rem";
button4.style.fontWeight = "bold";

let counting = 0; //skapa variabel för att räkna varje klick

let p4 = document.createElement("p"); //skapar variabel för kommande text
document.body.append(p4);

button4.addEventListener("click", function () {
  counting++;  //när klickar, öka med 1
  p4.textContent = "Du har klickat " + counting + " gånger";  //ger texten värde
});

//skapa lista från input
let input5 = document.createElement("input"); //skapar input
input5.placeholder = "Vad vill du lägga till i listan?";
document.body.append(input5);

input5.style.padding = "1rem";
input5.style.border = "2px solid black";

let button5 = document.createElement("button"); //skapar knapp
button5.textContent = "Lägg till";
document.body.append(button5);

button5.style.padding = "1rem";
button5.style.border = "2px solid black";

let ul = document.createElement("ul"); //skapar lista
document.body.append(ul);

button5.addEventListener("click", function() { //när trycker på knapp
  let li = document.createElement("li"); //skapa en li (värden i ul, lista)
  li.textContent = input5.value; //text i li är text från anv i input

  ul.append(li);  //li-värden läggs in i ul (listan)

  input5.value = ""; //startvärde på input är tomt
  
});