import { Link } from 'react-router-dom';
import {
    FaStar, FaGamepad, FaBook, FaPalette, FaClock, FaEye,
    FaThumbsUp, FaPuzzlePiece, FaRainbow, FaRocket, FaPlus,
    FaShapes, FaSortNumericDown, FaInfinity, FaGift
} from 'react-icons/fa';
import { BsLightningChargeFill } from 'react-icons/bs';

function Home() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-icon">
                        <FaStar className="hero-star-icon" />
                    </div>
                    <h1 className="hero-title">Welcome to MathFun!</h1>
                    <p className="hero-subtitle">
                        A playful and calming math learning experience designed specially
                        for children with autism. Learn numbers, counting, and math through
                        interactive games and colorful visuals!
                    </p>
                    <div className="flex-center gap-2" style={{ flexWrap: 'wrap' }}>
                        <Link to="/games" className="btn btn-primary">
                            <FaGamepad /> Start Playing
                        </Link>
                        <Link to="/about" className="btn btn-warning">
                            <FaBook /> Learn More
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section">
                <h2 className="section-title">Why Kids Love MathFun</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <span className="feature-icon"><FaPalette /></span>
                        <h3 className="feature-title">Calming Colors</h3>
                        <p className="feature-desc">
                            Soft, soothing color palettes designed to reduce sensory
                            overload and create a comfortable learning environment.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span className="feature-icon"><FaClock /></span>
                        <h3 className="feature-title">Self-Paced Learning</h3>
                        <p className="feature-desc">
                            No time limits or pressure. Children can learn at their own
                            pace and repeat activities as many times as they need.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span className="feature-icon"><FaEye /></span>
                        <h3 className="feature-title">Visual Learning</h3>
                        <p className="feature-desc">
                            Beautiful visual representations help children understand
                            abstract math concepts through pictures and animations.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span className="feature-icon"><FaThumbsUp /></span>
                        <h3 className="feature-title">Positive Feedback</h3>
                        <p className="feature-desc">
                            Encouraging messages and fun celebrations when children
                            answer correctly, building confidence and joy in learning.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span className="feature-icon"><FaPuzzlePiece /></span>
                        <h3 className="feature-title">Simple Interface</h3>
                        <p className="feature-desc">
                            Clean and uncluttered design with large buttons and clear
                            instructions for easy navigation and understanding.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span className="feature-icon"><FaRainbow /></span>
                        <h3 className="feature-title">Fun Games</h3>
                        <p className="feature-desc">
                            Multiple game modes including counting, addition, and shape
                            recognition to keep learning exciting and varied.
                        </p>
                    </div>
                </div>
            </section>

            {/* Games Preview Section */}
            <section className="section games-preview-section">
                <h2 className="section-title">Our Fun Games</h2>
                <div className="games-grid">
                    <Link to="/games/counting" className="game-card blue">
                        <span className="game-card-icon"><FaSortNumericDown /></span>
                        <h3 className="game-card-title">Counting Fun</h3>
                        <p className="game-card-desc">Count colorful objects and learn numbers from 1 to 10!</p>
                    </Link>

                    <Link to="/games/addition" className="game-card purple">
                        <span className="game-card-icon"><FaPlus /></span>
                        <h3 className="game-card-title">Addition Adventure</h3>
                        <p className="game-card-desc">Add numbers together with visual help and fun animations!</p>
                    </Link>

                    <Link to="/games/shapes" className="game-card green">
                        <span className="game-card-icon"><FaShapes /></span>
                        <h3 className="game-card-title">Shape Explorer</h3>
                        <p className="game-card-desc">Learn to identify circles, squares, triangles and more!</p>
                    </Link>
                </div>
            </section>

            {/* Stats Section */}
            <section className="section">
                <div className="stats-section">
                    <div className="stat-item">
                        <div className="stat-icon"><FaGamepad /></div>
                        <div className="stat-number">3</div>
                        <div className="stat-label">Interactive Games</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon"><FaGift /></div>
                        <div className="stat-number">100%</div>
                        <div className="stat-label">Free Forever</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon"><FaInfinity /></div>
                        <div className="stat-number">Unlimited</div>
                        <div className="stat-label">Fun to Learn</div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="section">
                <div className="cta-section">
                    <h2 className="cta-title">Ready to Start Learning?</h2>
                    <p className="cta-text">
                        Join thousands of happy learners on their math journey!
                    </p>
                    <Link to="/games" className="btn btn-secondary">
                        <FaRocket /> Play Now - It's Free!
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default Home;
