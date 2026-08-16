let userScore = 0;
let comScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");
const userScorePara = document.querySelector("#user-score");
const comScorePara = document.querySelector("#computer-score")

const gencomChoice = () =>{
    const options = ["rock" , "paper" , "scissors"];
    const randIdx = Math.floor( Math.random()*3);
    return options[randIdx];
}


const drawGame = () =>{
     msg.innerHTML = `Game is draw play again!`;
     msg.style.backgroundColor = "#0B1849";
}

const showWinner = (userWin,userChoice,comchoice) =>{
    if (userWin) {
        userScore++;
        userScorePara.innerHTML = userScore;
        msg.innerHTML = `You win! Your ${userChoice} beats ${comchoice}`;
        msg.style.backgroundColor = "#032e16";
    }else {
        comScore++;
        comScorePara.innerHTML = comScore;
        msg.innerHTML = `You lose! Your ${comchoice} beats ${userChoice}`;
        msg.style.backgroundColor = "#D90000";
    }
}

const playGame = (userChoice) =>{
//computer choice
const comchoice =  gencomChoice();

if(userChoice === comchoice){
drawGame();
}
else{
    let userWin = true;
    if (userChoice === "rock") {
        //scissors,paper
      userWin =  comchoice === "paper"? false:true;
    }
    else if (userChoice === "paper") {
        //sissors,rock
        userWin = comchoice === "scissors"? false:true;
    }else{
        //rock, paper
        userWin = comchoice === "rock"? false:true;
    }
    showWinner(userWin,userChoice,comchoice);
}
}

choices.forEach((choice) => {
    choice.addEventListener("click", () =>{
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})