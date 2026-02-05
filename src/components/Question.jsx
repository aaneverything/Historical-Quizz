import { useState } from 'react';

const Question = ({ question, onAnswer }) => {
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);

    const handleSelectAnswer = (answer) => {
        if (isAnswered) return;

        setSelectedAnswer(answer);
        setIsAnswered(true);

        const isCorrect = answer === question.correctAnswer;

        setTimeout(() => {
            onAnswer({
                questionId: question.id,
                selectedAnswer: answer,
                isCorrect,
            });
            setSelectedAnswer(null);
            setIsAnswered(false);
        }, 500);
    };

    const getAnswerClass = (answer) => {
        const base = 'w-full p-4 mb-3 text-left rounded-lg border transition-all';

        if (!isAnswered) {
            return `${base} bg-slate-700 border-slate-600 hover:border-indigo-500 hover:bg-slate-600`;
        }

        if (answer === selectedAnswer) {
            return answer === question.correctAnswer
                ? `${base} bg-green-900 border-green-500`
                : `${base} bg-red-900 border-red-500`;
        }

        if (answer === question.correctAnswer) {
            return `${base} bg-green-900 border-green-500`;
        }

        return `${base} bg-slate-700 border-slate-600 opacity-50`;
    };

    return (
        <div>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-6">
                <h2 className="text-xl font-medium leading-relaxed">
                    {question.question}
                </h2>
            </div>

            <div>
                {question.answers.map((answer, index) => (
                    <button
                        key={index}
                        className={getAnswerClass(answer)}
                        onClick={() => handleSelectAnswer(answer)}
                        disabled={isAnswered}
                    >
                        <span className="inline-flex items-center justify-center w-7 h-7 mr-3 bg-slate-600 rounded text-sm font-semibold">
                            {String.fromCharCode(65 + index)}
                        </span>
                        {answer}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Question;
