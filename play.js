const question=document.getElementById("question");
const choices=Array.from(document.getElementsByClassName("option-text"));
const questioncountercard=document.getElementById("counter");
const scorecard=document.getElementById("score")

let currentQuestion={};
let acceptingAnswers=true;
let score=0;
let questionCounter=0;
let availableQuestions=[];

let questions=[
    {
        question:"which day is independence day?",
        choice1:"January 26",
        choice2:"August 15",
        choice3:"january 15",
        choice4:"August 26",
        answer:2    
    },

    {
        question:"which day is republic day?",
        choice1:"January 26",
        choice2:"August 15",
        choice3:"january 15",
        choice4:"August 26",
        answer:1    
    },

    {
         question:"what is the capital of australia?",
        choice1:"Sydney",
        choice2:"Melbourne",
        choice3:"Canberra",
        choice4:"Brisbane",
        answer:3    
    },

    {
         question:"Who invented telephone?",
        choice1:"Alexander Graham Bell",
        choice2:"Thomas Edison",
        choice3:"Nikola Tesla",
        choice4:"Guglielmo Marcon",
        answer:1    
    },

    {
         question:"Which planet is known as the Red Planet?",
        choice1:"Venus",
        choice2:"Mars",
        choice3:"Jupiter",
        choice4:"Mercury",
        answer:2
    },

    {
         question:"The Great Wall of Chine was primarily built to protest against which group?",
        choice1:"Romans",
        choice2:"Mongols",
        choice3:"Persians",
        choice4:"Huns",
        answer:2
    },

    {
         question:"Who wrote Romeo and Juliet?",
        choice1:"Charles Dickens",
        choice2:"William Shakespeare",
        choice3:"Jane Austen",
        choice4:"Mark Twain",
        answer:2
    },

    {
         question:"Which gas do plants absorb during Photosynthesis?",
        choice1:"Oxygen",
        choice2:"Nitrogen",
        choice3:"Carbon Dioxide",
        choice4:"Hydrogen",
        answer:3
    },

    {
         question:"Who was the first person to step on the moon?",
        choice1:"Yuri Gagarin",
        choice2:"Buzz Aldrin",
        choice3:"Neil Armstrong",
        choice4:"Micheal Collins",
        answer:3 
    },

    {
         question:"Which is the fastest land animal?",
        choice1:"Lion",
        choice2:"Leopard",
        choice3:"Cheetah",
        choice4:"Horse",
        answer:3
    }

];

const correct_mark=10;
const max_questions=10;

function startGame(){
    questionCounter=0;
    score=0;
    availableQuestions=[...questions];
    console.log(availableQuestions);
    getNewQuestions();
};

function getNewQuestions()
{
    if(availableQuestions.length==0 || questionCounter>=max_questions)
    {
        localStorage.setItem("mostRecentScore",score);
        return window.location.assign('/end.html');
    }
    questionCounter++;
    questioncountercard.innerText=`${questionCounter}/${max_questions}`;

    const questionIndex=Math.floor(Math.random()*availableQuestions.length);
    currentQuestion=availableQuestions[questionIndex];
    question.innerText=currentQuestion.question;

    choices.forEach(choice => {
        const number=choice.dataset["number"];
        choice.innerText=currentQuestion["choice" + number];
    });

    availableQuestions.splice(questionIndex,1);

    acceptingAnswers=true;
};

choices.forEach(choice => {
    choice.addEventListener("click", e => {
        if(!acceptingAnswers)
            return;
        acceptingAnswers=false;
        const selectedChoice=e.target;
        const selectedAnswer=selectedChoice.dataset["number"];
        const choiceContainer = selectedChoice.parentElement;


        const classToApply =
          selectedAnswer == currentQuestion.answer?"correct":"incorrect";
          
        if(classToApply==='correct')
        {
            incrementScore(correct_mark);
        }

        choiceContainer.classList.add(classToApply);
        
        setTimeout(() => {
            selectedChoice.parentElement.classList.remove(classToApply);
           getNewQuestions();
        },1000);
       console.log(selectedAnswer == currentQuestion.answer);
        
    })
})

incrementScore=num =>{
    score+=num;
    scorecard.innerText=score;
}

startGame();