let contactBook = [
  {id: 1, namn: "Jonas", telefon: "0700000001", email: "jonas.andersson@jonas.se" },
  {id: 2, namn: "Anna", telefon: "0700000002", email: "anna.andersson@anna.se" },
  {id: 3, namn: "Maria", telefon: "0700000003", email: "maria.andersson@maria.se" }
];

function menu() {
  while(true) {
    const choice = prompt(
      `
      1.Lägg till
      2.Ta bort
      3.Ändra kontakt
      4.Sök
      5.Visa Alla
      0.Avsluta

      Skriv ett val (0-5)
      `
    );

      if (choice === "1") {
        addNewContact();
        
      } else if (choice === "2") {
          deleteContact();

      } else if (choice === "3") {
          editContact()

      } else if (choice === "4") {
          searchContact();

      } else if (choice === "5") {
          showContactBook();

      } else if (choice === "0"){
          alert(`Appen avslutas!`)
          break;

      } else {
        alert("Ogiltigt val")
      }
  };    
};

function addNewContact() {    //funktion för att lägga till ny kontakt
    
  let namn = prompt("Ange namn: ");    //anv ger värden till ny kontakt
  let telefon = prompt("Ange telefonnummer: ");
  let email = prompt("Ange email-adress: ");
  

  if (namn && telefon && email) { // om all info läggs till
      let newContact = {
      namn: namn,
      telefon: telefon,
      email: email 
    };

    contactBook.push(newContact)  //lägg till ny kontakt i listan
    
    prompt("Ny kontakt tillagd!");

  } else {   //om alla värden ej läggs till
      prompt("Alla fält måste fyllas i.");
  }
}

function deleteContact() {  //skapa funktion för att radera kontakt
    let chooseById = prompt("Vilken kontakt vill du ta bort? Välj ID-nummer."); //skapa variabel för att radera med ID

    if (!chooseById) {  //om anv ej anger ID
        alert("ID måste anges.")
        return;  
    }
    
    let id = Number(chooseById);  //ID konverteras till nummer

    let index = contactBook.findIndex(contact => contact.id === id);  //hitta ID i kontaktlistan
    
    if (index !== -1) {   //om giltigt ID angetts
        contactBook.splice(index, 1);  //radera 1 element ur listan
        alert("Kontakt raderad!");
    } else {
        alert("Felaktigt ID.");  //om felaktigt ID
    }
}

function editContact() {
  let searchName = prompt("Ange namn på den kontakt du vill ändra: ");

  if(!searchName)  {
    alert(`Du måste skriva något.`);
    return;
  }

  let found = false; 

  for (let i = 0; i < contactBook.length; i++) {
    if(contactBook[i].namn.toLowerCase() === searchName.toLowerCase()) {  //contactBook[i] = index i listan. .namn = namnet i index

    let newName = prompt("Nytt namn: ", contactBook[i].namn)
    let newNumber = prompt("Nytt telefonnummer: ", contactBook[i].telefon);
    let newEmail = prompt("Ny email: ", contactBook[i].email);

    if (newName && newNumber && newEmail) {   //om nytt namn, nummer, mejl
        contactBook[i].namn = newName;    //sparar nya namnet i listan contactBook
        contactBook[i].telefon = newNumber;
        contactBook[i].email = newEmail;

        alert("Kontakt uppdaterad");
    }
    
  };
    found = true;
    break;
  };

  if(!found) {     //blir true eftersom är utanför om-hittar-personen-loopen ovanför. Dom två har ej ngt "att göra med varandra".
    alert("Ingen kontakt hittades.");
  }
}

function searchContact() {

  let searchName = prompt(`Ange namn att söka efter:`); //Sök efter namn
  
  if(!searchName) {
    alert(`Du måste skriva något.`);
    return;
  }
  
  let found = false; 

  for (let i = 0; i < contactBook.length; i++) {
    if(contactBook[i].namn.toLowerCase() === searchName.toLowerCase()) ( //Arrayen === Variabeln ... texten du skriver är samma som array
      alert(`${contactBook[i].namn} | ${contactBook[i].telefon} | ${contactBook[i].email}`)
    )
    
    found = true;  //om villkoret stämmer = found blir true
  }

  if (!found) {
    alert(`Ingen kontakt hittades`);
  };

};

function showContactBook() {
  for (let i = 0; i < contactBook.length; i++)
    alert(`${i}: ${contactBook[i].namn} | ${contactBook[i].telefon} | ${contactBook[i].email}`);
  
};

menu();
