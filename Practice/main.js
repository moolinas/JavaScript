//övningar från github

//vecka1

//kom igång, 1
console.log("Hello world");

/*hämta input, 4
let input = prompt("write something");
*/

//variabler, 1
let myName = ("Yasmine");

//variabler, 2
console.log(`${myName}`);

//variabler, 4
let myNumbers = [1, 2, 3];

console.log(myNumbers [0]);
console.log(myNumbers [1]);
console.log(myNumbers [2]);

//variabler, 5
let firstNumber = 2;
let secondNumber = 4;

let result = firstNumber + secondNumber;
console.log(result);

//variabler, 6
let opposite = false;
opposite = true;
console.log(!opposite); //den blir automatiskt false

/*variabler, 7
let a = 5;
let b = 3;
let c = a + b; // c=8
let d = a == 4 || c == 2; // false, a != 4 och c != 2
let e = d && true; // d = false, därav blir e = false, ej true
let f = "a" === d; // a är ett nummer, ej string, och d är boolean false. f = false
console.log(!f); // svaret blir true eftersom att console säger "f är inte lika med"
*/

//variabler, 8
/*
let a = 5;
let c = a + b;
let b = 2;
console.log("Summa: ", c); //felet uppstår för att JS läser uppifrån och ned, kod är felplacerad. b måste deklareras innan det kan användas
*/

/*
let a = "Hej!"; = sträng
let b = 1; = number
let c = true; = boolean true
let d = false; = boolean false
let e = {}; = objekt
let f = []; = array
let g = [1, "Hej"]; = array
let h = "7"; = sträng
let i = "true"; = sträng
let j = true && true; = boolean
let k = 1 + 0.3; = number
let l = "1" + 2; = sträng 
let m = { a: 1 }; objekt med property
let n = [{ a: 1 }]; array med objekt
let o = { a: [1] }; objekt med array
let p = { a: true || 1 < 3 }; objekt
*/

//del 2, arrayer
//1
let list = [5, 15, 20];
let sum = list[0] + list[1] + list[2];
console.log(sum);

//2
let list2 = ["a", "b", "c"];
list2[0] = "1";
list2[1] = "2";
list2[2] = "3";

console.log(list2);

//3
let list3 = [2]; //skapar array

for (let i = 0; i < 2; i++){ // skapar räknare i som börjar på 0. i<2 = kör loopen 2 ggr. öka i med 1 varje gång loop körs. 
list3.push(list3[list3.length - 1]*2); // push lägger till nytt värde i listan. list3.length ger antalaet element som finns i arrayen. -1 index på sista element i array, tex 1-1 = 0 -> list3[0] = 2
}

console.log(list3);

//4
let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

nums = nums.filter(tal=> tal % 2 === 0); // filter går igenom alla elemnt i array och skapar ny. tal % 2 === 0, kollar om tal är jämnt.
console.log(nums);

//del 3, villkorsatser

//3
let g = 5;
let h = 2;
let i = g < h;
if (i) {
  console.log("G");
} else {
  console.log("H");
}  // den kommer säga H, eftersom att uttrycket är falsk (den använder else)

//4
let a = 5;
let b = 2;
let c = a < b; // false
let d = !c; //true
let e = d || a === 5; // true
let f = d && c && e; // false
if ((f && 6 > 3) || (2 === 2 && a > 3)) {
  console.log("A");
} else {
  console.log("B");
}  //kommer visa true, andra villkoret är sant i if

//5
