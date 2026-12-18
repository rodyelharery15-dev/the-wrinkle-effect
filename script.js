// ==========================================
// THE WRINKLE EFFECT
// Interactive science explorer
// ==========================================

// 1. WATER EXPOSURE SIMULATION

const exposureSlider = document.getElementById('exposure');
const fingerArt = document.getElementById('fingerArt');
const stageNumber = document.getElementById('stageNumber');
const stageTitle = document.getElementById('stageTitle');
const stageDescription = document.getElementById('stageDescription');

const exposureStages = [
  {
    number: 'STAGE 01',
    title: 'Before water exposure',
    description: 'The fingertip surface appears relatively smooth.',
  },
  {
    number: 'STAGE 02',
    title: 'Water exposure begins',
    description:
      'The finger is exposed to water. The visible response may not have appeared yet.',
  },
  {
    number: 'STAGE 03',
    title: 'Nervous system response',
    description:
      'The autonomic nervous system is involved in regulating blood vessel diameter.',
  },
  {
    number: 'STAGE 04',
    title: 'Wrinkles become visible',
    description:
      'Changes in blood flow and tissue volume contribute to the wrinkled fingertip surface.',
  },
];

function updateExperiment() {
  const stage = Number(exposureSlider.value);
  const information = exposureStages[stage];

  stageNumber.textContent = information.number;
  stageTitle.textContent = information.title;
  stageDescription.textContent = information.description;

  fingerArt.classList.toggle('wrinkled', stage === 3);
}

exposureSlider.addEventListener('input', updateExperiment);

// 2. ANATOMY EXPLORER

const anatomyInformation = {
  epidermis: {
    title: 'Epidermis',
    description:
      'The epidermis is the outermost layer of skin. It forms a protective barrier between the body and the environment.',
  },

  dermis: {
    title: 'Dermis',
    description:
      'The dermis lies beneath the epidermis. It contains connective tissue, sensory structures, nerves and blood vessels.',
  },

  vessels: {
    title: 'Blood vessels',
    description:
      'Small blood vessels help supply the fingertip. During water-induced wrinkling, some digital blood vessels constrict, reducing their internal diameter.',
  },

  nerves: {
    title: 'Nerve pathways',
    description:
      'The autonomic nervous system regulates involuntary processes. Its activity is involved in the blood vessel response associated with water-induced wrinkles.',
  },
};

const anatomyButtons = document.querySelectorAll('.anatomy-button');
const partTitle = document.getElementById('partTitle');
const partDescription = document.getElementById('partDescription');

anatomyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const information = anatomyInformation[button.dataset.part];

    anatomyButtons.forEach((item) => {
      item.classList.remove('active');
    });

    button.classList.add('active');

    partTitle.textContent = information.title;
    partDescription.textContent = information.description;
  });
});

// 3. BEFORE / AFTER COMPARISON

const comparisonButtons = document.querySelectorAll('.compare-button');
const comparisonVisual = document.getElementById('comparisonVisual');

const comparisonTitle = document.getElementById('comparisonTitle');
const comparisonDescription = document.getElementById('comparisonDescription');
const surfaceCaption = document.getElementById('surfaceCaption');
const vesselCaption = document.getElementById('vesselCaption');

const comparisonStates = {
  before: {
    title: 'Before the response',
    surface: 'Relatively smooth surface',
    vessel: 'Blood vessel with wider opening',
    description:
      'Before the response, the digital blood vessels have a relatively wider opening. Blood flow has not been reduced by this response.',
  },

  after: {
    title: 'After the response',
    surface: 'Wrinkled fingertip surface',
    vessel: 'Constriction reduces vessel diameter',
    description:
      'The autonomic response causes vasoconstriction in digital blood vessels. Changes in blood volume and tissue shape contribute to the appearance of fingertip wrinkles.',
  },
};

function setComparisonState(state) {
  const information = comparisonStates[state];

  comparisonVisual.dataset.state = state;

  comparisonTitle.textContent = information.title;
  surfaceCaption.textContent = information.surface;
  vesselCaption.textContent = information.vessel;
  comparisonDescription.textContent = information.description;

  comparisonButtons.forEach((button) => {
    const active = button.dataset.state === state;

    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

comparisonButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setComparisonState(button.dataset.state);
  });
});

