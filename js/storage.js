// ==========================================================================
// CyberX LMS - LocalStorage Persistence Layer
// ==========================================================================

const CYBERX_STORAGE_KEY = "cyberx_lms_state_v1";

const CyberXStorage = {
  getDefaultState() {
    return {
      unlockedModules: [1],
      passedModules: [],
      quizScores: {},      // { 1: 80, 2: 60 }
      highestScores: {},   // { 1: 90 }
      quizAttempts: {},    // { 1: 2 }
      lessonProgress: {}   // { 1: 2 } (last topic index viewed)
    };
  },

  load() {
    try {
      const raw = localStorage.getItem(CYBERX_STORAGE_KEY);
      if (!raw) return this.getDefaultState();
      const parsed = JSON.parse(raw);
      return { ...this.getDefaultState(), ...parsed };
    } catch {
      return this.getDefaultState();
    }
  },

  save(state) {
    localStorage.setItem(CYBERX_STORAGE_KEY, JSON.stringify(state));
  },

  isUnlocked(modNum) {
    const state = this.load();
    return state.unlockedModules.includes(Number(modNum));
  },

  isPassed(modNum) {
    const state = this.load();
    return state.passedModules.includes(Number(modNum));
  },

  recordQuizResult(modNum, percentage) {
    const state = this.load();
    const num = Number(modNum);
    state.quizScores[num] = percentage;
    state.highestScores[num] = Math.max(state.highestScores[num] || 0, percentage);
    state.quizAttempts[num] = (state.quizAttempts[num] || 0) + 1;

    if (percentage >= 60) {
      if (!state.passedModules.includes(num)) state.passedModules.push(num);
      if (num < 7 && !state.unlockedModules.includes(num + 1)) {
        state.unlockedModules.push(num + 1);
      }
    }
    this.save(state);
    return state;
  },

  saveLessonTopic(modNum, topicIdx) {
    const state = this.load();
    state.lessonProgress[Number(modNum)] = topicIdx;
    this.save(state);
  },

  resetAll() {
    localStorage.removeItem(CYBERX_STORAGE_KEY);
    return this.getDefaultState();
  }
};
