import { Link, useLocation } from 'react-router-dom';
import { FaCalculator, FaHome, FaInfoCircle, FaGamepad } from 'react-icons/fa';

function Navbar() {
    const location = useLocation();

    // Function to check if link is active
    const isActive = (path) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <nav className="navbar">
            <div className="nav-content">
                <Link to="/" className="logo">
                    <FaCalculator className="logo-icon" />
                    <span>MathFun</span>
                </Link>

                <ul className="nav-links">
                    <li>
                        <Link to="/" className={isActive('/') ? 'active' : ''}>
                            <FaHome style={{ marginRight: '6px' }} />
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/about" className={isActive('/about') ? 'active' : ''}>
                            <FaInfoCircle style={{ marginRight: '6px' }} />
                            About
                        </Link>
                    </li>
                    <li>
                        <Link to="/games" className={isActive('/games') ? 'active' : ''}>
                            <FaGamepad style={{ marginRight: '6px' }} />
                            Games
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
