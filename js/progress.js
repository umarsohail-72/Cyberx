// ==========================================================================
// CyberX LMS - Automatic Progress Tracking
// ==========================================================================

const CyberXProgress = {
  getOverallStats() {
    const state = CyberXStorage.load();
    const completedCount = state.passedModules.length;
    const totalModules = 7;
    const overallPct = Number(((completedCount / totalModules) * 100).toFixed(2));
    return {
      completedCount,
      totalModules,
      overallPct,
      isAllComplete: completedCount === totalModules
    };
  },

  calcQuizPercentage(correctCount, totalQuestions) {
    if (!totalQuestions) return 0;
    return Math.round((correctCount / totalQuestions) * 100);
  }
};
