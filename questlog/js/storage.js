// ===== Storage: save and load everything =====

const STORAGE_KEY = "questlog-data";

// The starting data for a brand new player
function getDefaultState() {
  return {
    quests: [],           // list of quest objects
    xp: 0,                // total XP earned
    level: 1,             // current level
    streak: 0,            // days in a row
    lastActiveDate: null, // last day a quest was completed (YYYY-MM-DD)
    lastOpenDate: null,   // last day the app was opened (YYYY-MM-DD)
    soundOn: true         // sound on or muted
  };
}

// Load saved data (or the default if nothing is saved yet)
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return getDefaultState();

    // Merge with defaults so missing fields never break the app
    return { ...getDefaultState(), ...JSON.parse(saved) };
  } catch (error) {
    console.error("Could not load data:", error);
    return getDefaultState();
  }
}

// Save the whole state
function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Could not save data:", error);
  }
}