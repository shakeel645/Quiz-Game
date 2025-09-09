const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const PASS_SCORE = 10; // minimum score to pass

const quizQuestions = [
  {
    question: "Which of the following is not a valid Python data type?",
    answers: [
      { text: "list", correct: false },
      { text: "dict", correct: false },
      { text: "array", correct: true },
      { text: "tuple", correct: false }
    ]
  },
  {
    question: "Which operator is used for floor division in Python?",
    answers: [
      { text: "/", correct: false },
      { text: "//", correct: true },
      { text: "%", correct: false },
      { text: "**", correct: false }
    ]
  },
  {
    question: "Which keyword is used to define a function in Python?",
    answers: [
      { text: "func", correct: false },
      { text: "define", correct: false },
      { text: "function", correct: false },
      { text: "def", correct: true }
    ]
  },
  {
    question: "Which function is used to read a single line from a file?",
    answers: [
      { text: "file.readlines()", correct: false },
      { text: "file.read()", correct: false },
      { text: "file.readline()", correct: true },
      { text: "file.input()", correct: false }
    ]
  },
  {
    question: "Which built-in function is used to get the length of a list?",
    answers: [
      { text: "count()", correct: false },
      { text: "size()", correct: false },
      { text: "len()", correct: true },
      { text: "length()", correct: false }
    ]
  },
  {
    question: "What is the output of: type((1,)) ?",
    answers: [
      { text: "list", correct: false },
      { text: "tuple", correct: true },
      { text: "int", correct: false },
      { text: "dict", correct: false }
    ]
  },
  {
    question: "Which keyword is used for loops in Python?",
    answers: [
      { text: "repeat", correct: false },
      { text: "loop", correct: false },
      { text: "for", correct: true },
      { text: "iterate", correct: false }
    ]
  },
  {
    question: "Which library is used for data analysis in Python?",
    answers: [
      { text: "numpy", correct: false },
      { text: "pandas", correct: true },
      { text: "matplotlib", correct: false },
      { text: "scipy", correct: false }
    ]
  },
  {
    question: "Which operator is used to check equality in Python?",
    answers: [
      { text: "=", correct: false },
      { text: "==", correct: true },
      { text: "!=", correct: false },
      { text: ":=", correct: false }
    ]
  },
  {
    question: "Which of these is an immutable data type?",
    answers: [
      { text: "list", correct: false },
      { text: "tuple", correct: true },
      { text: "dict", correct: false },
      { text: "set", correct: false }
    ]
  }
];

// ---------------------- Quiz Logic ----------------------
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";
  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  if (answersDisabled) return;
  answersDisabled = true;
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;
  const percentage = (score / quizQuestions.length) * 100;

  if (score >= PASS_SCORE) {
    resultMessage.textContent = `✅ Passed! (${percentage.toFixed(0)}%)`;
    resultMessage.style.color = "#2ecc71";
  } else {
    resultMessage.textContent = `❌ Failed! (${percentage.toFixed(0)}%)`;
    resultMessage.style.color = "#e74c3c";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}
