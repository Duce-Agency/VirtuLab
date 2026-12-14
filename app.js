const steps = [
  {
    title: 'Step 1: Prepare the flask',
    body: 'Place the conical flask beneath the burette and add the analyte to a known volume before titration begins.',
    bullets: ['Use a clean, dry flask.', 'Record the initial burette reading.', 'Keep the apparatus stable.']
  },
  {
    title: 'Step 2: Add the indicator',
    body: 'Add a few drops of indicator to the solution so the endpoint can be seen clearly during titration.',
    bullets: ['Use a dropper for consistency.', 'Avoid overshooting the sample.', 'Mix gently without splashing.']
  },
  {
    title: 'Step 3: Titrate to endpoint',
    body: 'Open the burette slowly and add titrant while swirling the flask until the colour just persists.',
    bullets: ['Read the burette at eye level.', 'Add the titrant drop by drop near the endpoint.', 'Stop on the first permanent colour change.']
  },
  {
    title: 'Step 4: Record results',
    body: 'Record the final burette reading and calculate the delivered volume for the titration.',
    bullets: ['Subtract the initial reading.', 'Repeat for concordant values.', 'Check for arithmetic errors.']
  }
];

const progressFill = document.getElementById('progressFill');
const stepTitle = document.getElementById('stepTitle');
const stepBody = document.getElementById('stepBody');
const stepBullets = document.getElementById('stepBullets');
const nextStepBtn = document.getElementById('nextStepBtn');
const resetLabBtn = document.getElementById('resetLabBtn');
const startDemoBtn = document.getElementById('startDemoBtn');
const switchToPracticalBtn = document.getElementById('switchToPracticalBtn');
const toolButtons = document.querySelectorAll('.tool-item');

let currentStepIndex = 0;

function renderStep() {
  const step = steps[currentStepIndex];
  stepTitle.textContent = step.title;
  stepBody.textContent = step.body;
  stepBullets.innerHTML = step.bullets.map((bullet) => `<li>${bullet}</li>`).join('');

  const progress = ((currentStepIndex + 1) / steps.length) * 100;
  progressFill.style.width = `${progress}%`;
  document.getElementById('progressFill').parentElement.setAttribute('aria-label', `Current progress ${Math.round(progress)} percent`);
}

function nextStep() {
  currentStepIndex = (currentStepIndex + 1) % steps.length;
  renderStep();
}

function resetSteps() {
  currentStepIndex = 0;
  renderStep();
}

nextStepBtn.addEventListener('click', nextStep);
resetLabBtn.addEventListener('click', resetSteps);
startDemoBtn.addEventListener('click', () => {
  currentStepIndex = 0;
  renderStep();
  window.scrollTo({ top: document.getElementById('workspace').offsetTop - 20, behavior: 'smooth' });
});
switchToPracticalBtn.addEventListener('click', () => {
  const practicalModeLabel = 'Step 3: Titrate to endpoint';
  currentStepIndex = 2;
  renderStep();
  stepTitle.textContent = practicalModeLabel;
  window.scrollTo({ top: document.getElementById('workspace').offsetTop - 20, behavior: 'smooth' });
});

toolButtons.forEach((button) => {
  button.addEventListener('click', () => {
    toolButtons.forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
  });
});

renderStep();
