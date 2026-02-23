/*for (i=1; i<11; i++) {  //loop, 1-10
  console.log(i);
}

for (let i =1; i<=10; i++){  //loop, femmans ggr tabell
  console.log("5 x " +  i + " = " + (5*i)); //skriver ut 5x(siffran i loopen), summan blir 5*i
}

for (let i =1; i<=10; i++){
  console.log("6 x " + i + " = " + (6*i));
}

function numbers (){
  let a = 5;
  let b = 10;
  let sum = a + b;

  console.log(sum);
}

numbers();

function number (a, b){
console.log(a+b);
}

number(5, 15);
number(20, 15);
number(50, 15);
number("hej", "då");

//gissa talet


let randomNumber = Math.floor(Math.random() * 5) + 1;
console.log(randomNumber);

while (true) {

let guess = Number(prompt("Gissa ett tal mellan 1-5: "));

if (guess === randomNumber){
  alert("Du gissade rätt")
  break;
  
} else{
  alert("Du gissade fel, prova igen");
}
} 

let age = Number(prompt("Hur gammal är du?"));

if (age>=18) {
  console.log("Du är myndig");
} else {
  console.log("Du är ej myndig");
}

//Objekt
let hoodie = {  //skapar objekt
  size: "S",
  color: "Black",
  brand: "Adidas"
};

let hoodie2 = {
  size: "M",
  color: "White",
  brand: "Nike"
};

hoodie.color = "Green"; //ändrar färgen i efterhand

function hoodieInfo (h1, h2) {  //skapar funktion för att skriva ut
  console.log("Hoodie nr.1: " + h1.size + ", " + h1.color + ", " + h1.brand);
  console.log("Hoodie Nr.2: " + h2.size + ", " + h2.color + ", " + h2.brand
  );

}
  hoodieInfo(hoodie, hoodie2);
  

let bil = {
  brand: "Mercedez",
  start: function () {
    console.log (bil.brand + " startar!");
  }
}

bil.start ();

let book = {
  title: "Book of book",
  author: "Mr.Book",
  pages: 230
};

console.log("Total pages " + book.pages + " in " + book.title)

let dog = {
  name: "Troja",
  age: 9
};

dog.age = 10;

console.log(dog);

let mobil = {
  brand: "Iphone",
  model: "14 Plus",
  ring: function() {
    console.log("Ringer..")
  }
}

mobil.ring();


//bank simulator
account = {
  credit: 1000,  //har 1000kr på kontot
  deposit: function(belopp){   //skapar funktion för belopp
    this.credit = this.credit + belopp;  //this = det här objektet jag är inuti just nu. går att skriva account.credit också, samma sak. Krediten = krediten + belopp
    console.log("Du har nu satt in: " + belopp + (" kr"));
  }, 
  withdraw: function(belopp) {
    if(belopp>this.credit){  //om belopp är större än krediten
      console.log("Du har ej tillräckligt på kontot")
      return;
    }

    this.credit = this.credit - belopp; //krediten = krediten - belopp
    console.log("Du har nu tagit ut: " + belopp + ( "kr"));
  }
}

account.deposit(200); //sätter in 200kr
account.withdraw(500); //tar ut 500kr
account.deposit(2000);
account.withdraw(5000);


//spelkonto
player = {
  name: "Hunter",
  score: 0,
  wins: function(points){
    this.score = this.score + points
    console.log(this.name + " won " + points + " points. Now you have " + this.score + " in score!");
  },
  losses: function(points){
    this.score = this.score - points
    console.log(this.name + " lost " + points + " and has now " + this.score + " in score");
  }
}

player.wins(20);
player.losses(10);
player.wins(20);

//Väderstation
weatherStation = {
  city: "",  //lämnar tom så att man kan välja stad senare
  temperature: 20,
  increaseTemp: function(celcius, city){
    this.city = city; //detta sparar staden
    this.temperature = this.temperature + celcius
    console.log("The temperature in " + city + " has increased. It is now " + this.temperature + "degrees.");
  },
  decreaseTemp: function(celcius, city){
    this.city = city;
    this.temperature = this.temperature - celcius
    console.log("The temperature in " + city + " has decreased. It is now " + this.temperature + "degrees.")
  }
}

weatherStation.increaseTemp(10, "Karlstad");
weatherStation.decreaseTemp(5, "Karlstad");
weatherStation.increaseTemp(15, "Karlstad");
weatherStation.decreaseTemp(5, "Karlstad");

//varukorg

shoppingChart = {
  items: 5,
  totalCost: 2400,
  removeItem: function(item, money){
    this.totalCost = this.totalCost - money
    console.log("You removed " + item + " item. " + "The total amount is now: " + this.totalCost);
  },
  addItem: function(item, money) {
    this.totalCost = this.totalCost + money
    console.log("You added " + item + " item. " + "The total amount is now: " + this.totalCost);
  }
  }

  shoppingChart.removeItem(1, 200)
  shoppingChart.removeItem(5, 2000)
  shoppingChart.addItem(2, 400)
  shoppingChart.addItem(2, 2000)
  */

//Klasser

class Player {
  constructor(name, points) {
    this.name = name;
    this.score = 0;
  }

  win(points) {
    this.score += points;
    console.log(`${this.name} won ${points} points!`);
  }
}

  let player1 = new Player("Hunter");
  let player2 = new Player("Yasmine");

  player1.win(20);
  player1.win(10);
  player2.win(80);
  player2.win(-10);

  console.log("The total score is: " + player1.score)
  console.log("The total score is: " + player2.score)


  class Car {
    constructor(brand, amount){
      this.brand = brand;
      this.speed = 0;
    }

    accelerate(amount) {
      this.speed += amount;
      console.log(`${this.brand} has now ${this.speed} km/h in speed`)
    }

    brake(amount) {
      this.speed -= amount;
      console.log(`${this.brand} has now ${this.speed} km/h in speed`)
    }

    showSpeed() {
      this.brand + this.speed;
      console.log(`${this.brand} is going ${this.speed} km/h`)
    }
  }

  let car1 = new Car("Mercedez", 0);
  let car2 = new Car("Audi", 0);

  car1.accelerate(180);
  car1.brake(20);
  car1.showSpeed();

  car2.accelerate(150);
  car2.brake(20);
  car2.showSpeed();
