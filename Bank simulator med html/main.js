let account = null;

const nameInput = document.getElementById("nameInput");
const createAccountBtn = document.getElementById("createAccountBtn");

const balance = document.getElementById("balanceBtn");
const balanceOutput = document.getElementById("balanceOutput");

const depositInput = document.getElementById("depositInput");
const depositBtn = document.getElementById("depositBtn");

const withdrawInput = document.getElementById("withdrawInput");
const withdrawBtn = document.getElementById("withdrawBtn");

const transactionsBtn = document.getElementById("transactionsBtn");
const transactionsList = document.getElementById("transactionsList");

class Account {
  constructor(name){
    this.name = name;
    this.balance = 0;
    this.transactions = [];
  }


deposit(amount) {
  this.balance += amount;
  this.transactions.push(`Insättning + ${amount}`);
}

withdraw(amount){
  if(amount>this.balance){
    alert("Det finns ej tillräckligt med pengar på kontot");
    return;
  }
  
  this.balance -= amount;
  this.transactions.push(`Uttag - ${amount}`);
}

getBalance() {
  return this.balance;
}
}

createAccountBtn.addEventListener("click", function(){
  const name = nameInput.value;

  if(name === "") {
    alert("Skriv in ett namn!")
    return;
  }

  account = new Account(name);
  alert(`Kontot skapat för ${name}`);
});

depositBtn.addEventListener("click", function(){
  if(!account) {
    alert("Du måste skapa ett konto för att fortsätta")
    return;
  
  }
    const amount = Number(depositInput.value);
  account.deposit(amount);

    alert(`Du har nu satt in ${amount} kr`)
  
})

withdrawBtn.addEventListener("click", function(){
  if(!account) {
    alert("Du måste skapa ett konto för att fortsätta")
    return;
  }

  const amount = Number(withdrawInput.value);
  account.withdraw(amount);

  alert(`Du har nu tagit ut ${amount} kr`)
})

balance.addEventListener("click", function(){
  if(!account) {
    alert("Du måste skapa ett konto för att fortsätta")
    return;
  }

  balanceOutput.textContent = `Nuvarande saldo är: ${account.getBalance()} kr`;
})

transactionsBtn.addEventListener("click", function(){
  if (!account) {
    alert("Du måste skapa ett konto för att fortsätta")
    return;

  transactionsList.innerHTML = "";

  } else if (account.transactions.length === 0){
    transactionsList.innerHTML = "<li>Inga transaktioner gjorda ännu</li>";
  } else {
  account.transactions.forEach(function(transaction){
    const li = document.createElement("li");
    li.textContent = transaction;
    transactionsList.appendChild(li);
  });
 }
});
