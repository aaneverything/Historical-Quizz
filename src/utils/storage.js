const STORAGE_KEY = 'trivia_quiz_state';

export const saveQuizState = (state) => {
  try {
    const serialized = JSON.stringify({
      ...state,
      savedAt: Date.now(),
    });
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error('Failed to save quiz state:', error);
  }
};

export const loadQuizState = () => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;
    
    const state = JSON.parse(serialized);
    
    const MAX_AGE = 24 * 60 * 60 * 1000;
    if (Date.now() - state.savedAt > MAX_AGE) {
      clearQuizState();
      return null;
    }
    
    return state;
  } catch (error) {
    console.error('Failed to load quiz state:', error);
    return null;
  }
};

export const clearQuizState = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear quiz state:', error);
  }
};

export const hasExistingSession = () => {
  const state = loadQuizState();
  return state !== null && state.isQuizActive;
};
