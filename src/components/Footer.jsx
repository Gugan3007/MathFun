import { FaHeart, FaCalculator } from 'react-icons/fa';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-logo">
                    <FaCalculator style={{ marginRight: '10px' }} />
                    MathFun Learning
                </div>
                <p>Making math fun and accessible for every child</p>
                <p style={{ marginTop: '15px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                    © {currentYear} MathFun. Designed with <FaHeart style={{ color: '#FD79A8' }} /> for autism awareness.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
