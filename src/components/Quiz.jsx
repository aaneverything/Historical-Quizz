import { useQuiz } from '../context/QuizContext';
import Timer from './Timer';
import Question from './Question';

const Quiz = () => {
    const { state, dispatch } = useQuiz();
    const { questions, currentQuestionIndex, answers, username } = state;

    const currentQuestion = questions[currentQuestionIndex];
    const totalQuestions = questions.length;
    const answeredCount = answers.length;

    const handleAnswer = (answerData) => {
        dispatch({ type: 'ANSWER_QUESTION', payload: answerData });
    };

    return (
        <div className="min-h-screen">
            <div className="max-w-2xl mx-auto p-4">
                <div className="flex justify-between items-center mb-6 p-4 bg-slate-800 rounded-lg">
                    <div className="text-slate-300 font-medium">
                        Question {currentQuestionIndex + 1} of {totalQuestions}
                    </div>
                    <Timer />
                </div>

                <div className="flex justify-center gap-6 mb-6 text-sm text-slate-400">
                    <span>Answered: {answeredCount}</span>
                    <span>Remaining: {totalQuestions - answeredCount}</span>
                </div>

                {currentQuestion && (
                    <Question
                        key={currentQuestion.id}
                        question={currentQuestion}
                        onAnswer={handleAnswer}
                    />
                )}
            </div>
        </div>
    );
};

export default Quiz;
