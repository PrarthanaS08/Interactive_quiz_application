// Selecting HTML Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const questionNumber = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const finalScore = document.getElementById("final-score");
const feedback = document.getElementById("feedback");
const progress = document.getElementById("progress");


// Question Data
const questions = [
    {
        question: "Which language is used to structure a web page?",
        options: ["Python", "HTML", "Java", "SQL"],
        correctAnswer: 1
    },
    {
        question: "Which language is used to style a web page?",
        options: ["CSS", "Python", "C++", "SQL"],
        correctAnswer: 0
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["print", "echo", "let", "display"],
        correctAnswer: 2
    },
    {
        question: "Which method is used to add an element to the end of an array?",
        options: ["pop()", "push()", "shift()", "slice()"],
        correctAnswer: 1
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Data Object Model",
            "Document Object Model",
            "Digital Output Method",
            "Document Order Method"
        ],
        correctAnswer: 1
    }
];


// Quiz Variables
let currentQuestionIndex = 0;
let score = 0;
let answered = false;


// Start Quiz
startBtn.addEventListener("click", startQuiz);

function startQuiz() {

    currentQuestionIndex = 0;
    score = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}


// Display Question
function showQuestion() {

    answered = false;

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    questionElement.textContent = currentQuestion.question;

    progress.style.width =
        `${((currentQuestionIndex + 1) / questions.length) * 100}%`;


    // Creating Answer Buttons Dynamically
    currentQuestion.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answerButtons.appendChild(button);

    });

}


// Reset Previous Question State
function resetState() {

    nextBtn.classList.add("hidden");

    answerButtons.innerHTML = "";

}


// Validate Answer
function selectAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const currentQuestion = questions[currentQuestionIndex];

    const buttons = answerButtons.querySelectorAll("button");

    const correctIndex = currentQuestion.correctAnswer;


    // Check Correct Answer
    if (selectedIndex === correctIndex) {

        score++;

        scoreElement.textContent = `Score: ${score}`;

    }


    // Highlight Correct and Incorrect Answers
    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctIndex) {

            button.classList.add("correct");

        } else if (index === selectedIndex) {

            button.classList.add("incorrect");

        }

    });


    // Reveal Next Button
    nextBtn.classList.remove("hidden");

}


// Next Question
nextBtn.addEventListener("click", () => {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// Display Final Result
function showResult() {

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.textContent =
        `Your Score: ${score} / ${questions.length}`;


    // Performance-Based Feedback
    if (score === 5) {

        feedback.textContent =
            "Excellent! You got all the answers correct!";

    } else if (score >= 3) {

        feedback.textContent =
            "Great job! You have a good understanding.";

    } else {

        feedback.textContent =
            "Keep practicing! You can do better next time.";

    }

}


// Restart Quiz
restartBtn.addEventListener("click", startQuiz);