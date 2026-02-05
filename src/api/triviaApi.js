// Fixed API URL for History category, hard difficulty
const API_URL = 'https://opentdb.com/api.php?amount=10&category=23&difficulty=hard&type=multiple';

// Decode HTML entities in question/answer strings
export const decodeHTML = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
};


const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

export const fetchQuestions = async () => {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        // Process questions: decode HTML and shuffle answers
        return data.results.map((q, index) => ({
            id: index,
            question: decodeHTML(q.question),
            correctAnswer: decodeHTML(q.correct_answer),
            answers: shuffleArray([
                ...q.incorrect_answers.map(decodeHTML),
                decodeHTML(q.correct_answer),
            ]),
            category: decodeHTML(q.category),
            difficulty: q.difficulty,
        }));
    } catch (error) {
        console.error('Error fetching questions:', error);
        throw error;
    }
};
