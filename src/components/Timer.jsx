import { useQuiz } from '../context/QuizContext';

const Timer = () => {
    const { state } = useQuiz();
    const { timeRemaining } = state;

    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    const getTimerClass = () => {
        if (timeRemaining <= 10) return 'text-red-400 border-red-400';
        if (timeRemaining <= 30) return 'text-yellow-400 border-yellow-400';
        return 'text-white border-slate-600';
    };

    return (
        <div className={`px-4 py-2 border rounded-full font-bold text-lg ${getTimerClass()}`}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
    );
};

export default Timer;
