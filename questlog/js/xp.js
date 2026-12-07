// ===== XP: levels, progress, streaks =====

// How much XP is needed to finish a given level
function xpForLevel(level) {
  return 100 + (level - 1) * 50;
}

// Add XP and level up while there is enough
function addXP(state, amount) {
  state.xp += amount;

  while (state.xp >= xpForLevel(state.level)) {
    state.xp -= xpForLevel(state.level);
    state.level++;
  }
}

// Remove XP (when the user unticks a quest)
function removeXP(state, amount) {
  state.xp -= amount;

  while (state.xp < 0 && state.level > 1) {
    state.level--;
    state.xp += xpForLevel(state.level);
  }

  if (state.xp < 0) state.xp = 0;
}

// ===== Dates =====

// Turn a Date into "YYYY-MM-DD" using the user's local time
function dateToString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + d;
}

function getToday() {
  return dateToString(new Date());
}

function getYesterday() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return dateToString(date);
}

// ===== Streak =====

// Call this when a quest is completed
function updateStreak(state) {
  const today = getToday();

  if (state.lastActiveDate === today) return; // already counted today

  if (state.lastActiveDate === getYesterday()) {
    state.streak++;     // consecutive day
  } else {
    state.streak = 1;   // first day, or the chain was broken
  }

  state.lastActiveDate = today;
}

// Call this when the app opens: handles a new day
function checkNewDay(state) {
  const today = getToday();

  // Streak is broken if the last active day is not today or yesterday
  if (
    state.lastActiveDate !== today &&
    state.lastActiveDate !== getYesterday()
  ) {
    state.streak = 0;
  }

  // New day: untick every quest so they can be done again
  if (state.lastOpenDate !== today) {
    state.quests.forEach(function (quest) {
      quest.done = false;
    });
    state.lastOpenDate = today;
  }
}