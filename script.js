const questions=[
    {
        question:"Which is largest animal in world?",
        answer: [
            {text:"Shark",correct:false},
            {text:"Blue whale",correct:true},
            {text:"Elephant",correct:false},
            {text:"Giraffe",correct:false}
        ]
    },
    {
         question:"Which is largest bird in world?",
        answer: [
            {text:"Ostrich",correct:true},
            {text:"peacock",correct:false},
            {text:"dove",correct:false},
            {text:"crow",correct:false}
        ]

    },
     {
         question:"Which is smallest continent in world?",
        answer: [
            {text:"Europe",correct:false},
            {text:"Africa",correct:false},
            {text:"Australia",correct:true},
            {text:"Asia",correct:false}
        ]

    },
     {
         question:"Which is hottest desert in world?",
        answer: [
            {text:"Sahara",correct:false},
            {text:"Death valley",correct:false},
            {text:"Antarctic",correct:false},
            {text:"Lut desert",correct:true}
        ]

    },
     {
         question:"Which is largest ocean in world?",
        answer: [
            {text:"Pacific",correct:true},
            {text:"Arctic",correct:false},
            {text:"Indian",correct:false},
            {text:"Atlantic",correct:false}
        ]

    },
     {
         question:"Which is smallest country in world?",
        answer: [
            {text:"monaco",correct:false},
            {text:"Nauru",correct:false},
            {text:"Vatican City",correct:true},
            {text:"Giraffe",correct:false}
        ]

    },
                                   
];
 
const questionElement= document.getElementById("questions");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex=0;
    score = 0;
    nextButton.innerHTML = "Next"; 
    showQuestion();
}

function showQuestion(){ 
    resetState();
    let currentQuestion= questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.
    question;

    currentQuestion.answer.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });
}

function resetState(){
    nextButton.style.display="none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}
function selectAnswer(e){
    const selectedBtn = e.target;
    const iscorrect = selectedBtn.dataset.correct === "true";
    if(iscorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
         button.disabled = true;
    });
    nextButton.style.display = "block";
}
 function showScore(){
    resetState();
    questionElement.innerHTML =` You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
 }
 function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
 }

 nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
 });
 startQuiz();