// 4. NEURAL SIGNAL JOURNEY

const runButton = document.getElementById('runSimulation');
const resetButton = document.getElementById('resetSimulation');

const simulationStatus = document.getElementById('simulationStatus');
const simulationExplanation = document.getElementById('simulationExplanation');
const vesselStateLabel = document.getElementById('vesselStateLabel');
const simulationVisual = document.querySelector('.simulation-visual');

const simulationNodes = [
  document.getElementById('node1'),
  document.getElementById('node2'),
  document.getElementById('node3'),
  document.getElementById('node4'),
];

const signalLines = [
  document.getElementById('signal1'),
  document.getElementById('signal2'),
  document.getElementById('signal3'),
];

const simulationStages = [
  {
    status: 'STAGE 01 / TRIGGER',
    explanation:
      'The fingertip is exposed to water. This is the starting condition in our educational model.',
  },
  {
    status: 'STAGE 02 / NEURAL REGULATION',
    explanation:
      'The autonomic nervous system is involved in regulating the diameter of digital blood vessels.',
  },
  {
    status: 'STAGE 03 / VASOCONSTRICTION',
    explanation:
      'The muscular walls of small blood vessels contract, narrowing their internal diameter.',
  },
  {
    status: 'STAGE 04 / VISIBLE CHANGE',
    explanation:
      'Changes in the tissue beneath the skin contribute to the formation of visible fingertip wrinkles.',
  },
];

let simulationRunning = false;
let simulationTimers = [];

function clearSimulationTimers() {
  simulationTimers.forEach((timer) => clearTimeout(timer));
  simulationTimers = [];
}

function resetSimulation() {
  clearSimulationTimers();
  simulationRunning = false;

  simulationNodes.forEach((node) => {
    node.classList.remove('active', 'completed');
  });

  signalLines.forEach((line) => {
    line.classList.remove('filled');
  });

  simulationVisual.classList.remove('constricted');

  simulationStatus.textContent = 'READY';
  simulationStatus.classList.remove('running');

  vesselStateLabel.textContent = 'NORMAL DIAMETER';

  simulationExplanation.textContent =
    'Press the button to begin the educational simulation.';

  runButton.disabled = false;
  runButton.textContent = '▶ Run Simulation';

  setComparisonState('before');
}

function runSimulation() {
  if (simulationRunning) return;

  resetSimulation();

  simulationRunning = true;

  runButton.disabled = true;
  runButton.textContent = 'Simulation running...';

  simulationStatus.textContent = 'RUNNING';
  simulationStatus.classList.add('running');

  simulationStages.forEach((stage, index) => {
    const timer = setTimeout(() => {
      simulationNodes.forEach((node, nodeIndex) => {
        if (nodeIndex < index) {
          node.classList.remove('active');
          node.classList.add('completed');
        } else if (nodeIndex === index) {
          node.classList.add('active');
          node.classList.remove('completed');
        }
      });

      if (index > 0) {
        signalLines[index - 1].classList.add('filled');
      }

      simulationStatus.textContent = stage.status;
      simulationExplanation.textContent = stage.explanation;

      if (index === 2) {
        simulationVisual.classList.add('constricted');
        vesselStateLabel.textContent = 'NARROWER DIAMETER';
      }

      if (index === 3) {
        setComparisonState('after');
      }

      if (index === simulationStages.length - 1) {
        const finishTimer = setTimeout(() => {
          simulationNodes[index].classList.remove('active');
          simulationNodes[index].classList.add('completed');

          simulationStatus.textContent = 'COMPLETED';

          runButton.disabled = false;
          runButton.textContent = '↻ Run Again';

          simulationRunning = false;
        }, 1200);

        simulationTimers.push(finishTimer);
      }
    }, index * 1800);

    simulationTimers.push(timer);
  });
}

runButton.addEventListener('click', runSimulation);
resetButton.addEventListener('click', resetSimulation);

// 5. KNOWLEDGE QUIZ

