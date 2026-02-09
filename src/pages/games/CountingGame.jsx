import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaStar, FaCheck, FaTimes, FaArrowRight } from 'react-icons/fa';

// Array of visual items to count (using simple colored shapes)
const countingItems = [
    { name: 'star', color: '#FFD700' },
    { name: 'heart', color: '#FF6B6B' },
    { name: 'circle', color: '#4FACFE' },
    { name: 'diamond', color: '#9B59B6' },
    { name: 'square', color: '#2ECC71' }
];

// Celebration items for correct answer
const celebrationItems = ['⭐', '✨', '🎉', '💫', '🌟'];

function CountingGame() {
    // State for the game
    const [currentCount, setCurrentCount] = useState(0);
    const [options, setOptions] = useState([]);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [currentItem, setCurrentItem] = useState(countingItems[0]);
    const [celebrationBurst, setCelebrationBurst] = useState([]);

    // Generate a new question
    const generateQuestion = () => {
        // Random count between 1 and 10
        const count = Math.floor(Math.random() * 10) + 1;

        // Random item
        const item = countingItems[Math.floor(Math.random() * countingItems.length)];

        // Generate answer options (correct + 3 wrong)
        const correctAnswer = count;
        const wrongAnswers = [];

        while (wrongAnswers.length < 3) {
            const wrong = Math.floor(Math.random() * 10) + 1;
            if (wrong !== correctAnswer && !wrongAnswers.includes(wrong)) {
                wrongAnswers.push(wrong);
            }
        }

        // Shuffle all options
        const allOptions = [correctAnswer, ...wrongAnswers];
        allOptions.sort(() => Math.random() - 0.5);

        setCurrentCount(count);
        setCurrentItem(item);
        setOptions(allOptions);
        setFeedback(null);
        setSelectedAnswer(null);
        setCelebrationBurst([]);
    };

    // Initialize game on mount
    useEffect(() => {
        generateQuestion();
    }, []);

    // Create celebration burst
    const createCelebrationBurst = () => {
        const burst = [];
        for (let i = 0; i < 15; i++) {
            burst.push({
                id: i,
                item: celebrationItems[Math.floor(Math.random() * celebrationItems.length)],
                left: 20 + Math.random() * 60,
                delay: Math.random() * 0.4,
            });
        }
        setCelebrationBurst(burst);
    };

    // Handle answer selection
    const handleAnswer = (answer) => {
        setSelectedAnswer(answer);

        if (answer === currentCount) {
            setFeedback('correct');
            setScore(score + 1);
            createCelebrationBurst();
        } else {
            setFeedback('incorrect');
        }
    };

    // Get button class based on answer state
    const getButtonClass = (option) => {
        if (selectedAnswer === null) return 'answer-btn';
        if (option === currentCount && selectedAnswer !== null) return 'answer-btn correct';
        if (option === selectedAnswer && option !== currentCount) return 'answer-btn incorrect';
        return 'answer-btn';
    };

    // Render counting shapes
    const renderShapes = () => {
        const shapes = [];
        for (let i = 0; i < currentCount; i++) {
            shapes.push(
                <div
                    key={i}
                    className={`counting-shape ${currentItem.name}`}
                    style={{
                        backgroundColor: currentItem.color,
                        animationDelay: `${i * 0.1}s`
                    }}
                />
            );
        }
        return shapes;
    };

    return (
        <div className="game-page">
            <div className="container">
                <Link to="/games" className="back-link">
                    <FaArrowLeft /> Back to Games
                </Link>

                <div className="game-header">
                    <h1 className="game-title">Counting Fun</h1>
                    <p className="game-instructions">
                        Count the shapes below and click the correct number!
                    </p>
                </div>

                <div className="game-container">
                    {/* Celebration Burst */}
                    {celebrationBurst.length > 0 && (
                        <div className="celebration-burst">
                            {celebrationBurst.map((item) => (
                                <span
                                    key={item.id}
                                    className="burst-emoji"
                                    style={{
                                        left: `${item.left}%`,
                                        animationDelay: `${item.delay}s`,
                                    }}
                                >
                                    {item.item}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Score Display */}
                    <div className="score-display">
                        <div className="score-label">Your Score</div>
                        <div className="score-value"><FaStar /> {score}</div>
                    </div>

                    {/* Counting Area */}
                    <div className="counting-area">
                        {renderShapes()}
                    </div>

                    {/* Question */}
                    <h3 className="question-text">
                        How many shapes do you see?
                    </h3>

                    {/* Answer Options */}
                    <div className="answer-options">
                        {options.map((option, index) => (
                            <button
                                key={index}
                                className={getButtonClass(option)}
                                onClick={() => handleAnswer(option)}
                                disabled={selectedAnswer !== null}
                            >
                                {option}
                            </button>
                        ))}
                    </div>

                    {/* Feedback */}
                    {feedback && (
                        <div className={`feedback ${feedback === 'correct' ? 'success' : 'error'}`}>
                            {feedback === 'correct' ? (
                                <><FaCheck /> Great job! That's correct!</>
                            ) : (
                                <><FaTimes /> Try again! The answer was {currentCount}</>
                            )}
                        </div>
                    )}

                    {/* Next Button */}
                    {selectedAnswer !== null && (
                        <button className="btn btn-primary next-btn" onClick={generateQuestion}>
                            Next Question <FaArrowRight />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CountingGame;
