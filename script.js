let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScoreAccess = document.querySelector("#user-score");
const compScoreAccess = document.querySelector("#computer-score");

const computerChoice = () =>{    //Math.random() function generate random number
   const options = ["rock", "paper", "scissors"];    
   const RandIdx = Math.floor(Math.random() * 3);  //if we multiply math.random()*3, it generates random no. between 0 to 2(3-1)
   return options[RandIdx];

};

const DrawGame = () => {
   console.log("Game was draw.");
   msg.innerText = "Game was Draw, Play again!";
   msg.style.backgroundColor = "#000";
};

const showWinner = (userWin, userChoice, compChoice) => {
   if(userWin){
      userScore++;
      userScoreAccess.innerText = userScore;
      console.log("you win!");//
      msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
      msg.style.backgroundColor = "#05b30eff";
   }
   else{
      computerScore++;
      compScoreAccess.innerText = computerScore;
      console.log("you lose");//
      msg.innerText = `You Lose. ${compChoice} beats Your ${userChoice}`;
      msg.style.backgroundColor = "#de0606ff";
   }
};
const PlayGame = (userChoice) => {
   console.log("user choice = ", userChoice);

   //Generate computer choice
const compChoice = computerChoice();
   console.log("comp choice = ", compChoice);

   if(userChoice === compChoice){
      DrawGame();
   }
   else{
      let userWin = true;
      if(userChoice == "rock"){    //glitch
         userWin = compChoice === "paper" ? false : true;
      }
      else if(userChoice === "paper"){
         userWin = compChoice === "scissors" ? false : true; 
      }
      else{
         userWin = compChoice === "rock" ? false : true; 
      }   
      showWinner(userWin,  userChoice, compChoice);
   }

};

choices.forEach((choice) => {
   // console.log(choices);
   choice.addEventListener("click", () =>{
      const userChoice = choice.getAttribute("id")
      // console.log("choice was clicked", userChoice);
      PlayGame(userChoice);
   });
});