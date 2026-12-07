// ===== UI: draw things on the page =====

const questList = document.getElementById("quest-list");
const emptyMsg = document.getElementById("empty-msg");

// Draw all quests from the state
function renderQuests(state) {
  questList.innerHTML = "";

  state.quests.forEach(function (quest) {
    const li = document.createElement("li");
    li.className = "quest-item" + (quest.done ? " done" : "");
    li.dataset.id = quest.id;

    // Checkbox
    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "quest-check";
    check.checked = quest.done;

    // Title (textContent is safe: it never runs HTML typed by the user)
    const title = document.createElement("span");
    title.className = "quest-title";
    title.textContent = quest.title;

    // XP label
    const xp = document.createElement("span");
    xp.className = "quest-xp";
    xp.textContent = "+" + quest.xp + " XP";

    // Delete button
    const del = document.createElement("button");
    del.className = "quest-delete";
    del.textContent = "✕";
    del.title = "Delete quest";

    li.append(check, title, xp, del);
    questList.appendChild(li);
  });

  // Show the empty message only when there are no quests
  emptyMsg.classList.toggle("hidden", state.quests.length > 0);
}

// ===== Player card =====

const levelEl = document.getElementById("level");
const xpTextEl = document.getElementById("xp-text");
const xpFillEl = document.getElementById("xp-fill");

function renderPlayer(state) {
  const needed = xpForLevel(state.level);
  const percent = (state.xp / needed) * 100;

  levelEl.textContent = "Level " + state.level;
  xpTextEl.textContent = state.xp + " / " + needed + " XP";
  xpFillEl.style.width = percent + "%";
}

// ===== Streak =====

const streakEl = document.getElementById("streak");

function renderStreak(state) {
  const word = state.streak === 1 ? "day" : "days";
  streakEl.textContent = "🔥 Streak: " + state.streak + " " + word;
}