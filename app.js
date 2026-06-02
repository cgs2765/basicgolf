const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const practiceBoxes = [...document.querySelectorAll("[data-day]")];
const progressText = document.querySelector("#progress-text");
const progressBar = document.querySelector("#progress-bar");
const storageKey = "basicgolf-practice-days";

function loadPractice() {
  const completed = JSON.parse(localStorage.getItem(storageKey) || "[]");
  practiceBoxes.forEach((box) => {
    box.checked = completed.includes(box.dataset.day);
  });
  updateProgress();
}

function updateProgress() {
  const completed = practiceBoxes.filter((box) => box.checked).map((box) => box.dataset.day);
  progressText.textContent = `${completed.length} / 7 완료`;
  progressBar.style.width = `${(completed.length / 7) * 100}%`;
  localStorage.setItem(storageKey, JSON.stringify(completed));
}

practiceBoxes.forEach((box) => box.addEventListener("change", updateProgress));
loadPractice();

const quiz = [
  {
    question: "골프에서 공을 한 번 친 것을 무엇이라고 할까요?",
    options: ["1타", "1홀", "1파"],
    answer: 0,
    note: "맞아요! 공을 한 번 친 것을 1타라고 해요.",
  },
  {
    question: "채를 휘두르기 전에 가장 먼저 해야 할 일은 무엇일까요?",
    options: ["최대한 세게 잡기", "주변에 사람이 없는지 확인하기", "공을 좋은 자리로 옮기기"],
    answer: 1,
    note: "안전이 가장 먼저예요. 앞, 뒤, 옆을 모두 살펴요.",
  },
  {
    question: "공을 찾기 시작한 뒤 몇 분 안에 찾아야 할까요?",
    options: ["1분", "3분", "10분"],
    answer: 1,
    note: "정답! 공식 규칙에서 공을 찾을 수 있는 시간은 3분이에요.",
  },
  {
    question: "그린 위에서 공을 들어 닦고 싶어요. 먼저 무엇을 해야 할까요?",
    options: ["공 뒤에 마커나 동전을 놓기", "홀 가까이 공을 옮기기", "큰 소리로 외치기"],
    answer: 0,
    note: "정답! 원래 자리를 표시한 뒤 공을 들고 닦을 수 있어요.",
  },
  {
    question: "스윙을 마친 뒤 좋은 연습 습관은 무엇일까요?",
    options: ["바로 다음 공 치기", "3초 동안 균형 잡기", "무조건 멀리 보내기"],
    answer: 1,
    note: "잘했어요! 끝 자세에서 균형을 잡으면 부드러운 스윙을 익히는 데 도움이 돼요.",
  },
];

let current = 0;
let score = 0;
const questionEl = document.querySelector("#quiz-question");
const optionsEl = document.querySelector("#quiz-options");
const feedbackEl = document.querySelector("#quiz-feedback");
const countEl = document.querySelector("#quiz-count");
const nextButton = document.querySelector("#quiz-next");
const resetButton = document.querySelector("#quiz-reset");

function renderQuiz() {
  const item = quiz[current];
  countEl.textContent = `문제 ${current + 1} / ${quiz.length}`;
  questionEl.textContent = item.question;
  feedbackEl.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = current === quiz.length - 1 ? "결과 보기" : "다음 문제";
  optionsEl.innerHTML = "";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(button, index));
    optionsEl.appendChild(button);
  });
}

function selectAnswer(button, selected) {
  const buttons = [...optionsEl.querySelectorAll("button")];
  if (buttons.some((item) => item.disabled)) return;
  buttons.forEach((item) => (item.disabled = true));
  const item = quiz[current];
  buttons[item.answer].classList.add("correct");
  if (selected === item.answer) {
    score += 1;
    feedbackEl.textContent = item.note;
  } else {
    button.classList.add("wrong");
    feedbackEl.textContent = `조금 아쉬워요. ${item.note}`;
  }
  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  if (current < quiz.length - 1) {
    current += 1;
    renderQuiz();
    return;
  }
  countEl.textContent = "퀴즈 완료";
  questionEl.textContent = `${quiz.length}문제 중 ${score}문제를 맞혔어요!`;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = score === quiz.length ? "멋져요! 이제 안전하게 첫 티샷을 준비해 보세요." : "틀린 문제는 규칙 카드에서 다시 확인해 보세요.";
  nextButton.disabled = true;
  nextButton.textContent = "완료";
});

resetButton.addEventListener("click", () => {
  current = 0;
  score = 0;
  renderQuiz();
});

renderQuiz();
