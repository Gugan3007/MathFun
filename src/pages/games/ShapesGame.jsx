import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaStar, FaCheck, FaTimes, FaArrowRight } from 'react-icons/fa';
import {
    BsCircleFill, BsSquareFill, BsTriangleFill,
    BsDiamondFill, BsStarFill, BsHeartFill, BsHexagonFill
} from 'react-icons/bs';

// Define shapes with their icon component and name
const shapes = [
    { icon: BsSquareFill, name: 'Square', color: '#4FACFE' },
    { icon: BsCircleFill, name: 'Circle', color: '#FF6B6B' },
    { icon: BsTriangleFill, name: 'Triangle', color: '#2ECC71' },
    { icon: BsDiamondFill, name: 'Diamond', color: '#9B59B6' },
    { icon: BsStarFill, name: 'Star', color: '#FFD700' },
    { icon: BsHeartFill, name: 'Heart', color: '#FD79A8' },
    { icon: BsHexagonFill, name: 'Hexagon', color: '#00CEC9' }
];

// Shape options for answers
const shapeNames = ['Square', 'Circle', 'Triangle', 'Diamond', 'Star', 'Heart', 'Hexagon'];

// Celebration items
const celebrationItems = ['⭐', '✨', '🎉', '💫', '🌟'];

function ShapesGame() {
    // State for the game
    const [currentShape, setCurrentShape] = useState(shapes[0]);
    const [options, setOptions] = useState([]);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [celebrationBurst, setCelebrationBurst] = useState([]);

    // Generate a new question
    const generateQuestion = () => {
        // Random shape
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const correctAnswer = shape.name;

        // Get unique wrong answers
        const wrongAnswers = [];
        const availableNames = shapeNames.filter(name => name !== correctAnswer);

        while (wrongAnswers.length < 3 && availableNames.length > 0) {
            const randomIndex = Math.floor(Math.random() * availableNames.length);
            wrongAnswers.push(availableNames[randomIndex]);
            availableNames.splice(randomIndex, 1);
        }

        // Shuffle all options
        const allOptions = [correctAnswer, ...wrongAnswers];
        allOptions.sort(() => Math.random() - 0.5);

        setCurrentShape(shape);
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
        setSelectedAnswer(answer);

        if (answer === currentShape.name) {
            setFeedback('correct');
            setScore(score + 1);
            createCelebrationBurst();
        } else {
            setFeedback('incorrect');
        }
    };

    // Get button class
    const getButtonClass = (option) => {
        if (selectedAnswer === null) return 'shape-option-btn';
        if (option === currentShape.name && selectedAnswer !== null) return 'shape-option-btn correct';
        if (option === selectedAnswer && option !== currentShape.name) return 'shape-option-btn incorrect';
        return 'shape-option-btn';
    };

    // Get shape icon component
    const ShapeIcon = currentShape.icon;

    return (
        <div className="game-page">
            <div className="container">
                <Link to="/games" className="back-link">
                    <FaArrowLeft /> Back to Games
                </Link>

                <div className="game-header">
                    <h1 className="game-title">Shape Explorer</h1>
                    <p className="game-instructions">
                        Look at the shape and click on its name!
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

                    {/* Shape Display Area */}
                    <div className="shapes-area">
                        <ShapeIcon
                            className="shape-display-icon"
                            style={{ color: currentShape.color }}
                        />
                    </div>

                    {/* Question */}
                    <h3 className="question-text">
                        What shape is this?
                    </h3>

                    {/* Answer Options */}
                    <div className="shape-options">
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
                                <><FaCheck /> Excellent! You know your shapes!</>
                            ) : (
                                <><FaTimes /> Good try! This is a {currentShape.name}</>
                            )}
                        </div>
                    )}

                    {/* Next Button */}
                    {selectedAnswer !== null && (
                        <button className="btn btn-primary next-btn" onClick={generateQuestion}>
                            Next Shape <FaArrowRight />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ShapesGame;
