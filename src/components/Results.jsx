import { useQuiz } from '../context/QuizContext';
import { clearQuizState } from '../utils/storage';

const Results = () => {
    const { state, dispatch } = useQuiz();
    const { answers, questions, username, timeRemaining } = state;

    const totalQuestions = questions.length;
    const answeredCount = answers.length;
    const correctCount = answers.filter(a => a.isCorrect).length;
    const incorrectCount = answeredCount - correctCount;
    const unansweredCount = totalQuestions - answeredCount;
    const scorePercentage = totalQuestions > 0
        ? Math.round((correctCount / totalQuestions) * 100)
        : 0;

    const getScoreMessage = () => {
        if (scorePercentage >= 90) return 'Outstanding!';
        if (scorePercentage >= 70) return 'Great Job!';
        if (scorePercentage >= 50) return 'Good Effort!';
        if (scorePercentage >= 30) return 'Keep Learning!';
        return 'Try Again!';
    };

    const handlePlayAgain = () => {
        clearQuizState();
        dispatch({ type: 'RESET_QUIZ' });
    };

    const handleLogout = () => {
        clearQuizState();
        dispatch({ type: 'LOGOUT' });
    };

    return (
        <div className="flex-1 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-slate-800 border border-slate-700 rounded-xl p-8 text-center">
                <h1 className="text-3xl font-bold mb-2">{getScoreMessage()}</h1>
                <p className="text-slate-400 mb-8">
                    {timeRemaining === 0 ? "Time's up! " : ""}
                    Here are your results, {username}
                </p>

                <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-indigo-600 flex items-center justify-center">
                    <div className="text-center">
                        <span className="text-3xl font-bold">{scorePercentage}</span>
                        <div className="text-xs text-indigo-200">Score</div>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-slate-700 rounded-lg p-4">
                        <div className="text-2xl font-bold text-green-400">{correctCount}</div>
                        <div className="text-xs text-slate-400 uppercase">Correct</div>
                    </div>
                    <div className="bg-slate-700 rounded-lg p-4">
                        <div className="text-2xl font-bold text-red-400">{incorrectCount}</div>
                        <div className="text-xs text-slate-400 uppercase">Incorrect</div>
                    </div>
                    <div className="bg-slate-700 rounded-lg p-4">
                        <div className="text-2xl font-bold text-cyan-400">{answeredCount}</div>
                        <div className="text-xs text-slate-400 uppercase">Answered</div>
                    </div>
                </div>

                {unansweredCount > 0 && (
                    <p className="text-slate-400 mb-4">Unanswered: {unansweredCount}</p>
                )}

                <div className="flex gap-4">
                    <button
                        className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors"
                        onClick={handlePlayAgain}
                    >
                        Play Again
                    </button>
                    <button
                        className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
                        onClick={handleLogout}
                    >
                        Exit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Results;
