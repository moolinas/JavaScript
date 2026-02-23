let account = {  //skapa ett konto i form av objekt med värden
  
  owner: "Anna",
  balance: 5500,
  transactions: []
  
};

function showBalance () {  //skapa funktion för att visa saldot
  alert("Ditt saldo är: " + account.balance + "kr");  //account (kontot som skapades ovan) + balance (värden inuti objektet/kontot)
}

function deposit (amount) {  //skapa funktion för att sätta in pengar

  if(amount <= 0 || isNaN(amount)){  //om belopp är mindre eller lika med 0, eller, isNaN (not a number)
    alert("Insättning missslyckades. Ange ett giltigt belopp.");  
  }
  account.balance += amount; //+= betyder ta gamla värdet och plussa på det nya. Konto(objekt) + balance(värde i objekt) och lägg till belopp
  account.transactions.push(); //lägg till i listan i transactions (som ligger inuti kontot)

  alert("Insättning lyckades. Du satte in " + amount + " kr");

}

function withdraw (amount) { //skapa funktion för att ta ut pengar
  if(amount>account.balance) {  //om belopp är större än saldot
    alert("Inte tillräckligt med pengar på kontot");
    return;  //gå tillbaka till menyn
  }

  account.balance -= amount; // -= ta gamla värdet och subtrahera det nya värder ifrån det gamla
  account.transactions.push("Uttag: " + amount);  //lägg till nya värdet i listan med transaktioner

  if(withdraw > 0){  //om uttag är större än 0
    alert("Uttag lyckades");
  }
}
function showTransactions () {  //funktion för att visa transaktioner
  if (account.transactions.length === 0) {  //om längden i listan för transaktioner är lika med 0 (att listan är tom)
    alert("Du har inga transaktioner ännu");
    return;
  } 

  alert("Transaktioner: \n" + account.transactions.join("\n")); //visar alla transaktioner. .join() tar alla värden(transaktioner) och visar dom
}

function menu () {  //skapar funktion för meny
  let choice; //skapar variabel för att göra val

  do { //do-while loop, gör detta i "do" om villkoret för "while" stämmer
    choice = prompt(  //visar alternativen för användaren
  `
  Välj ett alternativ: \n
  1. Visa saldo
  2. Sätt in pengar
  3. Ta ut pengar
  4. Visa transaktioner
  5. Avsluta
  `
  );

  switch (choice){  //switch-villkor för menyn. Kolla värdet för variabeln och jämför med varje case
    case "1":  //går direkt till den tidigare skapade funktionen 
      showBalance();
      break;
    case "2":
      let depositAmount = Number(prompt("Hur mycket vill du sätta in?")); //skapar variabel för att anv ska kunna ange belopp
      deposit(depositAmount); //återkallar funktionen, koden körs
      break;
    case "3":
      let withdrawAmount = Number(prompt("Hur mycket vill du ta ut?")) //skapar variabel för att anv ska kunna ange belopp
      withdraw(withdrawAmount);  //återkallar funktionen, koden körs
      break;
    case "4":
      showTransactions();
      break;
    case "5":
      alert("Tack för att du använde banken"); //avslutar appen
      break;

    default:
      alert("Ogiltigt val");  //om ogiltigt val
  }
 } while (choice!=="5");  //kör denna loop så länge inte valet är 5 (avsluta)
}

menu(); //återkallar funktionen, menyn