const quizQuestions = [
  {
    question: 'What system is involved in water-induced finger wrinkling?',
    answers: [
      'The digestive system',
      'The autonomic nervous system',
      'The skeletal system',
    ],
    correct: 1,
    explanation:
      'Correct! The autonomic nervous system regulates involuntary functions, including blood vessel diameter.',
  },

  {
    question: 'What happens to some blood vessels in the fingertip?',
    answers: ['They constrict', 'They disappear', 'They turn into nerves'],
    correct: 0,
    explanation:
      'Correct! Vasoconstriction means that blood vessels become narrower because their muscular walls contract.',
  },

  {
    question:
      'Is water absorption alone the main explanation for these wrinkles?',
    answers: [
      'Yes, the skin simply swells',
      'No, the nervous system and blood vessels are involved',
      'Yes, the bones change shape',
    ],
    correct: 1,
    explanation:
      'Correct! Water-induced wrinkling is associated with an autonomic nervous system response and changes in digital blood vessels.',
  },
];

let currentQuestion = 0;
let score = 0;
let questionAnswered = false;

const questionText = document.getElementById('questionText');
const answerOptions = document.getElementById('answerOptions');
const quizFeedback = document.getElementById('quizFeedback');
const nextQuestion = document.getElementById('nextQuestion');

const questionCounter = document.getElementById('questionCounter');
const scoreLabel = document.getElementById('scoreLabel');
const quizProgress = document.getElementById('quizProgress');
const questionHint = document.getElementById('questionHint');

function loadQuestion() {
  const question = quizQuestions[currentQuestion];

  questionAnswered = false;

  questionText.textContent = question.question;

  questionCounter.textContent = `QUESTION ${String(
    currentQuestion + 1
  ).padStart(2, '0')} / ${quizQuestions.length}`;

  scoreLabel.textContent = `SCORE: ${score}`;

  quizProgress.style.width = `${
    ((currentQuestion + 1) / quizQuestions.length) * 100
  }%`;

  quizFeedback.textContent = '';
  questionHint.textContent = 'Choose the best answer.';

  nextQuestion.disabled = true;

  nextQuestion.textContent =
    currentQuestion === quizQuestions.length - 1
      ? 'See results →'
      : 'Next question →';

  nextQuestion.dataset.restart = 'false';

  answerOptions.innerHTML = '';

  question.answers.forEach((answer, index) => {
    const button = document.createElement('button');

    button.className = 'answer-button';
    button.textContent = answer;
    button.dataset.answer = index;

    button.addEventListener('click', () => {
      checkAnswer(index);
    });

    answerOptions.appendChild(button);
  });
}

function checkAnswer(selectedAnswer) {
  if (questionAnswered) return;

  questionAnswered = true;

  const question = quizQuestions[currentQuestion];
  const buttons = answerOptions.querySelectorAll('.answer-button');

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.correct) {
      button.classList.add('correct');
    }
  });

  if (selectedAnswer === question.correct) {
    score++;
    quizFeedback.textContent = question.explanation;
  } else {
    buttons[selectedAnswer].classList.add('incorrect');

    quizFeedback.textContent = `Not quite. ${question.explanation}`;
  }

  scoreLabel.textContent = `SCORE: ${score}`;
  questionHint.textContent = 'Answer recorded.';

  nextQuestion.disabled = false;
}

function showResults() {
  const percentage = Math.round((score / quizQuestions.length) * 100);

  questionCounter.textContent = 'EXPLORATION COMPLETE';
  scoreLabel.textContent = `SCORE: ${score}/${quizQuestions.length}`;

  quizProgress.style.width = '100%';

  questionText.textContent = 'You uncovered the wrinkle effect!';

  answerOptions.innerHTML = `
    <div class="result-panel">
      <span class="result-score">${percentage}%</span>
      <p>You answered ${score} out of ${quizQuestions.length} questions correctly.</p>
      <p>Keep exploring how the nervous system and skin work together.</p>
    </div>
  `;

  quizFeedback.textContent = '';
  questionHint.textContent = 'You have completed the quiz.';

  nextQuestion.textContent = 'Try again ↻';
  nextQuestion.disabled = false;
  nextQuestion.dataset.restart = 'true';
}

nextQuestion.addEventListener('click', () => {
  if (nextQuestion.dataset.restart === 'true') {
    restartQuiz();
    return;
  }

  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResults();
  }
});

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  questionAnswered = false;

  loadQuestion();
}

// 6. START THE EXPERIENCE

loadQuestion();
setComparisonState('before');
resetSimulation();

console.log('The Wrinkle Effect is ready!');
