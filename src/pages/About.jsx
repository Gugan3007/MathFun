import { Link } from 'react-router-dom';
import {
    FaHeart, FaBook, FaRocket, FaStar, FaCheck, FaClock,
    FaBullseye, FaMobileAlt, FaReact, FaCss3Alt, FaRoute,
    FaBolt, FaLightbulb, FaGamepad, FaBrain, FaHandHoldingHeart,
    FaCode, FaPalette, FaEye, FaShieldAlt
} from 'react-icons/fa';
import { SiVite } from 'react-icons/si';

function About() {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="hero-content">
                    <div className="hero-icon">
                        <FaHeart className="hero-star-icon" />
                    </div>
                    <h1 className="hero-title">About MathFun</h1>
                    <p className="hero-subtitle">
                        Discover our mission to make math learning accessible,
                        enjoyable, and stress-free for children with autism.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <div className="about-content">
                {/* Product Description */}
                <section className="about-section">
                    <h2 className="about-title"><FaBook style={{ marginRight: '12px' }} /> Product Description</h2>
                    <p className="about-text">
                        <strong>MathFun</strong> is an innovative, web-based educational platform
                        specifically designed to teach mathematical concepts to children with
                        Autism Spectrum Disorder (ASD). Our application combines proven
                        educational methodologies with autism-friendly design principles to
                        create an engaging and effective learning experience.
                    </p>
                    <br />
                    <p className="about-text">
                        The platform offers three core learning games: <strong>Counting Fun</strong> for
                        learning numbers 1-10, <strong>Addition Adventure</strong> for basic addition with
                        visual representations, and <strong>Shape Explorer</strong> for recognizing
                        geometric shapes. Each game features calming colors, clear instructions,
                        and positive reinforcement to encourage continued learning.
                    </p>
                </section>

                {/* Stats Section */}
                <div className="stats-section">
                    <div className="stat-item">
                        <div className="stat-icon"><FaGamepad /></div>
                        <div className="stat-number">3</div>
                        <div className="stat-label">Interactive Games</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon"><FaStar /></div>
                        <div className="stat-number">100%</div>
                        <div className="stat-label">Free to Use</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon"><FaHeart /></div>
                        <div className="stat-number">All Ages</div>
                        <div className="stat-label">Learning Levels</div>
                    </div>
                </div>

                {/* Key Features */}
                <section className="about-section">
                    <h2 className="about-title"><FaStar style={{ marginRight: '12px' }} /> Key Product Features</h2>
                    <ul className="benefits-list">
                        <li>
                            <span className="benefit-icon"><FaPalette /></span>
                            <span className="benefit-text">
                                <strong>Autism-Friendly Design:</strong> Soft, calming color palettes
                                (lavender, mint, cream) that reduce sensory overload and create a
                                comfortable visual environment.
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaEye /></span>
                            <span className="benefit-text">
                                <strong>Visual Learning Approach:</strong> Every mathematical concept
                                is represented visually with colorful objects, making abstract
                                numbers tangible and easier to understand.
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaClock /></span>
                            <span className="benefit-text">
                                <strong>No Time Pressure:</strong> Self-paced learning without timers
                                or countdowns, allowing children to process information at their
                                own comfortable speed.
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaBullseye /></span>
                            <span className="benefit-text">
                                <strong>Clear Instructions:</strong> Simple, step-by-step guidance
                                with consistent layouts and large, easy-to-click buttons.
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaCheck /></span>
                            <span className="benefit-text">
                                <strong>Positive Reinforcement:</strong> Encouraging feedback and
                                fun celebrations when answers are correct, building confidence
                                and motivation.
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaMobileAlt /></span>
                            <span className="benefit-text">
                                <strong>Responsive Design:</strong> Works seamlessly on computers,
                                tablets, and phones, making learning accessible anywhere.
                            </span>
                        </li>
                    </ul>
                </section>

                {/* Technology Stack */}
                <section className="about-section">
                    <h2 className="about-title"><FaCode style={{ marginRight: '12px' }} /> Technology Details</h2>
                    <p className="about-text">
                        MathFun is built using modern web technologies to ensure a smooth,
                        fast, and reliable experience:
                    </p>
                    <br />
                    <ul className="benefits-list">
                        <li>
                            <span className="benefit-icon"><FaReact /></span>
                            <span className="benefit-text">
                                <strong>React.js:</strong> A powerful JavaScript library for
                                building interactive user interfaces with component-based architecture.
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaCss3Alt /></span>
                            <span className="benefit-text">
                                <strong>CSS3:</strong> Custom styling with CSS variables,
                                animations, and responsive design for beautiful visuals.
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaRoute /></span>
                            <span className="benefit-text">
                                <strong>React Router:</strong> Seamless navigation between
                                multiple pages without page reloads.
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><SiVite /></span>
                            <span className="benefit-text">
                                <strong>Vite:</strong> Lightning-fast build tool for optimal
                                performance and development experience.
                            </span>
                        </li>
                    </ul>
                </section>

                {/* Our Mission */}
                <section className="about-section">
                    <h2 className="about-title"><FaShieldAlt style={{ marginRight: '12px' }} /> Our Mission</h2>
                    <p className="about-text">
                        We believe every child deserves access to quality education tailored
                        to their unique needs. Our mission is to bridge the gap in educational
                        resources for children with autism by creating tools that are:
                    </p>
                    <br />
                    <ul className="benefits-list">
                        <li>
                            <span className="benefit-icon"><FaHandHoldingHeart /></span>
                            <span className="benefit-text">
                                Inclusive and accessible to all learners
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaGamepad /></span>
                            <span className="benefit-text">
                                Fun and engaging through game-based learning
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaBrain /></span>
                            <span className="benefit-text">
                                Based on research about autism and learning
                            </span>
                        </li>
                        <li>
                            <span className="benefit-icon"><FaHeart /></span>
                            <span className="benefit-text">
                                Designed with empathy and understanding
                            </span>
                        </li>
                    </ul>
                </section>

                {/* Call to Action */}
                <div className="cta-section">
                    <h2 className="cta-title">Ready to Start Learning?</h2>
                    <p className="cta-text">
                        Experience our math games and see the difference!
                    </p>
                    <Link to="/games" className="btn btn-warning">
                        <FaRocket /> Explore Games
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default About;
