import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaStar, FaCheck, FaTimes, FaArrowRight, FaPlus, FaEquals } from 'react-icons/fa';

// Visual items for addition
const additionItems = [
    { name: 'circle', color: '#4FACFE' },
    { name: 'star', color: '#FFD700' },
    { name: 'heart', color: '#FF6B6B' },
    { name: 'diamond', color: '#9B59B6' },
    { name: 'square', color: '#2ECC71' }
];

// Celebration items
const celebrationItems = ['⭐', '✨', '🎉', '💫', '🌟'];

function AdditionGame() {
    // State for the game
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [options, setOptions] = useState([]);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [currentItem, setCurrentItem] = useState(additionItems[0]);
    const [celebrationBurst, setCelebrationBurst] = useState([]);

    // Generate a new question
    const generateQuestion = () => {
        // Random numbers between 1 and 5 for easy addition
        const number1 = Math.floor(Math.random() * 5) + 1;
        const number2 = Math.floor(Math.random() * 5) + 1;
        const correctAnswer = number1 + number2;

        // Random item
        const item = additionItems[Math.floor(Math.random() * additionItems.length)];

        // Generate wrong answers
        const wrongAnswers = [];
        while (wrongAnswers.length < 3) {
            const wrong = Math.floor(Math.random() * 10) + 1;
            if (wrong !== correctAnswer && !wrongAnswers.includes(wrong)) {
                wrongAnswers.push(wrong);
            }
        }

        // Shuffle options
        const allOptions = [correctAnswer, ...wrongAnswers];
        allOptions.sort(() => Math.random() - 0.5);

        setNum1(number1);
        setNum2(number2);
        setCurrentItem(item);
        setOptions(allOptions);
        setFeedback(null);
        setSelectedAnswer(null);
        setCelebrationBurst([]);
    };

    // Initialize game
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
        const correctAnswer = num1 + num2;
        setSelectedAnswer(answer);

        if (answer === correctAnswer) {
            setFeedback('correct');
            setScore(score + 1);
            createCelebrationBurst();
        } else {
            setFeedback('incorrect');
        }
    };

    // Get button class
    const getButtonClass = (option) => {
        const correctAnswer = num1 + num2;
        if (selectedAnswer === null) return 'answer-btn';
        if (option === correctAnswer && selectedAnswer !== null) return 'answer-btn correct';
        if (option === selectedAnswer && option !== correctAnswer) return 'answer-btn incorrect';
        return 'answer-btn';
    };

    // Render visual shapes for a number
    const renderShapes = (count) => {
        const shapes = [];
        for (let i = 0; i < count; i++) {
            shapes.push(
                <div
                    key={i}
                    className={`visual-shape ${currentItem.name}`}
                    style={{ backgroundColor: currentItem.color }}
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
                    <h1 className="game-title">Addition Adventure</h1>
                    <p className="game-instructions">
                        Add the numbers together! Use the shapes to help you count.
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

                    {/* Visual Addition Area */}
                    <div className="visual-addition">
                        <div className="object-group">
                            {renderShapes(num1)}
                        </div>
                        <span className="plus-sign"><FaPlus /></span>
                        <div className="object-group">
                            {renderShapes(num2)}
                        </div>
                    </div>

                    {/* Math Equation Display */}
                    <div className="math-equation">
                        <span className="number-box">{num1}</span>
                        <span className="operator"><FaPlus /></span>
                        <span className="number-box">{num2}</span>
                        <span className="equals"><FaEquals /></span>
                        <span className="number-box question-mark">?</span>
                    </div>

                    {/* Question */}
                    <h3 className="question-text">
                        What is {num1} + {num2}?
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
                                <><FaCheck /> Wonderful! You got it right!</>
                            ) : (
                                <><FaTimes /> Keep trying! {num1} + {num2} = {num1 + num2}</>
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

export default AdditionGame;
