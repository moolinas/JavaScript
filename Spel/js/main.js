// Math Game

const correctAnswer1 = 42;

const answerInput = document.querySelector("#answer1");
const resultText1 = document.querySelector("#result1");
const checkBtn = document.querySelector("#checkBtn1");

checkBtn.addEventListener("click", function() {
    const userAnswer1 = Number(answerInput.value);

    if (userAnswer1 === correctAnswer1) {
        resultText1.textContent = "Rätt svar!";
    }
    else {
        resultText1.textContent = "Fel.. Prova igen";
    }
});

const correctAnswer2 = 70;

const answerInput2 = document.querySelector("#answer2");
const resultText2 = document.querySelector("#result2");
const checkBtn2 = document.querySelector("#checkBtn2");

checkBtn2.addEventListener("click", function (){
    const userAnswer2 = Number(answerInput2.value);

    if (userAnswer2 === correctAnswer2) {
        resultText2.textContent = "Rätt svar!";
    }
    else {
        resultText2.textContent = "Fel.. Prova igen";
    }
});

const correctAnswer3 = 300;

const answerInput3 = document.querySelector("#answer3");
const resultText3 = document.querySelector("#result3");
const checkBtn3 = document.querySelector("#checkBtn3");

checkBtn3.addEventListener("click", function (){
    const userAnswer3 = Number(answerInput3.value);

    if(userAnswer3 === correctAnswer3) {
        resultText3.textContent = "Rätt svar!";
    }
    else {
        resultText3.textContent = "Fel.. Prova igen";
    }
});

// RPS Game

const choices = ["sten", "sax", "påse"];
const resultText = document.querySelector("#rps-result");
const buttons =  document.querySelectorAll(".choice");

buttons.forEach(button => {
    button.addEventListener("click", function (){
        const userChoice = this.dataset.choice; //hämtar data-choice
        const computerChoice = choices[Math.floor(Math.random() * choices.length)];

        let result;

        if (userChoice === computerChoice) {
            result = "Oavgjort!";
        }
        else if (
            (userChoice === "sten" && computerChoice === "sax") ||
            (userChoice === "sax" && computerChoice === "påse") ||
            (userChoice === "påse" && computerChoice === "sten")
        ) {
            result = "Du vann!";
        }
        else {
            result = "Datorn vann!";
        }

        resultText.textContent = `Du valde ${userChoice}, datorn valde ${computerChoice}. ${result}`;
    });
});
