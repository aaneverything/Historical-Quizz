import { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { fetchQuestions } from '../api/triviaApi';

const Login = () => {
    const { state, dispatch } = useQuiz();
    const [username, setUsername] = useState('');
    const [error, setError] = useState('');

    const handleStartQuiz = async (e) => {
        e.preventDefault();
        setError('');

        if (!username.trim()) {
            setError('Please enter your name');
            return;
        }

        dispatch({ type: 'SET_LOADING', payload: true });
        dispatch({ type: 'LOGIN', payload: username.trim() });

        try {
            const questions = await fetchQuestions();
            dispatch({ type: 'START_QUIZ', payload: questions });
        } catch (err) {
            dispatch({ type: 'SET_ERROR', payload: err.message });
            setError(err.message);
        }
    };

    return (
        <div className="flex-1 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-xl p-8">
                <h1 className="text-2xl font-bold text-center mb-2">Trivia Quiz</h1>
                <p className="text-slate-400 text-center mb-8">
                    Test your historical knowledge
                </p>

                <form onSubmit={handleStartQuiz}>
                    <div className="mb-6">
                        <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-2">
                            Your Name
                        </label>
                        <input
                            type="text"
                            id="username"
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                            placeholder="Enter your name"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={state.isLoading}
                        />
                    </div>

                    {error && (
                        <p className="text-red-400 text-center mb-4">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={state.isLoading}
                    >
                        {state.isLoading ? 'Loading Questions...' : 'Start Quiz'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
