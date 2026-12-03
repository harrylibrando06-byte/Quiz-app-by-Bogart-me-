const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMsg = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false }
    ]
  },
  {
    question: "What is the capital city of Australia?",
    answers: [
      { text: "Sydney", correct: false },
      { text: "Melbourne", correct: false },
      { text: "Canberra", correct: true },
      { text: "Perth", correct: false }
    ]
  },
  {
    question: "In which year did the Titanic sink?",
    answers: [
      { text: "1905", correct: false },
      { text: "1912", correct: true },
      { text: "1918", correct: false },
      { text: "1923", correct: false }
    ]
  },
  {
    question: "What does 'HTML' stand for?",
    answers: [
      { text: "HyperText Markup Language", correct: true },
      { text: "HighTech Modern Language", correct: false },
      { text: "Hyperlink and Text Management Language", correct: false },
      { text: "Home Tool Markup Language", correct: false }
    ]
  },
  {
    question: "Which chemical element has the atomic number 79?",
    answers: [
      { text: "Silver", correct: false },
      { text: "Platinum", correct: false },
      { text: "Gold", correct: true },
      { text: "Mercury", correct: false }
    ]
  }
];

// Quiz State Vars
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

currentQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event listeners
const startQuiz = () => {
    currentQuestionIndex = 0;
    score = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
};

const showQuestion = () => {
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressBar + "%";

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach(answer => {
    const button = answer.createElement("button");
    button.textContent = answer.text;
  })
}

const restartQuiz = () => {
    
}

startButton.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);