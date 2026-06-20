let userScore = 0
let computerScore = 0

const choices = document.querySelectorAll('.choice');

const msgDiv = document.getElementById('msg');

const userScorePara = document.getElementById('user-score');
const computerScorePara = document.getElementById('computer-score');

const drawGame = (userChoice, computerChoice) => {
    
}

const genCompChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
}

const showWinner = (winner,userChoice,computerChoice) => {
    if(winner === 'user'){
        userScore++;
        userScorePara.innerText = `User Score: ${userScore}`;
        msgDiv.innerText=`You Win! ${userChoice} beats ${computerChoice}`;
        msgDiv.style.backgroundColor = "green";
}
    else if(winner === 'computer'){
        computerScore++;
        computerScorePara.innerText = `Computer Score: ${computerScore}`;
        msgDiv.innerText=`You Lose! ${computerChoice} beats ${userChoice}`;
        msgDiv.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
console.log("User choice is", userChoice);
const computerChoice = genCompChoice();
console.log("Computer choice is", computerChoice);
if(userChoice === computerChoice){
    drawGame(userChoice, computerChoice);
    msgDiv.innerHTML = "<h3>It's a Draw!</h3>";
    msgDiv.style.backgroundColor = "#95818D";
}
else{
    let userwin = true;
    if(userChoice === 'rock' && computerChoice === 'paper'){
        userwin = false;
    }
    else if(userChoice === 'paper' && computerChoice === 'scissors'){
        userwin = false;
    }
    else if(userChoice === 'scissors' && computerChoice === 'rock'){
        userwin = false;
    }
    // if(userwin){
    //     console.log("You win!");
    // }
    // else{
    //     console.log("You lose!");
    // }
    showWinner(userwin ? 'user' : 'computer', userChoice, computerChoice);
}
}

choices.forEach((choice) =>{
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute('id');
// console.log("You clicked on", userChoice);
playGame(userChoice);
    })
})

