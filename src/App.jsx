import { QuizProvider, useQuiz } from './context/QuizContext';
import Login from './components/Login';
import Quiz from './components/Quiz';
import Results from './components/Results';
import ResumeModal from './components/ResumeModal';
import './index.css';

const AppContent = () => {
  const { state } = useQuiz();
  const { isLoggedIn, isQuizActive, isQuizComplete } = state;

  if (isQuizComplete) {
    return <Results />;
  }
  if (isQuizActive) {
    return <Quiz />;
  }

  return <Login />;
};

const App = () => {
  return (
    <QuizProvider>
      <AppContent />
      <ResumeModal />
    </QuizProvider>
  );
};

export default App;
