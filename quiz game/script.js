const startbutton = document.getElementById('start-btn');

const questioncontainer = document.querySelector('.question-container');
let shufflequestions, currentQuestionIndex;

const questionelement = document.getElementById('question');
const answerelement = document.getElementById('answer-button');

const nextbutton = document.getElementById('next-btn');
nextbutton.addEventListener('click', () => {
    currentQuestionIndex++;
    setnextquestion();
})
startbutton.addEventListener('click', startGame);
function startGame() {
    console.log("game started");
    startbutton.classList.add('hide');
    // startbutton is now hidden when clicked
    questioncontainer.classList.remove('hide');
    shufflequestions = questions.sort(() => Math.random() - .5);
    currentQuestionIndex = 0;
    setnextquestion();

}

function setnextquestion() {
    resetState();
    showQuestion(shufflequestions[currentQuestionIndex])
}
function showQuestion(Question) {
    questionelement.innerText = Question.question;
    Question.answers.forEach(answer => {
        const button = document.createElement('element');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectanswer);
        answerelement.appendChild(button);
    });
}
function resetState() {
    nextbutton.classList.add('hide');
    while (answerelement.firstChild) {
        answerelement.removeChild(answerelement.firstChild);
    }

}
function selectanswer(b) {
    const selectedbutton = b.target;
    const correct = selectedbutton.dataset.correct;
    setStatusClass(document.body, correct);
    Array.from(answerelement.children).forEach(button => {
        setStatusClass(button, button.dataset.correct);
    })
    if (shufflequestions.length > currentQuestionIndex + 1) {
        nextbutton.classList.remove('hide');
    }else {
    startbutton.innerText = 'Restart';
    startbutton.classList.remove('hide');
}
}   
function setStatusClass(element, correct) {
    clearStatusClass(element);
    if (correct) {
        element.classList.add('correct');
    }
    else {
        element.classList.add('wrong');
    }
}
function clearStatusClass(element) {
    element.classList.remove('correct');
    element.classList.remove('wrong');
}

const questions = [{
    question: 'what is 5+12',
    answers: [
        { text: '4', correct: false },
        { text: '17', correct: true },
        { text: '7', correct: false },
        { text: '55', correct: false }
    ]
},

{
    question: 'largest population of which countery',
    answers: [
        { text: 'america', correct: false },
        { text: 'china', correct: false },
        { text: 'india', correct: true },
        { text: 'russia', correct: false }
    ]
}

]

