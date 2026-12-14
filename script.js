const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Management Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            "Python",
            "CSS",
            "Java",
            "C++"
        ],
        correct: 1
    },
    {
        question: "Which language makes web pages interactive?",
        answers: [
            "HTML",
            "SQL",
            "JavaScript",
            "CSS"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const questionNumber = document.getElementById("question-number");
const answerButtons = document.getElementById("answer-buttons");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const result = document.getElementById("result");

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;
    questionElement.textContent = q.question;

    answerButtons.innerHTML = "";
    feedback.textContent = "";
    feedback.style.color = "";
    nextButton.hidden = true;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = answer;
        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });
        answerButtons.appendChild(button);
    });
}

function selectAnswer(index, selectedButton) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;
    const buttons = answerButtons.querySelectorAll("button");

    if (index === correctAnswer) {
        score++;
        feedback.textContent = "Correct! Well done 🎉";
        feedback.style.color = "green";
        selectedButton.classList.add("correct");
    } else {
        feedback.textContent = "Incorrect! Try the next question.";
        feedback.style.color = "red";
        selectedButton.classList.add("incorrect");
        buttons[correctAnswer].classList.add("correct");
    }

    buttons.forEach((button) => {
        button.disabled = true;
    });

    nextButton.hidden = false;
    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "View Result"
            : "Next Question";
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.hidden = true;
    questionNumber.hidden = true;
    answerButtons.hidden = true;
    feedback.hidden = true;
    nextButton.hidden = true;
    result.hidden = false;

    document.getElementById("final-score").textContent =
        `${score} / ${questions.length}`;

    document.getElementById("result-message").textContent =
        score === 3
            ? "Excellent! All answers are correct! 🏆"
            : score >= 2
            ? "Great job! Keep learning! 🌟"
            : "Good effort! Practice makes perfect! 💪";
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    questionElement.hidden = false;
    questionNumber.hidden = false;
    answerButtons.hidden = false;
    feedback.hidden = false;
    result.hidden = true;

    showQuestion();
}

showQuestion();
