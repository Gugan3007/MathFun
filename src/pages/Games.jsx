import { Link } from 'react-router-dom';
import {
    FaGamepad, FaSortNumericDown, FaPlus, FaShapes,
    FaClock, FaRedo, FaTrophy, FaStar
} from 'react-icons/fa';

function Games() {
    return (
        <div className="games-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-icon">
                        <FaGamepad className="hero-star-icon" />
                    </div>
                    <h1 className="hero-title">Fun Learning Games</h1>
                    <p className="hero-subtitle">
                        Choose a game to start your math adventure! Each game is designed
                        to be fun, engaging, and stress-free.
                    </p>
                </div>
            </section>

            {/* Games Grid */}
            <section className="games-grid">
                <Link to="/games/counting" className="game-card blue">
                    <span className="game-card-icon"><FaSortNumericDown /></span>
                    <h3 className="game-card-title">Counting Fun</h3>
                    <p className="game-card-desc">
                        Count colorful objects like stars, apples, and hearts!
                        Practice numbers from 1 to 10 with visual objects.
                    </p>
                </Link>

                <Link to="/games/addition" className="game-card purple">
                    <span className="game-card-icon"><FaPlus /></span>
                    <h3 className="game-card-title">Addition Adventure</h3>
                    <p className="game-card-desc">
                        Learn to add numbers together! See visual representations
                        of addition with fun animations to help you count.
                    </p>
                </Link>

                <Link to="/games/shapes" className="game-card green">
                    <span className="game-card-icon"><FaShapes /></span>
                    <h3 className="game-card-title">Shape Explorer</h3>
                    <p className="game-card-desc">
                        Discover circles, squares, triangles, and more!
                        Learn to identify shapes through fun visual games.
                    </p>
                </Link>
            </section>

            {/* Tips Section */}
            <section className="section">
                <h2 className="section-title">Tips for Learning</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <span className="feature-icon"><FaClock /></span>
                        <h3 className="feature-title">Take Your Time</h3>
                        <p className="feature-desc">
                            There's no rush! Take as long as you need to answer each question.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span className="feature-icon"><FaRedo /></span>
                        <h3 className="feature-title">Try Again</h3>
                        <p className="feature-desc">
                            It's okay to make mistakes. You can always try again and keep learning!
                        </p>
                    </div>

                    <div className="feature-card">
                        <span className="feature-icon"><FaTrophy /></span>
                        <h3 className="feature-title">Celebrate Wins</h3>
                        <p className="feature-desc">
                            Every correct answer is a win! Be proud of your progress.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Games;
