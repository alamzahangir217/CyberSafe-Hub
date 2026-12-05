
const questions = [
    {
        question: "What is phishing?",
        answers: [
            "A type of computer",
            "A fake message designed to steal information",
            "A secure password",
            "An antivirus program"
        ],
        correct: 1
    },
    {
        question: "Which password is the strongest?",
        answers: [
            "123456",
            "password",
            "John123",
            "T9#mP2!vL8@q"
        ],
        correct: 3
    },
    {
        question: "What does MFA stand for?",
        answers: [
            "Multi-Factor Authentication",
            "Main File Access",
            "Multiple File Application",
            "Maximum Firewall Access"
        ],
        correct: 0
    },
    {
        question: "What is malware?",
        answers: [
            "A web browser",
            "A type of keyboard",
            "Malicious software",
            "A safe website"
        ],
        correct: 2
    },
    {
        question: "What should you do with a suspicious link?",
        answers: [
            "Click it immediately",
            "Share it with friends",
            "Enter your password",
            "Avoid clicking and verify it"
        ],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const feedback = document.getElementById("feedback");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

function showQuestion() {
    resetQuestion();

    const question = questions[currentQuestion];

    questionElement.textContent =
        `${currentQuestion + 1}. ${question.question}`;

    progressText.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answerButtons.appendChild(button);
    });
}

function resetQuestion() {
    answerButtons.innerHTML = "";
    feedback.textContent = "";
    nextButton.style.display = "none";
}

function selectAnswer(selectedIndex) {
    const correctAnswer = questions[currentQuestion].correct;
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === correctAnswer) {
        score++;
        feedback.textContent = "Correct! Well done.";
        feedback.style.color = "#38d9ff";
    } else {
        feedback.textContent =
            "Incorrect! Correct answer: " +
            questions[currentQuestion].answers[correctAnswer];

        feedback.style.color = "#ff7070";
    }

    nextButton.style.display = "inline-block";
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
    questionElement.textContent = "Quiz Completed!";

    answerButtons.innerHTML = "";
    feedback.textContent =
        `You scored ${score} out of ${questions.length}.`;

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    progressText.textContent = "Quiz completed!";
    progressBar.style.width = "100%";

    scoreElement.textContent =
        `Your final score: ${percentage}%`;

    if (percentage === 100) {
        feedback.textContent += " Excellent! Perfect score!";
    } else if (percentage >= 80) {
        feedback.textContent += " Great work! You know your cybersecurity.";
    } else if (percentage >= 60) {
        feedback.textContent += " Good effort! Keep practising.";
    } else {
        feedback.textContent += " Keep learning and try again!";
    }

    nextButton.style.display = "none";
    restartButton.style.display = "inline-block";
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    scoreElement.textContent = "";
    restartButton.style.display = "none";

    showQuestion();
}

restartButton.addEventListener("click", restartQuiz);

restartButton.style.display = "none";

showQuestion();
