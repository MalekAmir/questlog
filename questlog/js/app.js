// ===== App: connects everything =====

let state = loadState();

const form = document.getElementById("quest-form");
const titleInput = document.getElementById("quest-title");
const difficultySelect = document.getElementById("quest-difficulty");
const resetBtn = document.getElementById("reset-btn");
const soundBtn = document.getElementById("sound-btn");

// Copyright year updates by itself
document.getElementById("year").textContent = new Date().getFullYear();

// Show the right icon on the sound button
function renderSoundButton() {
  soundBtn.textContent = state.soundOn ? "🔊" : "🔇";
}

// Save, then redraw every part of the page
function update() {
  saveState(state);
  renderQuests(state);
  renderPlayer(state);
  renderStreak(state);
  renderSoundButton();
}

// Sound on/off button
soundBtn.addEventListener("click", function () {
  state.soundOn = !state.soundOn;
  setSoundEnabled(state.soundOn);
  update();
  playSound("add"); // plays only if sound is now on
});

// Add a quest
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const title = titleInput.value.trim();
  if (title === "") return;

  const quest = {
    id: Date.now(),
    title: title,
    xp: Number(difficultySelect.value),
    done: false
  };

  state.quests.push(quest);
  update();
  playSound("add");

  form.reset();
  titleInput.focus();
});

// Complete or delete a quest (one listener for the whole list)
document.getElementById("quest-list").addEventListener("click", function (event) {
  const item = event.target.closest(".quest-item");
  if (!item) return;

  const id = Number(item.dataset.id);

  // Delete button clicked
  if (event.target.classList.contains("quest-delete")) {
    state.quests = state.quests.filter(function (q) {
      return q.id !== id;
    });
    playSound("delete");
  }

  // Checkbox clicked
  if (event.target.classList.contains("quest-check")) {
    const quest = state.quests.find(function (q) {
      return q.id === id;
    });
    quest.done = event.target.checked;

    if (quest.done) {
      const levelBefore = state.level;
      addXP(state, quest.xp);
      updateStreak(state);

      if (state.level > levelBefore) {
        playSound("levelup");
      } else {
        playSound("complete");
      }
    } else {
      removeXP(state, quest.xp);
      playSound("uncheck");
    }
  }

  update();
});

// Reset level, XP, and streak (quests are kept, but unticked)
resetBtn.addEventListener("click", function () {
  const sure = confirm("Reset your level, XP, and streak? Your quests will stay.");
  if (!sure) return;

  state.level = 1;
  state.xp = 0;
  state.streak = 0;
  state.lastActiveDate = null;

  state.quests.forEach(function (quest) {
    quest.done = false;
  });

  update();
  playSound("reset");
});

// When the page loads: apply the saved sound setting, check for a new day, draw everything
setSoundEnabled(state.soundOn);
checkNewDay(state);
update();