import { useQuiz } from '../context/QuizContext';

const ResumeModal = () => {
    const { state, resumeQuiz, startFresh } = useQuiz();
    const { showResumeModal, savedState } = state;

    if (!showResumeModal || !savedState) return null;

    const answeredCount = savedState.answers?.length || 0;
    const totalQuestions = savedState.questions?.length || 0;
    const timeRemaining = savedState.timeRemaining || 0;
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 max-w-sm w-11/12 text-center">
                <h3 className="text-xl font-bold mb-4">Resume Quiz?</h3>
                <p className="text-slate-400 mb-6">
                    You have an unfinished quiz session.
                    <br />
                    <span className="text-white font-medium">
                        Progress: {answeredCount}/{totalQuestions} questions
                    </span>
                    <br />
                    <span className="text-white font-medium">
                        Time remaining: {minutes}:{String(seconds).padStart(2, '0')}
                    </span>
                </p>
                <div className="flex gap-4">
                    <button
                        className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors"
                        onClick={resumeQuiz}
                    >
                        Resume
                    </button>
                    <button
                        className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
                        onClick={startFresh}
                    >
                        Start New
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResumeModal;
