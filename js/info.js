
document.addEventListener("DOMContentLoaded", function () {
  const steps = document.querySelectorAll(".stay-step");
  const nextBtn = document.getElementById("nextBtn");
  const resetBtn = document.getElementById("resetBtn");
  const progressBar = document.getElementById("progressBar");
  const progressTrack = document.getElementById("progressTrack");
  const progressText = document.getElementById("progressText");
  const progressPercent = document.getElementById("progressPercent");
  const finishMsg = document.getElementById("finishMsg");
  const milestones = document.querySelectorAll("[data-milestone]");

  if (!steps.length || !nextBtn || !resetBtn) return;

  let currentStep = -1;

  function updateJourney() {
    const completed = Math.max(0, currentStep + 1);
    const percentage = Math.round((completed / steps.length) * 100);

    steps.forEach(function (step, index) {
      step.classList.toggle("is-active", index === currentStep);
    });

    milestones.forEach(function (milestone, index) {
      milestone.classList.toggle("is-current", index === currentStep);
      milestone.classList.toggle("is-complete", index < currentStep);
    });

    progressBar.style.width = percentage + "%";

    progressText.textContent =
      completed + " of " + steps.length + " moments explored";

    progressPercent.textContent = percentage + "%";

    progressTrack.setAttribute("aria-valuenow", completed);

    finishMsg.hidden = currentStep !== steps.length - 1;

    if (currentStep === -1) {
      nextBtn.textContent = "Explore first moment";
    } else if (currentStep < steps.length - 1) {
      nextBtn.textContent = "Next moment →";
    } else {
      nextBtn.textContent = "Journey completed";
    }

    nextBtn.disabled = currentStep === steps.length - 1;
  }

  nextBtn.addEventListener("click", function () {
    if (currentStep < steps.length - 1) {
      currentStep++;
      updateJourney();
      steps[currentStep].focus();
    }
  });

  resetBtn.addEventListener("click", function () {
    currentStep = -1;
    updateJourney();
    nextBtn.focus();
  });

  document.addEventListener("keydown", function (event) {
    const target = event.target;

    if (
      event.key.toLowerCase() === "n" &&
      !event.repeat &&
      !event.ctrlKey &&
      !event.altKey &&
      !event.metaKey &&
      !target.matches("input, textarea, select, button, a")
    ) {
      if (currentStep < steps.length - 1) {
        currentStep++;
        updateJourney();
      }
    }
  });

  updateJourney();
});
