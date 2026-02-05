import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { saveQuizState, loadQuizState, clearQuizState } from '../utils/storage';

const QuizContext = createContext(null);

const initialState = {
    username: '',
    isLoggedIn: false,

    quizConfig: {
        amount: 10,
        category: '',
        difficulty: '',
        timeLimit: 300,
    },

    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    isQuizActive: false,
    isQuizComplete: false,

    timeRemaining: 300,

    isLoading: false,
    error: null,

    showResumeModal: false,
    savedState: null,
};

const quizReducer = (state, action) => {
    switch (action.type) {
        case 'SET_USERNAME':
            return { ...state, username: action.payload };

        case 'LOGIN':
            return { ...state, isLoggedIn: true, username: action.payload };

        case 'LOGOUT':
            return { ...initialState };

        case 'SET_QUIZ_CONFIG':
            return {
                ...state,
                quizConfig: { ...state.quizConfig, ...action.payload },
                timeRemaining: action.payload.timeLimit || state.quizConfig.timeLimit,
            };

        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };

        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };

        case 'START_QUIZ':
            return {
                ...state,
                questions: action.payload,
                currentQuestionIndex: 0,
                answers: [],
                isQuizActive: true,
                isQuizComplete: false,
                timeRemaining: state.quizConfig.timeLimit,
                isLoading: false,
                error: null,
            };

        case 'ANSWER_QUESTION':
            const { questionId, selectedAnswer, isCorrect } = action.payload;
            const newAnswers = [...state.answers, { questionId, selectedAnswer, isCorrect }];
            const nextIndex = state.currentQuestionIndex + 1;
            const isComplete = nextIndex >= state.questions.length;

            return {
                ...state,
                answers: newAnswers,
                currentQuestionIndex: isComplete ? state.currentQuestionIndex : nextIndex,
                isQuizComplete: isComplete,
                isQuizActive: !isComplete,
            };

        case 'TICK_TIMER':
            const newTime = state.timeRemaining - 1;
            if (newTime <= 0) {
                return {
                    ...state,
                    timeRemaining: 0,
                    isQuizComplete: true,
                    isQuizActive: false,
                };
            }
            return { ...state, timeRemaining: newTime };

        case 'TIME_UP':
            return {
                ...state,
                timeRemaining: 0,
                isQuizComplete: true,
                isQuizActive: false,
            };

        case 'RESET_QUIZ':
            return {
                ...state,
                questions: [],
                currentQuestionIndex: 0,
                answers: [],
                isQuizActive: false,
                isQuizComplete: false,
                timeRemaining: state.quizConfig.timeLimit,
                error: null,
            };

        case 'SHOW_RESUME_MODAL':
            return { ...state, showResumeModal: true, savedState: action.payload };

        case 'HIDE_RESUME_MODAL':
            return { ...state, showResumeModal: false, savedState: null };

        case 'RESTORE_STATE':
            return { ...action.payload, showResumeModal: false, savedState: null };

        default:
            return state;
    }
};

export const QuizProvider = ({ children }) => {
    const [state, dispatch] = useReducer(quizReducer, initialState);

    useEffect(() => {
        const savedState = loadQuizState();
        if (savedState && savedState.isQuizActive) {
            dispatch({ type: 'SHOW_RESUME_MODAL', payload: savedState });
        }
    }, []);

    useEffect(() => {
        if (state.isQuizActive && state.questions.length > 0) {
            saveQuizState({
                username: state.username,
                isLoggedIn: state.isLoggedIn,
                quizConfig: state.quizConfig,
                questions: state.questions,
                currentQuestionIndex: state.currentQuestionIndex,
                answers: state.answers,
                isQuizActive: state.isQuizActive,
                timeRemaining: state.timeRemaining,
            });
        }
    }, [state.isQuizActive, state.currentQuestionIndex, state.answers, state.timeRemaining]);

    useEffect(() => {
        if (state.isQuizComplete) {
            clearQuizState();
        }
    }, [state.isQuizComplete]);

    useEffect(() => {
        let interval = null;

        if (state.isQuizActive && state.timeRemaining > 0) {
            interval = setInterval(() => {
                dispatch({ type: 'TICK_TIMER' });
            }, 1000);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [state.isQuizActive, state.timeRemaining]);

    const resumeQuiz = useCallback(() => {
        if (state.savedState) {
            dispatch({ type: 'RESTORE_STATE', payload: state.savedState });
        }
    }, [state.savedState]);

    const startFresh = useCallback(() => {
        clearQuizState();
        dispatch({ type: 'HIDE_RESUME_MODAL' });
    }, []);

    const value = {
        state,
        dispatch,
        resumeQuiz,
        startFresh,
    };

    return (
        <QuizContext.Provider value={value}>
            {children}
        </QuizContext.Provider>
    );
};

export const useQuiz = () => {
    const context = useContext(QuizContext);
    if (!context) {
        throw new Error('useQuiz must be used within a QuizProvider');
    }
    return context;
};
