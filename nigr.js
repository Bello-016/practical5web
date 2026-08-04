const states = [

    {state:"Lagos", capital:"Ikeja"},
    {state:"Kano", capital:"Kano"},
    {state:"Kaduna", capital:"Kaduna"},
    {state:"Niger", capital:"Minna"},
    {state:"Kogi", capital:"Lokoja"},
    {state:"Oyo", capital:"Ibadan"},
    {state:"Plateau", capital:"Jos"},
    {state:"Benue", capital:"Makurdi"},
    {state:"Borno", capital:"Maiduguri"},
    {state:"Kwara", capital:"Ilorin"}

];

let currentQuestion;
let score = 0;

function newQuestion(){

    let random = Math.floor(Math.random() * states.length);

    currentQuestion = states[random];

    document.getElementById("stateName").innerHTML =
    "What is the capital of " + currentQuestion.state + "?";

    document.getElementById("answer").value = "";

}

function checkAnswer(){

    let userAnswer =
    document.getElementById("answer").value.trim().toLowerCase();

    if(userAnswer === currentQuestion.capital.toLowerCase()){

        score++;

        document.getElementById("result").innerHTML =
        "✅ Correct!";

    }else{

        document.getElementById("result").innerHTML =
        "❌ Wrong! The capital is " + currentQuestion.capital;

    }

    document.getElementById("score").innerHTML =
    "Score: " + score;

    newQuestion();

}

newQuestion();